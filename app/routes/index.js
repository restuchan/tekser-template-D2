// TODO: Definisikan semua jalur (Route) aplikasi kalian disini (GET, POST, PUT, DELETE)
const express = require('express');
const router = express.Router();
const db = require('../config/database'); // Pastikan path ini benar

// --- 1. READ (Halaman Utama) ---
router.get('/', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM diecast_inventory ORDER BY created_at DESC');
        // Render 'index.ejs' dan kirim data dengan nama variabel 'diecasts'
        res.render('index', { 
            diecasts: rows,
            title: 'Home - Diecast Store'
        });
    } catch (error) {
        console.error('Error fetching data:', error);
        res.status(500).send('Internal Server Error');
    }
});

// --- 2. CREATE (Tambah Data) ---

// A. Tampilkan Form Tambah
router.get('/add', (req, res) => {
    res.render('create', {
        title: 'Tambah Diecast Baru'
    });
});

// B. Proses Simpan Data (POST)
router.post('/store', async (req, res) => {
    // Ambil data dari body form
    const { nama_model, brand, skala, harga, stok, kondisi, image_url } = req.body;

    try {
        const sql = `INSERT INTO diecast_inventory 
                    (nama_model, brand, skala, harga, stok, kondisi, image_url) 
                    VALUES (?, ?, ?, ?, ?, ?, ?)`;
        
        await db.query(sql, [nama_model, brand, skala, harga, stok, kondisi, image_url]);
        res.redirect('/'); // Kembali ke halaman utama setelah sukses
    } catch (error) {
        console.error('Error inserting data:', error);
        res.status(500).send('Gagal menyimpan data');
    }
});

// --- 3. UPDATE (Edit Data) ---

// A. Tampilkan Form Edit (Ambil data lama berdasarkan ID)
router.get('/edit/:id', async (req, res) => {
    const id = req.params.id;
    try {
        // Ambil data spesifik berdasarkan ID
        const [rows] = await db.query('SELECT * FROM diecast_inventory WHERE id = ?', [id]);
        
        if (rows.length === 0) {
            return res.status(404).send('Data tidak ditemukan');
        }

        res.render('edit', {
            item: rows[0], // Kirim data lama ke form biar bisa diedit
            title: 'Edit Diecast'
        });
    } catch (error) {
        console.error(error);
        res.status(500).send('Error mengambil data edit');
    }
});

// B. Proses Update Data (POST)
router.post('/update/:id', async (req, res) => {
    const id = req.params.id;
    const { nama_model, brand, skala, harga, stok, kondisi, image_url } = req.body;

    try {
        const sql = `UPDATE diecast_inventory 
                    SET nama_model=?, brand=?, skala=?, harga=?, stok=?, kondisi=?, image_url=? 
                    WHERE id=?`;
        
        await db.query(sql, [nama_model, brand, skala, harga, stok, kondisi, image_url, id]);
        res.redirect('/');
    } catch (error) {
        console.error('Error updating data:', error);
        res.status(500).send('Gagal mengupdate data');
    }
});

// --- 4. DELETE (Hapus Data) ---
router.get('/delete/:id', async (req, res) => {
    const id = req.params.id;
    try {
        await db.query('DELETE FROM diecast_inventory WHERE id = ?', [id]);
        res.redirect('/');
    } catch (error) {
        console.error('Error deleting data:', error);
        res.status(500).send('Gagal menghapus data');
    }
});

module.exports = router;