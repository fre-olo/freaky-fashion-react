import express from "express";
import cors from "cors";
import db from "./database/database";

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

app.get("/api/products", (req, res) => {
  const products = db.prepare("SELECT * FROM products").all();

  res.json(products);
});

app.listen(PORT, () => {
  console.log(`Servern startad på port ${PORT}`);
});
