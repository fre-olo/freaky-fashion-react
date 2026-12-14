import db from "./database";

const insertProduct = db.prepare(
  `
    INSERT OR IGNORE INTO products (name, description, brand, image, sku, price, slug, publication_date)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
`,
);
insertProduct.run(
  "Svart T-shirt",
  "Klassisk svart t-shirt i bomull",
  "Levi's",
  "/images/black-tshirt.jpg",
  "TS001",
  19900,
  "svart-t-shirt",
  "2026-12-13",
);

insertProduct.run(
  "Vit Hoodie",
  "Vit hoodie i bomull",
  "Nike",
  "/images/white-hoodie.jpg",
  "HD001",
  59900,
  "vit-hoodie",
  "2026-12-13",
);

insertProduct.run(
  "Svarta Jeans",
  "Svarta jeans med rak passform",
  "Levi's",
  "/images/black-jeans.jpg",
  "JN001",
  79900,
  "svarta-jeans",
  "2026-12-13",
);
