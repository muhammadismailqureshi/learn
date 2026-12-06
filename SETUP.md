# Phase 2 setup: accounts, synced progress, server-marked quizzes, verifiable certificates

Until you finish steps 1 to 5, the site keeps working exactly as before (progress saved in the browser, no Account link).
Nothing here costs money on the free plans, except an email service if you choose one (step 6, optional).

## What you are setting up

- **Supabase** (free plan): the database and sign-in. Quiz marking and certificates run inside it, so scores cannot be edited in the browser.
- **Google sign-in**: no email service needed.
- **Email sign-in links** (optional): needs your own email service, see step 6.
- **Cloudflare Pages**: unchanged. The new pages are still static files.

## 1. Create the Supabase project

1. Go to https://supabase.com, sign up, and click **New project**.
2. Name it `almayas`, choose the region closest to your readers, and set a strong database password (save it in a password manager).
3. Wait about two minutes for it to finish.

## 2. Create the tables and quiz answers

1. In Supabase open **SQL Editor** > **New query**.
2. Paste the whole of `supabase/schema.sql` and click **Run**. You should see "Success".
3. Create another new query, paste the whole of `supabase/quiz_keys.sql`, and click **Run**.

The answer keys live in a table that browsers cannot read.

## 3. Tell Supabase your website address

**Authentication > URL Configuration**:

- **Site URL**: `https://almayas.com.pk`
- **Redirect URLs**: add all three
  - `https://almayas.com.pk/**`
  - `https://learn-bpi.pages.dev/**` (optional, for testing)
  - `http://localhost:4321/**` (for testing on your computer)

## 4. Turn on Google sign-in

1. Go to https://console.cloud.google.com, create a project (or pick one), then **APIs & Services > OAuth consent screen**.
   - App name `Almayas Learning`, your support email, **Authorized domain** `almayas.com.pk`.
   - Add links to `https://almayas.com.pk/privacy-policy` and `https://almayas.com.pk/terms`.
   - Click **Publish app** so anyone can sign in. (In "Testing" mode only people you list can.)
2. **APIs & Services > Credentials > Create credentials > OAuth client ID > Web application**.
   - **Authorized JavaScript origins**: `https://almayas.com.pk` (and `http://localhost:4321` if you test locally).
   - **Authorized redirect URIs**: copy the exact address from Supabase under **Authentication > Providers > Google** (it looks like `https://YOUR-REF.supabase.co/auth/v1/callback`).
   - Click **Create** and copy the **Client ID** and **Client secret**.
3. In Supabase, **Authentication > Providers > Google**: switch it on, paste the Client ID and secret, save.

## 5. Connect the website

1. In Supabase, open **Project Settings > API**. Copy the **Project URL** and the **publishable key**
   (the older name is "anon" key; either works). Never use the secret or `service_role` key.
2. In your project folder run:
   ```
   npm install @supabase/supabase-js
   ```
3. Copy `.env.example` to `.env` and fill in the two values (this file is already ignored by Git, so it is not uploaded).
4. In Cloudflare: **Workers & Pages > your project > Settings > Variables and secrets**, add the same two names
   (`PUBLIC_SUPABASE_URL`, `PUBLIC_SUPABASE_KEY`) for **Production** and **Preview**.
5. Commit and push (include `package.json` and `package-lock.json`). Cloudflare rebuilds, and an **Account** link appears in the menu.

## 6. Email sign-in links (optional)

Supabase's built-in email service only delivers to members of your own Supabase team and has a very low limit, so
real visitors would never receive a link. To offer email sign-in you must connect your own email service:

1. Create an account with an email provider that has a free plan and SMTP (for example Brevo or Resend), and verify your sending domain
   by adding the DNS records it gives you (SPF and DKIM) to `almayas.com.pk`.
2. In Supabase: **Authentication > SMTP Settings** (or Emails), switch on **Custom SMTP**, enter the provider's host, port, user, password
   and a sender such as `no-reply@almayas.com.pk`.
3. Send yourself a test sign-in from a Gmail address that is not on your team.
4. Only then set `PUBLIC_EMAIL_LOGIN=on` in Cloudflare (and `.env`) and redeploy. The email box then appears on the Account page.

Until then, offer Google sign-in only.

## 7. Check that it works (10 minutes)

1. Open a private browser window, read a lesson, mark it read, and pass its quiz **without signing in**.
2. Click **Sign in** (top of the lesson sidebar), continue with Google. You return to the page and your progress is still there.
   (Quizzes you passed before signing in are marked again by the server at this moment.)
3. Open the same course on your phone, signed in with the same Google account. The progress should match.
4. Pass every chapter of a course, open its **Certificate** page, enter your name, click **Get my certificate**.
5. Open the verification link shown on the certificate. If `/certificate/ALM-...` shows "Page not found", use
   `https://almayas.com.pk/certificate-verify/?id=ALM-...` instead and tell me, because it means the rewrite rule
   in `public/_redirects` was not picked up.
6. Account page: check your certificate is listed. (Try **Delete my account** with a spare Google account only.)

## Things to know

- **Free-plan projects pause.** On Supabase's free plan a project that gets no activity for about a week is paused, and
  sign-in stops working until you click **Restore** in the dashboard. Regular visitors usually prevent that, but a quiet
  week can trigger it. Upgrade to a paid plan if you need guaranteed uptime. Check Supabase's current rules.
- **Changing quizzes.** After editing questions or answers in `src/data/courses.ts`, regenerate and re-run the keys:
  `node scripts/quiz-keys.mjs > supabase/quiz_keys.sql`, then run that file in the SQL Editor.
  If you change `PASS_MARK` (70), also change `c_pass_mark` in `supabase/schema.sql` and run the file again.
- **Quiz integrity.** The server marks answers and allows one attempt per chapter every 5 seconds, but a determined person can still
  find answers by repeated tries. Certificates certify completion of a free course, not identity.
- **Privacy pages.** The Privacy Policy and Terms are updated in this package. Edit the wording if you pick a different email provider,
  and keep the policy accurate if you add anything new that collects data.
- **Removing a certificate** (for example for cheating): in Supabase **Table Editor > certificates**, delete the row.
