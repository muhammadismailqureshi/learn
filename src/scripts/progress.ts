// Learner progress.
// - Visitors who are not signed in: saved in this browser only (localStorage), graded in the browser.
// - Signed-in learners: saved to their account, quizzes graded on the server, certificates verifiable.
// Pages call initProgress() first, then use the same functions in both modes.
import { accountsEnabled } from '../lib/config';

type Client = import('@supabase/supabase-js').SupabaseClient;

const GUEST_KEY = 'almayas-progress-v1';
const NAME_KEY = 'almayas-learner-name';
const NEXT_KEY = 'almayas-next';
const userKey = (id: string) => `almayas-progress-user-${id}`;

export interface ChapterState {
	read?: boolean;
	passed?: boolean;
	best?: number; // best quiz score, percent
	at?: number; // time first passed (ms)
	answers?: number[]; // guests only: the passing answers, re-graded by the server at sign-in
}
type Store = Record<string, Record<string, ChapterState>>;

export interface QuizResult {
	percent: number;
	correct: number;
	results: boolean[];
	passed: boolean;
	best: number;
	server: boolean;
}
export interface CertInfo {
	id: string;
	course: string;
	name: string;
	average: number;
	issued_at: string;
}

let client: Client | null = null;
let userId: string | null = null;
let userEmail: string | null = null;

export const isSignedIn = () => userId !== null;
export const currentEmail = () => userEmail ?? '';

const storeKey = () => (userId ? userKey(userId) : GUEST_KEY);

function load(): Store {
	try {
		return JSON.parse(localStorage.getItem(storeKey()) || '{}') as Store;
	} catch {
		return {};
	}
}
function save(store: Store) {
	try {
		localStorage.setItem(storeKey(), JSON.stringify(store));
	} catch {
		/* storage unavailable (private mode or blocked): progress simply won't persist */
	}
}
// Query builders only send the request when awaited, so always go through this.
const fire = (p: PromiseLike<unknown>) => Promise.resolve(p).catch(() => {});

function hasStoredSession(): boolean {
	try {
		if (/access_token=|error_description=|[?&]code=/.test(location.hash + location.search)) return true;
		for (let i = 0; i < localStorage.length; i++) {
			const k = localStorage.key(i) || '';
			if (k.startsWith('sb-') && k.endsWith('-auth-token')) return true;
		}
	} catch {
		/* ignore */
	}
	return false;
}

export async function getClient(): Promise<Client | null> {
	if (!accountsEnabled) return null;
	if (!client) client = (await import('../lib/supabase')).supabase;
	return client;
}

/** Call once at the start of every page script. Quick and offline-safe for visitors who are not signed in. */
export async function initProgress(): Promise<void> {
	if (!accountsEnabled || !hasStoredSession()) return;
	try {
		const c = await getClient();
		if (!c) return;
		const { data } = await c.auth.getSession();
		const user = data.session?.user;
		if (!user) return;
		userId = user.id;
		userEmail = user.email ?? null;
		await pushGuestProgress(c);
		await pullProgress(c);
	} catch {
		/* offline or blocked: fall back to what is saved on this device */
	}
}

// Work done before signing in is sent for the SERVER to grade again (answers, not scores), then cleared.
async function pushGuestProgress(c: Client) {
	let guest: Store;
	try {
		guest = JSON.parse(localStorage.getItem(GUEST_KEY) || '{}') as Store;
	} catch {
		return;
	}
	const jobs: Array<() => PromiseLike<{ error: { message: string } | null }>> = [];
	for (const [course, chapters] of Object.entries(guest)) {
		for (const [chapter, st] of Object.entries(chapters)) {
			if (st.passed && Array.isArray(st.answers)) {
				jobs.push(() => c.rpc('submit_quiz', { p_course: course, p_chapter: chapter, p_answers: st.answers }));
			} else if (st.read || st.passed) {
				jobs.push(() => c.rpc('set_read', { p_course: course, p_chapter: chapter, p_read: true }));
			}
		}
	}
	if (!jobs.length) return;
	const harmless = ['unknown_chapter', 'bad_answers', 'too_fast'];
	let failed = false;
	for (const job of jobs) {
		try {
			const { error } = await job();
			if (error && !harmless.includes(error.message)) failed = true;
		} catch {
			failed = true;
		}
	}
	if (!failed) {
		try {
			localStorage.removeItem(GUEST_KEY);
		} catch {
			/* ignore */
		}
	}
}

async function pullProgress(c: Client) {
	const { data, error } = await c.from('progress').select('course,chapter,read,passed,best,passed_at');
	if (error || !data) return;
	const store: Store = {};
	for (const r of data as any[]) {
		(store[r.course] ??= {})[r.chapter] = {
			read: r.read,
			passed: r.passed,
			best: r.best ?? undefined,
			at: r.passed_at ? Date.parse(r.passed_at) : undefined,
		};
	}
	save(store);
}

export function getChapter(course: string, chapter: string): ChapterState {
	return load()[course]?.[chapter] ?? {};
}

export function setRead(course: string, chapter: string, value: boolean) {
	const s = load();
	s[course] ??= {};
	s[course][chapter] = { ...s[course][chapter], read: value };
	save(s);
	if (client && userId) fire(client.rpc('set_read', { p_course: course, p_chapter: chapter, p_read: value }));
}

// Guest mode only
function recordQuiz(course: string, chapter: string, percent: number, passMark: number, answers: number[]) {
	const s = load();
	s[course] ??= {};
	const prev = s[course][chapter] ?? {};
	const passedNow = percent >= passMark;
	const better = percent >= (prev.best ?? 0);
	s[course][chapter] = {
		...prev,
		read: prev.read || passedNow,
		best: Math.max(prev.best ?? 0, percent),
		passed: prev.passed || passedNow,
		at: prev.passed ? prev.at : passedNow ? Date.now() : prev.at,
		answers: passedNow && (better || !prev.answers) ? answers : prev.answers,
	};
	save(s);
	return s[course][chapter];
}

/** Grades a quiz. Signed in: graded by the server. Otherwise: graded here, using the page's answer list. */
export async function submitQuiz(
	course: string,
	chapter: string,
	answers: number[],
	localKey: number[],
	passMark: number,
): Promise<QuizResult> {
	if (client && userId) {
		const { data, error } = await client.rpc('submit_quiz', { p_course: course, p_chapter: chapter, p_answers: answers });
		if (error) throw new Error(error.message);
		const s = load();
		s[course] ??= {};
		const prev = s[course][chapter] ?? {};
		s[course][chapter] = {
			...prev,
			read: prev.read || data.passed,
			best: data.best,
			passed: data.chapter_passed,
			at: prev.at ?? (data.chapter_passed ? Date.now() : undefined),
		};
		save(s);
		return { percent: data.percent, correct: data.correct, results: data.results, passed: data.passed, best: data.best, server: true };
	}
	let correct = 0;
	const results = answers.map((a, i) => {
		const ok = a === localKey[i];
		if (ok) correct++;
		return ok;
	});
	const percent = Math.round((correct / answers.length) * 100);
	const st = recordQuiz(course, chapter, percent, passMark, answers);
	return { percent, correct, results, passed: percent >= passMark, best: st.best ?? percent, server: false };
}

export function resetCourse(course: string) {
	const s = load();
	delete s[course];
	save(s);
}

export function summary(course: string, chapters: string[]) {
	const st = load()[course] ?? {};
	let read = 0, passed = 0, scoreSum = 0, last = 0;
	for (const c of chapters) {
		const x = st[c] ?? {};
		if (x.read || x.passed) read++;
		if (x.passed) {
			passed++;
			scoreSum += x.best ?? 0;
			last = Math.max(last, x.at ?? 0);
		}
	}
	return {
		total: chapters.length,
		read,
		passed,
		percent: chapters.length ? Math.round((passed / chapters.length) * 100) : 0,
		average: passed ? Math.round(scoreSum / passed) : 0,
		next: chapters.find((c) => !st[c]?.passed) ?? null,
		last,
		started: read > 0 || passed > 0,
		complete: chapters.length > 0 && passed === chapters.length,
	};
}

export const getName = () => {
	try { return localStorage.getItem(NAME_KEY) || ''; } catch { return ''; }
};
export const setName = (n: string) => {
	try { localStorage.setItem(NAME_KEY, n); } catch { /* ignore */ }
};

// ---------- Sign-in and account ----------

/** Remember where to return after signing in (a path on this site). */
export function rememberNext(path: string = location.pathname) {
	try { sessionStorage.setItem(NEXT_KEY, path); } catch { /* ignore */ }
}
export function takeNext(): string | null {
	try {
		const n = sessionStorage.getItem(NEXT_KEY);
		sessionStorage.removeItem(NEXT_KEY);
		return n && n.startsWith('/') && !n.startsWith('//') ? n : null;
	} catch {
		return null;
	}
}

export async function signInWithGoogle() {
	const c = await getClient();
	if (!c) throw new Error('accounts_disabled');
	const { error } = await c.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: `${location.origin}/account/` } });
	if (error) throw new Error(error.message);
}

export async function signInWithEmail(email: string) {
	const c = await getClient();
	if (!c) throw new Error('accounts_disabled');
	const { error } = await c.auth.signInWithOtp({ email, options: { emailRedirectTo: `${location.origin}/account/`, shouldCreateUser: true } });
	if (error) throw new Error(error.message);
}

export async function signOut() {
	const c = await getClient();
	if (c) await c.auth.signOut();
	userId = null;
	userEmail = null;
}

export async function deleteAccount() {
	const c = await getClient();
	if (!c || !userId) throw new Error('not_signed_in');
	const { error } = await c.rpc('delete_my_account');
	if (error) throw new Error(error.message);
	try { localStorage.removeItem(userKey(userId)); } catch { /* ignore */ }
	try { await c.auth.signOut(); } catch { /* the user no longer exists; the local session is cleared below */ }
	userId = null;
	userEmail = null;
}

export async function fetchCertificates(): Promise<CertInfo[]> {
	if (!client || !userId) return [];
	const { data, error } = await client.from('certificates').select('id,course,holder_name,average,issued_at');
	if (error || !data) return [];
	return (data as any[]).map((r) => ({ id: r.id, course: r.course, name: r.holder_name, average: r.average, issued_at: r.issued_at }));
}

export async function issueCertificate(course: string, name: string): Promise<CertInfo> {
	if (!client || !userId) throw new Error('not_signed_in');
	const { data, error } = await client.rpc('issue_certificate', { p_course: course, p_name: name });
	if (error) throw new Error(error.message);
	return data as CertInfo;
}

/** Public: works without signing in. */
export async function verifyCertificate(id: string): Promise<{ valid: boolean; name?: string; course?: string; average?: number; issued_at?: string }> {
	const c = await getClient();
	if (!c) throw new Error('accounts_disabled');
	const { data, error } = await c.rpc('verify_certificate', { p_id: id });
	if (error) throw new Error(error.message);
	return data;
}

export function friendlyError(message: string): string {
	if (message.includes('too_fast')) return 'Please wait a few seconds before trying again.';
	if (message.includes('course_incomplete')) return 'Pass every chapter quiz first.';
	if (message.includes('bad_name')) return 'Please enter your name (2 to 60 characters).';
	if (message.includes('not_signed_in')) return 'Please sign in again.';
	return 'Something went wrong. Check your connection and try again.';
}
export function pruneCourse(course: string, validLessons: string[]) {
	const all = load();
	const st = all[course];
	if (!st) return;

	const valid = new Set(validLessons);
	let changed = false;
	for (const k of Object.keys(st)) {
		if (!valid.has(k)) {
			delete st[k];
			changed = true;
		}
	}
	if (changed) save(all); // whatever your write primitive is named
}