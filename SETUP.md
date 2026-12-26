# Iron Medals: launch and submission guide

No coding needed. You will use GitHub (stores the files), Vercel (runs the site), the Hevy Developer Portal and the Hevy Labs form.
Deadline: 23:59 Pacific time on 16 January 2027. Tijuana is on Pacific time, so that is 11:59 PM your local time.

## Part 1: Put the site online
1. Create a free account at github.com. Click New repository, name it `iron-medals`, keep it Public, click Create repository.
2. Unzip `iron-medals-app.zip`. Open the `app` folder inside it.
3. On your new GitHub page click "uploading an existing file". Drag in everything INSIDE the `app` folder (index.html, privacy.html, package.json, SETUP.md and the `api` folder), not the `app` folder itself. Click Commit changes.
4. Create a free account at vercel.com (Continue with GitHub). Click Add New, then Project, pick `iron-medals`, click Deploy.
5. When it finishes, copy your site address. It looks like `https://iron-medals-abc.vercel.app`. Write it down.

## Part 2: Register your app with Hevy
1. Go to developers.hevy.com and sign in with your Hevy account. Read the Hevy API Developer Terms (developers.hevy.com/terms) before you continue.
2. Create your app (the portal allows one app per account).
3. Redirect URI: your site address with a slash on the end, for example `https://iron-medals-abc.vercel.app/`. It must match exactly.
4. Permissions: tick only "Read workouts" (read-workout) and "Read body measurements" (read-body-measurement). Leave everything else unticked, especially anything that says create, edit, log or delete.
5. Copy the Client ID and Client Secret. Treat the secret like a password. Never paste it in a chat, the contest form, GitHub or a screenshot.

## Part 3: Give Vercel the keys
1. In Vercel open your project, then Settings, then Environment Variables.
2. Add `HEVY_CLIENT_ID` = your Client ID. Add `HEVY_CLIENT_SECRET` = your Client Secret.
3. Go to Deployments, open the latest one, click the three dots, then Redeploy.

## Part 4: Finish the privacy page
1. On GitHub open `privacy.html`, click the pencil icon, replace `YOUR-EMAIL-HERE` with your email, click Commit changes. Vercel updates itself in about a minute.

## Part 5: Test (do this before anything else is submitted)
1. Open your site on your phone and click Connect with Hevy. Approve it. Your medals should appear.
2. Ask 3 to 5 friends who use Hevy to connect and tell you if anything breaks. Your app can connect up to 10 accounts while testing.
3. If anything fails, send me the exact message you see. I have not been able to test against the live Hevy sign-in, so expect to need one round of fixes.

## Part 6: Integration review
1. In the Developer Portal, look for an option to apply for integration review. Apply now, not on the last day. Judges must be able to connect their own Hevy accounts, and the 10-account testing limit may block them until the review is approved.
2. If the portal doesn't say how reviews work, ask in the Hevy Discord (discord.gg/AresedXFSe).

## Part 7: Submit the form
Form: https://form.typeform.com/to/CEbSAyiA
- Category: Best Niche Solution (it is judged on speaking a community's language and using the numbers it cares about, which is plate clubs, Big 3 and Big 4 totals). You can only pick one main category.
- Link: your site address.
- Testing steps to paste:
  1. Open the link and click Connect with Hevy.
  2. Approve read-only access to your workouts.
  3. Wait a few seconds while workouts load. Your medals appear, sorted by what you have earned and what you are ready to attempt.
  4. Your bodyweight fills in from your Hevy body measurements if you have logged one. If not, type it in to unlock the bodyweight medals.
  5. Tap any medal, or a lift at the top, to see a history chart of actual versus estimated 1RM.
  6. Press Disconnect to remove access. Judges need at least 3 logged sets each of squat, bench and deadlift to see lift medals.
- Privacy info: link to your site address followed by /privacy.html. Say that workouts are read-only, processed in the browser, and never stored, sold or used to train AI.
- Supporting materials: add 3 or 4 phone screenshots (medal list, a history chart, the plate-club bars) and, if you can, a 30-second screen recording.
- Do NOT include your Client Secret, tokens or any password anywhere in the form.
- Use an email you check often. Winners are contacted by email and announced 20 January 2027.

## After you submit
- Judging uses the project as submitted, so don't change features afterwards.
- Share it with your Hevy friends. Connected accounts are counted at 23:59 PST on 19 January 2027 for the Community Choice award. Never use fake or duplicate accounts.
