const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json()); // Untuk membaca body berformat JSON

// Database sederhana di memori (In-Memory Database)
let products = [
  { id: 1, name: "Laptop Business", price: 15000000 },
  { id: 2, name: "Mouse Wireless", price: 250000 }
];

// --- ROUTES ---

// 1. GET ALL (Read): Mengambil semua data
app.get('/api/products', (req, res) => {
  res.json({
    message: "Berhasil mengambil semua data",
    data: products
  });
});

// 2. GET BY ID (Read): Mengambil satu data berdasarkan ID
app.get('/api/products/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const product = products.find(p => p.id === id);

  if (product) {
    res.json({ message: "Data ditemukan", data: product });
  } else {
    res.status(404).json({ message: "Data tidak ditemukan" });
  }
});

// 3. POST (Create): Menambah data baru
app.post('/api/products', (req, res) => {
  const { name, price } = req.body;
  const newProduct = {
    id: products.length + 1,
    name,
    price
  };
  products.push(newProduct);
  res.status(201).json({ message: "Data berhasil ditambahkan", data: newProduct });
});

// 4. PUT (Update): Mengubah data yang sudah ada
app.put('/api/products/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const { name, price } = req.body;
  const index = products.findIndex(p => p.id === id);

  if (index !== -1) {
    products[index] = { id, name, price };
    res.json({ message: "Data berhasil diperbarui", data: products[index] });
  } else {
    res.status(404).json({ message: "Data tidak ditemukan" });
  }
});

// 5. DELETE (Delete): Menghapus data
app.delete('/api/products/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = products.findIndex(p => p.id === id);

  if (index !== -1) {
    const deletedProduct = products.splice(index, 1);
    res.json({ message: "Data berhasil dihapus", data: deletedProduct });
  } else {
    res.status(404).json({ message: "Data tidak ditemukan" });
  }
});

// Jalankan Server
app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});