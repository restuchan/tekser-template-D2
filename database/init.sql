-- TODO: Tulis query SQL kalian di sini (CREATE TABLE & INSERT) untuk inisialisasi database otomatis
-- 1. Buat Tabel Utama (Inventory Diecast)
CREATE TABLE IF NOT EXISTS diecast_inventory (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nama_model VARCHAR(255) NOT NULL,
    brand VARCHAR(100) NOT NULL,
    skala VARCHAR(50),
    harga INT NOT NULL,
    stok INT NOT NULL,
    kondisi VARCHAR(50),
    image_url TEXT, -- Kolom tambahan untuk link gambar
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. Buat Tabel Pendukung (Log Penjualan)
-- Sesuai skema laporan: id_transaksi, diecast_id, dll
CREATE TABLE IF NOT EXISTS sales_logs (
    id_transaksi INT AUTO_INCREMENT PRIMARY KEY,
    diecast_id INT,
    jumlah_terjual INT,
    total_pendapatan INT,
    tgl_terjual TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (diecast_id) REFERENCES diecast_inventory(id) ON DELETE CASCADE
);

-- 3. INSERT Data Dummy (Biar pas demo gak kosong)
INSERT INTO diecast_inventory (nama_model, brand, skala, harga, stok, kondisi, image_url) VALUES 
('Nissan Skyline GT-R (R34)', 'Hot Wheels', '1:64', 55000, 12, 'New', 'https://upload.wikimedia.org/wikipedia/commons/3/30/Hot_Wheels_Nissan_Skyline_GT-R_%28R34%29.jpg'),
('Toyota Supra MK4', 'Tomica Premium', '1:62', 125000, 5, 'Loose', 'https://upload.wikimedia.org/wikipedia/commons/0/07/Tomica_Toyota_Supra.jpg'),
('Honda Civic Type R (EK9)', 'Mini GT', '1:64', 180000, 8, 'New', 'https://upload.wikimedia.org/wikipedia/commons/6/6d/Honda_Civic_Type_R.jpg');