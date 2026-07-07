# For Dad 💙

A private, local birthday website — your story, your trips, your love letter, and a live countdown to July 13th.

## How to view it
Just double-click `index.html` (or open it in any browser). No internet or install needed — everything runs locally on your own computer.

## Where to add your photos
- `assets/images/main/` — homepage photos (hero photo + memory grid). See the `.txt` note inside.
- `assets/images/trips/example-trip/` — one folder per trip. Duplicate this folder for each new trip. See the `.txt` note inside.

## Where to add your text
- `js/content.js` — the love letter, "Our Story" overview, memory captions, dad's name, your name, and the birthday date.
- `js/data.js` — one entry per trip: name, location, dates, story paragraphs, and photo filenames.

Every editable spot is marked with comments inside those two files.

## Structure
```
index.html          homepage: hero, countdown, letter, story, memories, trip list
trip.html           auto-renders a page per trip based on js/data.js
css/style.css       visual design
js/content.js       <- YOUR TEXT
js/data.js          <- YOUR TRIPS
js/main.js          renders everything from content.js/data.js
js/countdown.js      live countdown logic
js/particles.js      animated background
js/confetti.js       birthday-day celebration effect
assets/images/       <- YOUR PHOTOS
```
