# Task Manager Screen — DCIT 324 Assignment 1

A single-screen React Native (Expo) rebuild of the Figma task manager design,
extended with 7 categories and 8 ongoing tasks.

## Project structure

```
TaskManagerApp/
├── App.js                # Main screen — puts all pieces together
├── theme.js               # Colors, spacing, font sizes (edit these to match Figma exactly)
├── components/
│   ├── Header.js          # Greeting + profile icon
│   ├── SearchBar.js       # Search input + filter button
│   ├── CategoryCard.js    # One category card
│   └── TaskCard.js        # One ongoing task card
└── data/
    └── data.js            # All category & task content lives here
```

## 1. Run it on your machine

1. Install [Node.js](https://nodejs.org) if you don't have it.
2. Install the Expo Go app on your phone (App Store / Play Store) — this lets you preview the app instantly without a simulator.
3. In a terminal:
   ```bash
   cd TaskManagerApp
   npm install
   npx expo start
   ```
4. Scan the QR code that appears with the Expo Go app (Android: use the in-app scanner; iPhone: use the Camera app).

## 2. Match it to the Figma design exactly

I couldn't open your Figma link directly, so I built this with a reasonable,
original color scheme and layout based on your assignment description. To
score full marks on "matching the reference design," open the Figma file and:

1. Click each shape/text and check the right-hand panel for the **exact hex
   colors** and **font sizes** → update them in `theme.js` (this updates the
   whole app at once).
2. Check spacing/padding between elements in Figma's "Inspect" panel → adjust
   the `spacing` values in `theme.js` or the `padding`/`margin` values in each
   component file.
3. Check corner radius on cards/buttons in Figma → adjust `radius` in `theme.js`.

## 3. Customize your categories & tasks

Open `data/data.js` — every card on the screen is generated from this file.
To add, remove, or edit a card, just edit the array. Icon names come from
[Ionicons](https://icons.expo.fyi) (search there for more options).

## 4. Push to GitHub and submit

```bash
cd TaskManagerApp
git init
git add .
git commit -m "Task manager screen for DCIT 324 assignment"
git branch -M main
git remote add origin <your-empty-github-repo-url>
git push -u origin main
```

Then on GitHub: click the green **Code** button → **Download ZIP**, and
upload that ZIP file to Sakai.

## Notes for learning

- `theme.js` is a common React pattern: centralizing design values (a
  "design token" system) so you're not repeating hex codes everywhere.
- Each card is a reusable **component** that takes **props** (`title`,
  `icon`, etc.) — this is why adding 5 more categories only took 5 more
  lines in `data.js`, not 5 new components.
- The categories row uses a horizontal `ScrollView`; the whole page uses a
  vertical `ScrollView` — together they satisfy the "all items remain
  reachable" requirement.
