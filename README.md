# Revise: spaced repetition app

A spaced repetition planner that works on phone and laptop. It installs as an app (PWA) and keeps working offline.

Revise doesn't use a fixed 1-3-7-14-30 schedule. Each topic gets its own schedule that adapts to how well you remember it,
and each night you get a short plan that fits the time you actually have. Reviews don't pile up as "overdue".

## How it works
- **Tonight**: a plan sized to your time: 20 min on normal nights and 45 min on free days (Tue/Wed by default).
  Once it knows your habits, it adjusts to how long you really spend. Press **Start here** to go through it one item at a time.
  Anything that doesn't fit goes under **Later** (collapsed) and comes back when there's room.
- **Quick check** (about 6 min, not a full re-study):
  - recall the topic from memory, or answer your own check questions
  - optionally peek at your notes
  - rate it **Forgot / Shaky / Got it / Easy**. Each button shows when the next check will be
  - then move on
- **Adaptive gaps**:
  - *Got it* multiplies the gap by 2.5 and *Easy* by 3.5
  - *Shaky* grows it a little
  - *Forgot* brings it back tomorrow
  - remembering a topic you checked late counts in your favour
  - topics you keep forgetting grow more slowly
- **Fix list**:
  - when you rate Forgot or Shaky, write the specific thing you missed. It becomes a fix item, so you don't have to relearn the whole lecture right away
  - each night's plan includes one fix when there's time
  - **Fix** starts the stopwatch tagged with that topic. Saving it marks the fix done, and the topic gets a quick re-check the next day
- **Busy week?**: a 10-minute, checks-only plan for 7 days
- **Do one more**: add another check when you're on a roll
- **Late nights count**: the study day starts at 5 am by default, so studying at 2 am counts for the night before
- **Subjects & exams**: set an exam date and every topic in that subject gets checked at least once more before it
- **Split into parts**: break a heavy lecture into smaller topics, each with its own check
- **Strength**: each topic shows New, Weak, Building, Solid or Strong. Topics can be filtered by strength, and the Stats tab shows memory by subject

## Features
- **Topics**: subject, title, notes, optional check questions and the date learned
- **Calendar**: month view with dots per subject, past checks and exam days
- **Notifications**: a nightly reminder with tonight's plan, plus a badge count. The time is learned from when you usually start studying
- **Calendar reminder (.ics)**: one repeating nightly event, so a reminder arrives even when the app is closed
- **Focus timer (Pomodoro)**:
  - choose your own focus and break lengths, with presets or custom minutes
  - a long break after N sessions, optional auto-start and an alarm sound
  - tag each session with a subject, topic and note; the timer keeps counting through a page reload
  - **Study records** are saved automatically and grouped by day with daily totals. You can search them,
    filter by subject or date range and sort by newest, oldest, longest or subject
  - edit, delete (with undo), select several and delete them together, add sessions you forgot to time, and export to CSV
  - a daily goal, a streak, a 7-day chart and a per-subject time breakdown
  - **Stopwatch mode** for long sessions: it counts up with no limit and paused time isn't counted. **Finish & save** adds the time to your study records, and you can set an optional break reminder (every 30m to 2h)
  - "Study this" on a topic opens the timer with that topic already chosen
- Search, a filter by subject and by status (active, weak, strong, archived), plus archiving
- **Stats**: checks over the last 14 days, how checks went, things fixed, time per check and memory by subject
- Topics from the old 1-3-7-14-30 version are converted automatically
- Backup export/import (JSON) to move data between devices
- Black & white neon design (with an optional light mode), and keyboard shortcuts (`n` new topic, `Ctrl/Cmd+Enter` save, `Esc` close)

## Hosting it (GitHub Pages, free)
1. On GitHub, open the repo, then **Settings → Pages**
2. Under *Build and deployment*, choose **Deploy from a branch**, then pick **main** and **/ (root)**, then **Save**
3. After about a minute the app is live at `https://adamdanish28.github.io/tiktok/`
4. Open that link on your phone and laptop and install it:
   - iPhone: Safari → Share → **Add to Home Screen** (iOS only allows notifications for home-screen apps)
   - Android: Chrome ⋮ → **Install app**
   - Laptop: Chrome/Edge → install icon in the address bar

## About notifications
Web apps can't schedule a notification for an exact future time when they're fully closed.
- Revise sends a notification at your reminder time if the app is open, or as soon as you open it.
- On installed Android/Chrome it also tries a background check once or twice a day.
- For a reminder that **always** arrives, use **Settings → Add nightly reminder to calendar**. This adds one event that repeats every night.
  Re-importing it updates that same event instead of creating a duplicate.

## Sync between phone and laptop
Revise keeps the same data on all your devices by storing it in a **private Gist on your own GitHub account**. There's no other server.

1. On your laptop, open the app → **Settings → ☁️ Sync phone & laptop**
2. Click **Create a GitHub token** (the `gist` permission is already ticked), set Expiration to *No expiration*, click **Generate token** and copy it
3. Paste the token and press **Connect**
4. Press **📱 Link another device** and scan the QR code with your phone (or open the link on it)
   - If you installed the app on an iPhone home screen, open the installed app → Settings → paste the **sync code** instead

Changes sync a couple of seconds after you make them, whenever the app is opened, and every minute while it's open.
If two devices edit offline, the changes are merged: the newest version of each item wins, and deletions sync too.
The device's timer state, notification settings and theme stay per device.

## Data
Data is stored on each device (localStorage). If sync is on, a copy is also kept in your private Gist.
**Settings → Export backup / Import backup** still works for a manual backup file.

## Timer outside the app
- **Pop out:** the button next to Stop floats the timer over other windows and apps.
  It's a mini window with Pause/Skip in Chrome/Edge on a laptop, and Picture-in-Picture where the browser supports it
- **Lock screen and notification bar:** while the timer runs, it shows as "Now Playing" with a live progress bar and play/pause/skip controls.
  This works on iPhone (lock screen and Control Center) and Android (notification shade).
  The timer keeps running in the background, and you can add white, soft or brown noise.
  You can switch it off in Timer settings
