const catalogue = {
  buri: {
    title: "Buri <em>Creations</em>",
    description: "Natural-fibre pieces made with buri and other local materials. Explore handmade angels, flowers, bags and keepsakes.",
    products: [
      ["Buri Angel Ornaments","Handcrafted angel decorations made with natural buri fibres.","https://lh5.googleusercontent.com/p/AF1QipMp-JNYG3Wk54LvkHSNThJaUguzrIaj2TnqcEIe%3Dw144-h144-k-no-p"],
      ["Buri Angels","Decorative angel figures in colourful handmade designs.","https://lh5.googleusercontent.com/p/AF1QipPpjI-dSCj50wX0M34zta_XHBnRU-YV302pwRrx%3Dw144-h144-k-no-p"],
      ["Buri Flowers & Accessories","Handmade floral details and wearable accessories.","https://lh5.googleusercontent.com/p/AF1QipMggeQPGNTGkqdI5NwrBpI6wQOOb3p6jpQK4KCI%3Dw144-h144-k-no-p"],
      ["Buri Bags","Woven pieces showcasing natural textures.","https://lh5.googleusercontent.com/p/AF1QipNRBzyl-N80UW6MlIK7yJQ1ing8saWfJjhjwSCh%3Dw144-h144-k-no-p"]
    ]
  },
  festive: {
    title: "Festive <em>Decorations</em>",
    description: "Handmade seasonal decorations and keepsakes, including Christmas ornaments, trees, angels and nativity-inspired pieces.",
    products: [
      ["Buri Christmas Trees","Miniature handmade Christmas tree decorations.","https://lh5.googleusercontent.com/p/AF1QipNxGn05Avt2EnVZGG5HnX8NxNyxaErGdIN9bc4i%3Dw144-h144-k-no-p"],
      ["Christmas Angels","Decorative angels made from natural and locally sourced materials.","https://lh5.googleusercontent.com/p/AF1QipO0noz93N_OtFmvrYIUy9vvjYjwJVwXjeuCRiZK%3Dw144-h144-k-no-p"],
      ["Nativity Set & Ornaments","Seasonal display pieces and handcrafted ornaments.","https://lh5.googleusercontent.com/p/AF1QipOoRH0SWeZiujTyDjB0iXgGj2EF_-_23qX6f0FF%3Dw144-h144-k-no-p"],
      ["Handmade Holiday Decor","Festive creations showcased by Lovehandkrafted Shop.","https://lh5.googleusercontent.com/p/AF1QipNiMV-TuzO9FH7GaC45Z5loWJTOaPKPcU9QZHwN%3Dw640-k-no"]
    ]
  },
  paper: {
    title: "Paper &amp; <em>Quill Crafts</em>",
    description: "Colourful paper creations and quilled details, from scrapbook decorations to paper angels and small keepsakes.",
    products: [
      ["Paper Angels","Lightweight decorative angels made with paper craft techniques.","https://lh5.googleusercontent.com/p/AF1QipPwu70hIP0_gN65xBaTA54RTlB-a9Rh38Xdbxwl%3Dw144-h144-k-no-p"],
      ["Quilled Items","Decorative pieces made with carefully shaped paper strips.","https://lh5.googleusercontent.com/p/AF1QipO0noz93N_OtFmvrYIUy9vvjYjwJVwXjeuCRiZK%3Dw144-h144-k-no-p"],
      ["Scrapbook Decorations","Small handmade details to personalise scrapbook pages.","https://lh5.googleusercontent.com/p/AF1QipMUrUk6a4KKFXKFZ7tvn_E9xHM6ctUZMwQjLD6p%3Dw144-h144-k-no-p"],
      ["Keychains & Keepsakes","Colourful handmade gifts and small accessories.","https://lh5.googleusercontent.com/p/AF1QipPMtm-LCXjsh4U57mCX7XKNr031MoCwN-4e_Z3c%3Dw144-h144-k-no-p"]
    ]
  }
};
const key = new URLSearchParams(window.location.search).get("category") || "buri";
const data = catalogue[key] || catalogue.buri;
document.title = data.title.replace(/<[^>]+>/g, "") + " | Lovehandkrafted Shop";
document.getElementById("category-title").innerHTML = data.title;
document.getElementById("category-description").textContent = data.description;
document.getElementById("product-grid").innerHTML = data.products.map(([name, description, image]) => `
  <article class="product-card">
    <img src="${image}" alt="${name} by Lovehandkrafted Shop" loading="lazy">
    <div class="product-copy">
      <h2>${name}</h2>
      <p>${description}</p>
      <a href="https://www.facebook.com/Lovehandkrafted/" target="_blank" rel="noopener">Ask about this creation ↗</a>
    </div>
  </article>
`).join("");
const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();
