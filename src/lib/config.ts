// Accounts switch on only when both Supabase values are set (see SETUP.md).
// Until then the site works exactly as before, with progress saved in the browser only.
export const accountsEnabled = Boolean(
	import.meta.env.PUBLIC_SUPABASE_URL && import.meta.env.PUBLIC_SUPABASE_KEY,
);
// Email sign-in needs your own mail service in Supabase (see SETUP.md). Set PUBLIC_EMAIL_LOGIN=on to show it.
export const emailLoginEnabled = import.meta.env.PUBLIC_EMAIL_LOGIN === 'on';
