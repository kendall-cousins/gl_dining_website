/* The Library's drinks list. This is the ONLY place to edit drinks.
   It fills the On Tap page (lists, tab counts, the beer flight list) and the "beers on tap" count on the home page.

   Each drink is one line:
     name    what the drink is called
     note    optional extra shown next to the name, e.g. "10 oz", "Bottle only", "House wine"
     style   optional style shown in its own column, e.g. "Light", "Pale", "Red"
     price   shown exactly as written, e.g. "$5.50", "$9/34" (glass/bottle) or "MKT"
     img     photo, path from the top of the site, e.g. "images/media/draft-beer/guiness.jpg"
     url     optional brewer/maker/winery website (leave out to hide the website button)
     flight  drafts only: true if it can go in a made-in-Oklahoma beer flight

   The first drink in each list is the one shown when the page opens.
   Keep the comma at the end of every line except the last one in each list.
   Apostrophes (’ or ') are fine inside the "…" quotes; a double quote must be written as \". */
var DRINKS = {
  drafts: [
    { name: "Anthem Pollinator Pilsner", style: "Light", price: "$5.50", img: "images/media/draft-beer/pollinator-pilsner.jpeg", url: "https://anthembrewing.com", flight: true },
    { name: "Michelob Ultra", style: "Light", price: "$4", img: "images/media/draft-beer/ultra.jpg", url: "https://www.michelobultra.com" },
    { name: "Pabst Blue Ribbon", style: "Light", price: "$4", img: "images/media/draft-beer/pabst-blue-ribbon.jpg", url: "https://pabstblueribbon.com" },
    { name: "Boulevard Tank 7", note: "10 oz", style: "Light", price: "$6", img: "images/media/draft-beer/boulevard-tank-7.jpg", url: "https://www.boulevard.com" },
    { name: "Stella Artois", style: "Light", price: "$6", img: "images/media/draft-beer/stella-artois.webp", url: "https://www.stellaartois.com" },
    { name: "Blue Moon", style: "Light", price: "$5.50", img: "images/media/draft-beer/blue-moon.jpg", url: "https://www.bluemoonbrewingcompany.com" },
    { name: "Boulevard Wheat", style: "Light", price: "$5.50", img: "images/media/draft-beer/boulevard-wheat.jpg", url: "https://www.boulevard.com" },
    { name: "Anthem Golden One", style: "Light", price: "$5.50", img: "images/media/draft-beer/anthem-golden-one.webp", url: "https://anthembrewing.com", flight: true },
    { name: "Cowboy Cold", style: "Light", price: "$5.50", img: "images/media/draft-beer/cowboy-cold.jpg", url: "https://www.cowboycold.com/" },
    { name: "Stonecloud Neon Sunshine", style: "Light", price: "$7", img: "images/media/draft-beer/stonecloud-neon-sunshine.jpg", url: "https://stonecloudbrewing.com", flight: true },
    { name: "Pacifico", style: "Light", price: "$5.50", img: "images/media/draft-beer/pacifico.jpg", url: "https://www.discoverpacifico.com/" },
    { name: "Yuengling", style: "Light", price: "$5.50", img: "images/media/draft-beer/yeungling.jpg", url: "https://www.yuengling.com" },
    { name: "Corona Premier", style: "Light", price: "$5.50", img: "images/media/draft-beer/corona-premier.jpg", url: "https://www.coronausa.com" },
    { name: "Founders All Day IPA", style: "Pale", price: "$6", img: "images/media/draft-beer/founders-day-ipa.webp", url: "https://foundersbrewing.com" },
    { name: "COOP F5 IPA", style: "Pale", price: "$7", img: "images/media/draft-beer/coop-f5-ipa.jpg", url: "https://coopaleworks.com", flight: true },
    { name: "Sierra Nevada Pale Ale", style: "Pale", price: "$7", img: "images/media/draft-beer/sierra-nevada-pale-ale.jpg", url: "https://sierranevada.com" },
    { name: "Roughtail ERWO", style: "Pale", price: "$7", img: "images/media/draft-beer/roughtail-erwo.jpg", url: "https://roughtailbeer.com", flight: true },
    { name: "Stonecloud Astrodog IPA", style: "Pale", price: "$7", img: "images/media/draft-beer/stonecloud-astrodog-ipa.avif", url: "https://stonecloudbrewing.com", flight: true },
    { name: "Skydance Fancy Dance IPA", style: "Pale", price: "$7", img: "images/media/draft-beer/skydance-fancy-dance-ipa.jpg", url: "https://skydancebrewing.com", flight: true },
    { name: "COOP DNR", note: "10 oz", style: "Amber", price: "$8", img: "images/media/draft-beer/coop-dnr.jpg", url: "https://coopaleworks.com", flight: true },
    { name: "Shiner Bock", style: "Amber", price: "$6", img: "images/media/draft-beer/shiner-bock.jpg", url: "https://www.shiner.com" },
    { name: "Abita Amber", style: "Amber", price: "$8", img: "images/media/draft-beer/abita-amber.jpg", url: "https://abita.com" },
    { name: "Skydance NDN Amber", style: "Amber", price: "$6", img: "images/media/draft-beer/skydance-ndn-amber.jpg", url: "https://skydancebrewing.com" },
    { name: "Big Sky Moose Drool", style: "Amber", price: "$5.50", img: "images/media/draft-beer/big-sky-moose-drool.jpg", url: "https://bigskybrew.com" },
    { name: "Left Hand Milk Stout", note: "10 oz", style: "Dark", price: "$7", img: "images/media/draft-beer/left-hand-milk-stout.jpg", url: "https://www.lefthandbrewing.com" },
    { name: "Guinness", style: "Dark", price: "$7", img: "images/media/draft-beer/guiness.jpg", url: "https://www.guinness.com" },
    { name: "Prairie Bomb", note: "10 oz", style: "Dark", price: "$8", img: "images/media/draft-beer/prairie-bomb.webp", url: "https://prairieales.com", flight: true },
    { name: "Prairie Brewing Rotator", style: "Rotator", price: "MKT", img: "images/media/draft-beer/prairie-roator.avif", url: "https://prairieales.com", flight: true },
    { name: "405 Brewing Rotator", style: "Rotator", price: "MKT", img: "images/media/draft-beer/405-rotator.png", url: "https://www.instagram.com/405brewing/?hl=en", flight: true },
    { name: "Random Rotator", style: "Rotator", price: "MKT", img: "images/media/interior/pour-2.jpg" },
    { name: "Lindeman’s Framboise", note: "10 oz", style: "Fruit", price: "$11", img: "images/media/draft-beer/lindemans-framboise.webp", url: "https://www.lindemans.be" },
    { name: "Anthem Super Fancy", style: "Fruit", price: "$6", img: "images/media/draft-beer/anthem-super-fancy.jpeg", url: "https://anthembrewing.com", flight: true },
    { name: "Prairie Rainbow Sherbet", style: "Fruit", price: "$6", img: "images/media/draft-beer/prairie-rainbow-sherbet.jpg", url: "https://prairieales.com", flight: true },
    { name: "Angry Orchard", style: "Fruit", price: "$5.50", img: "images/media/draft-beer/angry-orchard.jpg", url: "https://www.angryorchard.com" }
  ],
  bottles: [
    { name: "Miller Lite", price: "$4", img: "images/media/bottle-beer/miller-lite.png", url: "https://www.millerlite.com" },
    { name: "Coors Lite", price: "$4", img: "images/media/bottle-beer/coors-lite.jpg", url: "https://www.coorslight.com" },
    { name: "Dos Equis", price: "$5", img: "images/media/bottle-beer/dos-equis.jpg", url: "https://www.dosequis.com" },
    { name: "COOP Schooner", price: "$6", img: "images/media/bottle-beer/coop-schooner.jpg", url: "https://coopaleworks.com" },
    { name: "Fat Tire", price: "$5", img: "images/media/bottle-beer/fat-tire.jpg", url: "https://www.newbelgium.com" },
    { name: "Red Stripe", price: "$5", img: "images/media/bottle-beer/red-stripe.jpg", url: "https://www.redstripebeer.com" },
    { name: "Negra Modelo", price: "$5", img: "images/media/bottle-beer/modelo.jpeg", url: "https://www.modelousa.com" },
    { name: "Dogfish Head SeaQuench", price: "$6", img: "images/media/bottle-beer/dogfish-head.png", url: "https://www.dogfish.com" },
    { name: "Austin Pineapple", price: "$6", img: "images/media/bottle-beer/austin-pineapple.jpg", url: "https://austineastciders.com" },
    { name: "NUTRL Seltzer", price: "$6", img: "images/media/bottle-beer/nutrl.png", url: "https://www.nutrlusa.com" },
    { name: "Estrella Damm Daura", note: "Gluten free", price: "$5", img: "images/media/bottle-beer/estrella-damm-daura.png", url: "https://www.estrelladamm.com" }
  ],
  wine: [
    { name: "Kendall Jackson Chardonnay", style: "White", price: "$11/42", img: "images/media/wine/kendall-jackson-chardonney.webp", url: "https://www.kj.com" },
    { name: "Riff Pinot Grigio", style: "White", price: "$9.5/36", img: "images/media/wine/riff-pinot-grigio.jpg", url: "https://www.aloislageder.eu" },
    { name: "Atlantique Sauvignon Blanc", style: "White", price: "$8.5/33", img: "images/media/wine/atlantique-sb.jpeg" },
    { name: "Wente Riesling", style: "White", price: "$9/34", img: "images/media/wine/wente-reisling.jpg", url: "https://wentevineyards.com" },
    { name: "And Why Am I Mr. Pink Rosé", note: "Bottle only", style: "Rosé", price: "$41", img: "images/media/wine/and-why-am-i-mr-pink-rose.webp" },
    { name: "Brut Opera Prima", style: "Sparkling", price: "$4/17", img: "images/media/wine/brut-opera-prima.webp", url: "https://operaprimausa.com/products/brut/" },
    { name: "Pullus Halozan Red Wine", style: "Red", price: "$9/34", img: "images/media/wine/pullus-halozen-red.jpg", url: "https://www.ptujska-klet.si/en/" },
    { name: "Bodini Malbec", style: "Red", price: "$7/26", img: "images/media/wine/bodini-malbec.webp", url: "https://www.vineconnections.com/argentine-wine/bodini/" },
    { name: "Pavette Pinot Noir", note: "Bottle only", style: "Red", price: "$33", img: "images/media/wine/pavette-pinot-noir.webp" },
    { name: "Colores Del Sol Malbec", note: "Bottle only", style: "Red", price: "$30", img: "images/media/wine/colores-del-sol.jpg", url: "https://www.coloresdelsolwines.com/wines/malbec" },
    { name: "Ultraviolet Cab Sauvignon", style: "Red", price: "$8/31", img: "images/media/wine/ultraviolet-cs.webp" },
    { name: "Carnivor Zinfandel", style: "Red", price: "$7/27", img: "images/media/wine/carnivor-zin.webp", url: "https://www.carnivorwine.com/" },
    { name: "The Pinot Project Rosé", note: "Can (2 glasses)", style: "Canned", price: "$12", img: "images/media/wine/the-pinot-project.jpg", url: "https://www.skurnik.com/producer/the-pinot-project/" },
    { name: "The Pinot Project Pinot Noir", note: "Can (2 glasses)", style: "Canned", price: "$12", img: "images/media/wine/the-pinotproject-noir.webp", url: "https://www.skurnik.com/producer/the-pinot-project/" },
    { name: "Angeline Chardonnay", note: "House wine", style: "White", price: "$7", img: "images/media/wine/angeline-chardonney.jpg", url: "https://www.martinraywinery.com/angeline/" },
    { name: "Angeline Cabernet Sauvignon", note: "House wine", style: "Red", price: "$7", img: "images/media/wine/angeline-cab.jpg", url: "https://www.martinraywinery.com/angeline/" }
  ]
};
