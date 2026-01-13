// TODO: Ini adalah titik masuk aplikasi, setup Express, Middleware, dan Server Listener disini
require("dotenv").config();
const express = require("express");
const bodyParser = require("body-parser");
const path = require("path");
const mainRoutes = require("./routes/index");

const app = express();
const PORT = process.env.APP_PORT || 3000;

// --- MIDDLEWARE ---
app.set("views", path.join(__dirname, "view")); // <--- TAMBAHKAN INI (Kasih tau nama foldernya 'view')
app.set("view engine", "ejs");
// ... sisanya biarkan sama
app.set("view engine", "ejs");
//app.use(express.static("public"));
app.use(bodyParser.urlencoded({ extended: true }));

// --- USE ROUTES ---
app.use("/", mainRoutes);

// --- START SERVER ---
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
