const express = require("express");
const app = express();
const port = 3000;

// Parsing data ke json
app.use(express.json());

// Route
app.get("/", (req, res) => {
  res.json({
    message: "Kumaha damang",
    status: "success 😍",
  });
});

// jalankan server nya
app.listen(port, () => {
  console.log(`Server parantos jalan di http://localhost:${port}`);
});
