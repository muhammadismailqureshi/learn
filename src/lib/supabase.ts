// Loaded on demand (dynamic import) so visitors who are not signed in never download it.
import { createClient } from '@supabase/supabase-js';

export const supabase = createClient(
	import.meta.env.PUBLIC_SUPABASE_URL,
	import.meta.env.PUBLIC_SUPABASE_KEY,
	{ auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true } },
);
