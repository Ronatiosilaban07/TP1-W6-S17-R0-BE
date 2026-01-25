# LoveSkin – Backend API

LoveSkin Backend adalah RESTful API untuk aplikasi **belanja skincare LoveSkin**.  
Backend ini dibangun menggunakan **Node.js**, **Express.js**, dan **MongoDB**, serta menangani **autentikasi superadmin**, **CRUD produk**, dan **upload gambar**.

Saat pertama kali dijalankan, sistem akan **otomatis melakukan seeding akun superadmin**.

---

## 🚀 Tech Stack

- 🟢 **Node.js**
- ⚙️ **Express.js**
- 🍃 **MongoDB + Mongoose**
- 🔐 **JWT (JSON Web Token)**
- 🔑 **bcrypt**
- 🖼️ **Multer** (upload gambar)
- 📦 **dotenv**
- 🧪 **Nodemon** (development)

---

## ✨ Fitur Utama

### 🔐 Authentication & Authorization
- Login superadmin
- Password terenkripsi menggunakan **bcrypt**
- Autentikasi menggunakan **JWT**
- Proteksi endpoint admin (CRUD)

### 🛠️ Product Management (Admin Only)
- Create produk (dengan upload gambar)
- Read produk
- Update produk
- Delete produk

### 👤 Auto Seed Admin
- Saat server pertama kali dijalankan:
  - Sistem otomatis membuat **akun superadmin**
  - Hanya dibuat **jika belum ada admin di database**

---

## 📂 Struktur Project (Contoh)
├── controllers/
├── models/
├── routes/
├── middlewares/
├── config/
├── utils/
├── uploads/
├── seeders/
├── app.js
├── server.js
└── .env

## Running 
npm run dev
