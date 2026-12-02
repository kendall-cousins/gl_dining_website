# How to update The Library website

This guide is for changing the **tap list, bottles, wine and food menu**. You don't need to know any web design. You will only ever edit two files:

| To change… | Edit this file |
|---|---|
| Draft beer, bottles & cans, wine | `content/drinks.js` |
| Food menu (appetizers, burgers, pizzas…) | `content/menu.js` |

The website builds itself from these two lists. The item counts on the tabs, the photos and the "MIO beer flight" list all update automatically.

---

## 1. How to make any change

You edit the files on the GitHub website. There is nothing to install.

1. Sign in to GitHub and open the website's repository.
2. Click the **`content`** folder, then click **`drinks.js`** (or **`menu.js`**).
3. Click the **pencil icon** (✏️ "Edit this file") near the top right of the file.
4. Make your change (see the examples below).
5. Click the green **Commit changes…** button. In the box that pops up, type a short note like *"Added Guinness, removed Blue Moon"*, then click **Commit changes** again.
6. Wait about **1–2 minutes**, then open the website and refresh the page. Your change is live.

> **Tip:** Every saved change is kept in GitHub's history, so you can always go back. You can't permanently break anything. See section 6.

---

## 2. The drink list (`content/drinks.js`)

The file has three lists: **draft**, **bottles** and **wine**. Each drink is one block that looks like this:

```js
    {
      name: "Guinness",
      style: "Dark",
      note: "",
      price: "$7",
      photo: "draft beer/guiness.jpg",
      website: "https://www.guinness.com",
      madeInOklahoma: false,
    },
```

What each line means:

| Line | What to type | Example |
|---|---|---|
| `name` | The drink's name | `"Prairie Bomb"` |
| `style` | The style shown in the Style column | `"Light"`, `"Pale"`, `"Amber"`, `"Dark"`, `"Fruit"`, `"Rotator"` (wine: `"White"`, `"Red"`, `"Rosé"`) |
| `note` | An optional extra. Use `""` if there isn't one | `"10 oz"`, `"Bottle only"`, `"Gluten free"` |
| `price` | The price, exactly as it should appear | `"$6"`, `"$5.50"`, `"MKT"`, wine: `"$11/42"` (glass/bottle) |
| `photo` | The photo's file name (see section 4). Use `""` for the default pour photo | `"draft beer/guiness.jpg"` |
| `website` | The brewery or winery website. Use `""` to hide the button | `"https://www.guinness.com"` |
| `madeInOklahoma` | Drafts only: `true` puts it in the MIO beer flight list, `false` leaves it out | `true` |

### Change a price
Find the drink and change only the part between the quote marks:

```js
      price: "$7",      ← before
      price: "$7.50",   ← after
```

### Add a new beer to the tap list
1. Find a beer in the **draft** list that's similar to the new one.
2. Select its whole block, from the `{` line down to the `},` line, and copy it.
3. Paste it right below, so the new beer sits where you want it on the page.
4. Change the name, style, price, photo and website.

The page lists drinks **in the same order as the file**, so put the new beer next to others of the same style.

### Remove a beer (tap kicked, no longer carried)
Delete its whole block, from the `{` line down to and including the `},` line.

### Move a beer to a different spot
Cut its whole block and paste it somewhere else in the same list.

### Change the "Updated monthly" date
Near the top of `drinks.js`:

```js
  updated: "Nov 2026",
```

Change it to the current month, for example `"Dec 2026"`.

---

## 3. The food menu (`content/menu.js`)

The menu is made of **sections** (Appetizers, Nachos, Pizzas…). Each section looks like this:

```js
  {
    section: "Sweets",
    note: "",
    items: [
      { name: "Salted Caramel Pretzel", description: "Chocolate or hot caramel sauce", price: "$5.95" },
      { name: "Eli’s New York Style Cheesecake", description: "Strawberry sauce", price: "$5.95" },
    ],
  },
```

- `section`: the heading. It also becomes a button in the bar at the top of the menu page.
- `note`: an optional line under the heading, like *"Served with salsa."* Use `""` if there isn't one.
- `items`: the dishes. **Each dish is one line.**

### Change a price or description
Change only the words between the quote marks.

### Add a dish
Copy a whole dish line, paste it on the line below, and change the name, description and price:

```js
      { name: "Fried Pickles", description: "Served with ranch", price: "$7.95" },
```

### Remove a dish
Delete its whole line.

### Add a new section
Copy an entire section, from `{` (just above `section:`) down to the matching `},` (just below `],`). Paste it where you want it, then change the heading, note and dishes. The button in the top bar is added automatically.

---

## 4. Adding a photo for a new drink

Photos live in the `images/media` folder, in one folder per type: `draft beer`, `bottle beer` and `wine`.

1. Get a photo of the beer, can or bottle. Keep it under about 400 KB (most phone photos can be shrunk with any free "compress image" website). Square or portrait photos work best.
2. Give it a simple file name **without** quote marks, for example `prairie bomb.jpg`.
3. On GitHub, open `images` → `media` → `draft beer`, then click **Add file → Upload files**. Drag the photo in, then click **Commit changes**.
4. In `drinks.js`, set the drink's photo to the folder and file name:
   ```js
      photo: "draft beer/prairie bomb.jpg",
   ```
   The name must match **exactly**, including capital letters and the ending (`.jpg`, `.png`, `.webp`…).

No photo yet? Use `photo: "",` and the site shows a generic beer pour.

---

## 5. The rules that keep the site working

These files are read by a computer, so a few small details matter:

1. **Keep the quote marks** around words: `"Guinness"`, not `Guinness`.
2. **Keep the comma at the end** of every line and after every `}`.
3. **Don't type a `"` inside the words.** Use `'` for apostrophes (`Lindeman's`) and `″` for inches (`10″ pizza`).
4. **Don't change the words to the left of the colon** (`name:`, `price:`, etc.). Only change what's inside the quotes.
5. Symbols like `&`, `½`, `é` and `–` are fine to type normally.
6. Ignore the lines starting with `//` or `/*`. Those are notes for you, and the website doesn't show them.

---

## 6. If something goes wrong

**The page says "Sorry, the drink list could not load right now"** (or "…the menu could not load…").
This means there's a typo in the file you last edited. Usually it's a missing comma, a missing quote mark, or a deleted `{` or `}`. Look closely at the lines you just changed and compare them to a block that works.

**A photo doesn't show.**
Check that the `photo` name matches the uploaded file exactly, including capital letters, spaces and the ending (`.jpg` vs `.jpeg`).

**I can't find the mistake. How do I undo my change?**
1. Open the file on GitHub and click **History** (top right of the file).
2. Click the change from **before** the problem started.
3. Click **`…`** → **View file**, then click the **copy** icon ("Copy raw file").
4. Go back to the current file, click the **pencil**, select everything (Ctrl+A / Cmd+A), paste, and **Commit changes**.

**Still stuck?** Contact whoever set up the website and tell them which file you changed. They can see exactly what changed in GitHub's history.

---

## 7. Things that are *not* in these two files

A few things live elsewhere. Remember to update them when they change:

- **The PDF menu** (the "Download PDF" buttons): upload a new file named exactly `the-library-menu.pdf` into the `menus` folder. It replaces the old one.
- **The Drinks section on the Menu page**: the price ranges (like "$4–11") are typed in by hand at the bottom of `content/menu.js`. Update them if drink prices change a lot.
- **Happy hour wording and opening hours**: these are on the pages themselves. Ask your web person to change them, or see `README.md`.
