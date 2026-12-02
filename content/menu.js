/* =====================================================================
   THE LIBRARY: FOOD MENU  (shown on the "Menu" page)
   =====================================================================
   See HOW-TO-UPDATE.md for step-by-step help.

   The menu is a list of SECTIONS (Appetizers, Nachos ...). Each section has:
     section   The heading, like "Pizzas". It also becomes a button in the bar at the top.
     note      Optional line under the heading. Leave "" if none.
     items     The dishes in that section.

   Each dish is one line:
     { name: "Pepperoni", description: "Thinly-sliced, spicy pepperoni", price: "$12.95" },

   To ADD a dish:      copy a dish line, paste it below, change the words.
   To REMOVE a dish:   delete its line.
   To ADD a section:   copy a whole section (from { section: ... to the matching ] },) and change it.

   Rules: keep the "quote marks" around words, keep the comma at the end of each line,
   and don't type a " inside the words (use ″ for inches, like 10″, and ' for apostrophes).
   ===================================================================== */

var MENU = [

  {
    section: "Appetizers",
    note: "",
    items: [
      { name: "House Made Salsa", description: "Served with chips", price: "$4.95" },
      { name: "Made-to-Order Guacamole", description: "Served with chips & salsa", price: "$9.95" },
      { name: "Spinach Queso Dip", description: "Served with chips & salsa", price: "$10.95" },
      { name: "Roasted Garlic Hummus", description: "Served with toast points & carrots", price: "$8.95" },
      { name: "Sourdough Pretzel", description: "Choice of IPA mustard, beer cheese, or ranch. Two pretzels $10.95", price: "$5.95" },
    ],
  },

  {
    section: "Nachos",
    note: "Served with pico de gallo & salsa.",
    items: [
      { name: "Cheese only", description: "½ order $5.50", price: "$9.95" },
      { name: "Veggie", description: "Green pepper, onion, mushrooms, tomatoes, & black olives. ½ order $6.95", price: "$11.95" },
      { name: "Chicken", description: "½ order $7.95", price: "$13.95" },
      { name: "House-smoked Pulled Pork", description: "½ order $7.50", price: "$12.95" },
      { name: "Homemade Pot Roast", description: "½ order $7.95", price: "$13.95" },
    ],
  },

  {
    section: "Quesadillas",
    note: "Served with salsa.",
    items: [
      { name: "Veggie", description: "Cheese, green peppers, red onions, black olives, mushrooms, & tomatoes", price: "$10.95" },
      { name: "Chicken", description: "Chicken, cheese, green peppers, red onions, & tomatoes", price: "$12.95" },
      { name: "House-smoked Pulled Pork", description: "Pulled pork, cheese, green peppers, red onions, & tomatoes", price: "$12.95" },
      { name: "Homemade Pot Roast", description: "Roast, cheese, green peppers, red onions, & tomatoes", price: "$12.95" },
    ],
  },

  {
    section: "Salads & Soups",
    note: "Salad dressings: ranch, honey mustard, Italian, balsamic & oil, or raspberry vinaigrette.",
    items: [
      { name: "Library Salad", description: "Greens, cheese, tomatoes, & mushrooms. Add blackened chicken for $4", price: "$10.95" },
      { name: "Dinner Salad", description: "Greens, cheese, tomatoes, & mushrooms", price: "$5.95" },
      { name: "Pot Roast in a Bread Bowl", description: "Chunks of roast, gravy, green beans, corn, & carrots simmering in our baked sourdough bowl", price: "$11.95" },
      { name: "Soup in a Bread Bowl", description: "Ask your server what we have today", price: "$10.95" },
    ],
  },

  {
    section: "Burgers & Sammies",
    note: "All sandwiches and burgers come with pickle spear, potato chips, and appropriate fixins.",
    items: [
      { name: "Short Rib Grilled Cheese", description: "Monterey, cheddar, caramelized onion, arugula", price: "$13.95" },
      { name: "Parmesan Buttered Grilled Cheese", description: "Monterey & cheddar", price: "$10.95" },
      { name: "Mushroom Grilled Cheese", description: "Wild mushroom & arugula", price: "$11.95" },
      { name: "Library Cheeseburger", description: "Angus beef, cheddar cheese, & all the proper veggies", price: "$11.95" },
      { name: "The Onion Cheeseburger", description: "Angus beef, American cheese, & caramelized onion", price: "$11.95" },
      { name: "Mushroom Swiss Burger", description: "The Swiss deserve no credit for this one", price: "$12.95" },
      { name: "Pot Roast Sliders", description: "Topped with truffle oil mashed new potatoes & onion tanglers. Does not come with chips or pickle", price: "$12.95" },
      { name: "House Smoked Pulled Pork Sandwich", description: "Topped with slaw, pickled red onion, & BBQ sauce", price: "$10.95" },
    ],
  },

  {
    section: "Pizzas",
    note: "10″ pizzas with the freshest ingredients on a hand-rolled dough seasoned with olive oil, fresh herbs, & cornmeal.",
    items: [
      { name: "Four Cheese", description: "Blended romano, parmesan, mozzarella, & provolone", price: "$11.95" },
      { name: "Tomato, Basil, & Garlic", description: "Ripe red tomatoes over fresh cut basil & house-roasted garlic", price: "$11.95" },
      { name: "Veggie Pie", description: "Black olives, red onions, mushrooms, tomatoes, & green peppers", price: "$11.95" },
      { name: "Pepperoni", description: "Generous amounts of thinly-sliced, spicy pepperoni", price: "$12.95" },
      { name: "Italian Sausage", description: "A hearty helping of chunky, crumbled sausage", price: "$12.95" },
      { name: "Combo Pizza", description: "Take the Veggie Pie & add Italian Sausage & Pepperoni", price: "$13.95" },
      { name: "BBQ Chicken", description: "A tangy blend of chicken, bacon, cilantro, & BBQ sauce", price: "$13.95" },
      { name: "Chicken Alfredo", description: "Blackened chicken, mushrooms & a very creamy alfredo sauce", price: "$13.95" },
    ],
  },

  {
    section: "Sweets",
    note: "",
    items: [
      { name: "La Baguette’s Chocolate Delight", description: "À la mode", price: "$6.95" },
      { name: "Salted Caramel Pretzel", description: "Chocolate or hot caramel sauce", price: "$5.95" },
      { name: "Eli’s New York Style Cheesecake", description: "Strawberry sauce", price: "$5.95" },
    ],
  },

  {
    section: "Drinks",
    note: "Happy hour every day, 3–6pm: all draft beers $2 less than the printed price.",
    // Adds a link next to the heading. Remove these two lines if you don't want it.
    linkText: "See the full beer list",
    linkTo: "on-tap/index.html",
    items: [
      { name: "Draft beer", description: "Light, pale, amber, dark, fruit and rotating taps", price: "$4–11" },
      { name: "Bottles & cans", description: "Domestic, import and seltzer", price: "$4–6" },
      { name: "MIO beer flights", description: "Pick any 4 made-in-Oklahoma drafts. Price varies slightly", price: "" },
      { name: "Wine", description: "White, red and rosé by the glass; bottles $17–42", price: "$4–11" },
    ],
  },

];
