# Nexa Info — Website Tautan Resmi

Website link-in-bio bertema cyber/tactical untuk komunitas Nexa, dibangun dengan Node.js + Express.js.

## 🚀 Cara Menjalankan

### 1. Install Dependencies

```bash
npm install
```

### 2. Jalankan Server

**Mode production:**
```bash
npm start
```

**Mode development (auto-reload):**
```bash
npm run dev
```

### 3. Buka Browser

```
http://localhost:3000
```

## 📁 Struktur Proyek

```
nexa-info/
├── app.js                 # Entry point Express
├── package.json
├── routes/
│   └── index.js           # Route & data tautan
├── views/
│   ├── index.ejs          # Halaman utama
│   └── 404.ejs            # Halaman 404
└── public/
    ├── css/
    │   └── style.css      # Stylesheet utama
    └── js/
        ├── particles.js   # Efek partikel background
        └── main.js        # Interaksi UI
```

## ✏️ Kustomisasi Tautan

Edit file `routes/index.js` untuk mengubah data tautan:

```js
const links = [
  {
    title: 'Nama Tautan',
    description: 'Deskripsi singkat',
    icon: 'whatsapp',   // whatsapp | group | dollar
    iconBg: '#25D366',  // warna background icon
    badge: 'OFFICIAL',  // OFFICIAL | NEW | null
    badgeColor: 'official', // official | new
    url: 'https://link-tujuan.com',
  },
  // tambahkan lebih banyak...
];
```

## 🛠️ Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js v4
- **Template Engine**: EJS
- **Styling**: CSS3 dengan CSS Variables
- **Fonts**: Google Fonts (Orbitron, Rajdhani)

## 🌐 Deploy

Bisa di-deploy ke platform berikut:
- **Vercel** — tambahkan `vercel.json`
- **Railway** — otomatis detect Node.js
- **Render** — setting start command: `node app.js`
- **VPS** — gunakan PM2: `pm2 start app.js --name nexa-info`

## 📄 Lisensi

© 2026 Nexa Community
