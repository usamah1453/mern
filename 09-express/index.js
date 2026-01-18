const express = require("express");
const fs = require("fs");
const app = express();
const port = 3000;

// Parsing data ke json
app.use(express.json());

// membaca file json
function readFile() {
  const data = fs.readFileSync("products.json", "utf-8");
  return JSON.parse(data);
}

// menulis file json
function writeFile(data) {
  fs.writeFileSync("products.json", JSON.stringify(data, null, 2), "utf-8");
}

// Route
app.get("/", (req, res) => {
  res.json({
    message: "Kumaha damang",
    status: "success 😍",
  });
});

//Route 1
app.get("/api/products", (req, res) => {
  const products = readFile();
  res.json(products);
});

//route get by id
app.get("/api/products/:id", (req, res) => {
  const products = readFile();
  const product = products.find((p) => p.id == req.params.id);
  if (!product)
    return res.status(404).json({ message: "Product tidak ada titik." });
  res.json(product);
});

//route created product
app.post("/api/products", (req, res) => {
  const products = readFile();
  const { title, price, thumbnail } = req.body;

  const newProduct = {
    id: products.length + 1,
    title,
    price,
    thumbnail,
  };

  products.push(newProduct);
  writeFile(products);
  res.status(201).json({ newProduct, message: "udah di tambahin!" });
});

//route update product
app.put("/api/products/:id", (req, res) => {
  const products = readFile();
  const { title, price, thumbnail } = req.body;
  const index = products.findIndex((p) => p.id == req.params.id);

  if (index === -1) {
    return res.status(404).json({ message: "Product tidak ada" });
  }

  products[index] = { ...products[index], title, price, thumbnail };
  writeFile(products);
  res
    .status(200)
    .json({ message: "Product updated", product: products[index] });
});

// jalankan server nya
app.listen(port, () => {
  console.log(`Server parantos jalan di http://localhost:${port}`);
});
