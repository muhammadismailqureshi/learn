// Saves learner progress in the browser (localStorage). Nothing is sent to a server.
const KEY = 'almayas-progress-v1';
const NAME_KEY = 'almayas-learner-name';

export interface ChapterState {
	read?: boolean;
	passed?: boolean;
	best?: number; // best quiz score, percent
	at?: number; // time first passed (ms)
}
type Store = Record<string, Record<string, ChapterState>>;

function load(): Store {
	try {
		return JSON.parse(localStorage.getItem(KEY) || '{}') as Store;
	} catch {
		return {};
	}
}
function save(store: Store) {
	try {
		localStorage.setItem(KEY, JSON.stringify(store));
	} catch {
		/* storage unavailable (private mode or blocked): progress simply won't persist */
	}
}

export function getChapter(course: string, chapter: string): ChapterState {
	return load()[course]?.[chapter] ?? {};
}

export function setRead(course: string, chapter: string, value: boolean) {
	const s = load();
	s[course] ??= {};
	s[course][chapter] = { ...s[course][chapter], read: value };
	save(s);
}

export function recordQuiz(course: string, chapter: string, percent: number, passMark: number) {
	const s = load();
	s[course] ??= {};
	const prev = s[course][chapter] ?? {};
	const passedNow = percent >= passMark;
	s[course][chapter] = {
		...prev,
		read: prev.read || passedNow,
		best: Math.max(prev.best ?? 0, percent),
		passed: prev.passed || passedNow,
		at: prev.passed ? prev.at : passedNow ? Date.now() : prev.at,
	};
	save(s);
	return s[course][chapter];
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
