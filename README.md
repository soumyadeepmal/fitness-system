# Fitness System

A free fitness and gym tracker. No ads, no premium, no account.
Everything is saved on the phone with local storage, so it works offline.

Made by Soumyadeep Mal.

## What it does

- Workout plan by level and place: Beginner Home, Beginner Gym, Home Intermediate, Gym Intermediate
- Exercise cards with sets, reps and rest, plus a rest timer while you train
- Daily log, streak, weight entry, one photo a week
- Level and XP from the work you actually do
- Install it on the phone home screen and it opens like an app

## Run it

Open `index.html` in a browser, or serve the folder:

    python3 -m http.server 8000

## Files

- `index.html` - the page
- `styles.css` - the look
- `data.js` - workout plans
- `app.js` - saved data and helpers
- `views.js` - screens
- `ui.js` - workout sheet and rest timer
- `main.js` - buttons, photo, start
- `sw.js`, `manifest.json` - offline and install
