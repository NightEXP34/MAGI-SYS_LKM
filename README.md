# NERV // LKM COMMAND SYSTEM
### Documentation Archive — INFORMATIKA Angkatan 2025

```
 ╔══════════════════════════════════════════════════════════╗
 ║  NERV LKM DOCUMENTATION SYSTEM v2.5.1                    ║
 ║  UNIT-07 // INFORMATIKA — ANGKATAN 2025                  ║
 ║  SYSTEM STATUS: ONLINE // PILOT SYNC: 87.4%              ║
 ╚══════════════════════════════════════════════════════════╝
```

---

## PROJECT OVERVIEW

Website dokumentasi LKM bertema **Evangelion Mecha Command Interface** — sebuah sistem arsip pertemuan yang dirancang seperti terminal kontrol pilot EVA. Tiga pertemuan LKM direpresentasikan sebagai **mission nodes** dengan sistem progres 33% → 66% → 99%.

### Design Language
- Futuristic military HUD & mecha control interface
- Evangelion-inspired color system: black, deep charcoal, orange warning, muted green, cyan
- Scan lines, grid overlays, glitch effects, animated pulse rings
- Terminal typography dengan `Orbitron` (display) + `Share Tech Mono` (terminal)
- Angular geometry, asymmetrical layouts, HUD corner frames

---

## FILE STRUCTURE

```
Root/
├── index.html              ← Homepage: boot screen + progress dashboard
│
├── pages/
│   ├── meeting1.html       ← Pertemuan 1 (COMPLETE — 33%)
│   ├── meeting2.html       ← Pertemuan 2 (IN PROGRESS — 66%)
│   └── meeting3.html       ← Pertemuan 3 (LOCKED — 99%)
│
├── css/
│   ├── main.css            ← Core: variables, layout, typography, base components
│   ├── hud.css             ← HUD components: nodes, pilot status, material modules
│   ├── animations.css      ← All keyframes: glitch, pulse, scan, flicker, reveal
│   └── boot.css            ← Boot sequence screen styles
│
├── js/
│   ├── data.js             ← ★ EDIT THIS to update content
│   ├── boot.js             ← Boot animation sequence controller
│   ├── main.js             ← Core: clock, header, footer, utilities
│   ├── progress.js         ← Homepage: render progress nodes + pilot status
│   └── navigation.js       ← Meeting pages: render content from data.js
│
├── assets/
│   ├── icons/              ← Place custom icons here
│   └── images/             ← Place images here
│
└── README.md               ← This file
```

---

## HOW TO RUN LOCALLY

### Option 1: VS Code Live Server (Recommended)
```bash
# Install Live Server extension, then right-click index.html → Open with Live Server
```

### Option 2: Python HTTP Server
```bash
cd /path/to/project
python3 -m http.server 8080
# Open: http://localhost:8080
```

### Option 3: Node.js
```bash
npx serve .
# or
npx http-server .
```

> ⚠️ **PENTING:** Jangan buka `index.html` langsung sebagai file (`file://`). Gunakan local server agar path relatif CSS/JS bekerja dengan benar.

---

## HOW TO EDIT MEETING DATA

Semua konten tersimpan di satu file: **`js/data.js`**

### 1. Ubah Info Group / Kelompok
```javascript
group: {
  name:       "NAMA KELOMPOKMU",        // ← Ubah ini
  codename:   "GRP-07",
  division:   "INFORMATIKA — ANGKATAN 2025",
  university: "Nama Universitas",       // ← Ubah ini
  sync_rate:  "87.4%",                  // ← Ubah sesuai kondisi
}
```

### 2. Ubah Nama Anggota
```javascript
members: [
  { index: "01", name: "NAMA LENGKAP ANGGOTA 1", role: "Ketua Kelompok", sync: "94%", status: "ONLINE" },
  { index: "02", name: "NAMA LENGKAP ANGGOTA 2", role: "Wakil Ketua",     sync: "91%", status: "ONLINE" },
  // ... tambah atau hapus anggota sesuai kebutuhan
]
```

### 3. Update Status Meeting (Lock/Unlock)
```javascript
// Di setiap meeting object, ubah field "lock":
lock: "active"   // ← Pertemuan selesai, dapat diakses
lock: "partial"  // ← Pertemuan sedang berlangsung
lock: "locked"   // ← Pertemuan belum berlangsung
```

### 4. Update Materi Meeting
```javascript
materials: [
  {
    code:    "MAT-01A",           // Kode modul (boleh diubah)
    index:   "01",                // Nomor urut
    title:   "JUDUL MATERI",      // ← Ubah ini
    description: "Deskripsi...",  // ← Ubah ini
    topics: [
      "Poin bahasan 1",           // ← Ubah ini
      "Poin bahasan 2",
      "...dst"
    ],
    status: "DATA LOADED"         // atau "AWAITING DATA"
  }
]
```

### 5. Ubah Tanggal dan Informasi Meeting
```javascript
{
  date:        "2025-09-08",           // Format ISO
  dateDisplay: "08 SEPTEMBER 2025",    // Format tampil
  time:        "08:00 — 12:00 WIB",
  location:    "Gedung A — Aula Utama",
  facilitator: "Panitia LKM 2025",
}
```

---

## HOW TO REPLACE PLACEHOLDER TEXT

1. **Nama Kelompok & Anggota:** Edit `SITE_DATA.group` dan `SITE_DATA.members` di `js/data.js`
2. **Materi Pertemuan:** Edit `SITE_DATA.meetings[n].materials` di `js/data.js`
3. **Catatan/Notes:** Edit `SITE_DATA.meetings[n].notes` di `js/data.js`
4. **Unlock Meeting:** Ubah `lock: "locked"` → `lock: "active"` di `js/data.js`
5. **Warna/Tema:** Edit CSS variables di `:root {}` dalam `css/main.css`

---

## BOOT SEQUENCE

Boot screen muncul **sekali per sesi browser**. Setelah selesai, `sessionStorage` menyimpan flag `nerv_boot_done = 1` sehingga boot tidak diulang saat navigasi antar halaman.

Untuk mengulang boot sequence: buka tab baru, atau hapus sessionStorage via DevTools.

Untuk mengedit pesan boot, ubah array `LOG_LINES` di `js/boot.js`.

---

## TEKNOLOGI

- **HTML5** — Semantic markup
- **CSS3** — Custom properties, animations, clip-path, grid/flexbox
- **Vanilla JavaScript** — No frameworks, no dependencies
- **Google Fonts** — Orbitron, Share Tech Mono, Rajdhani (loaded via CDN)

---

## CUSTOMIZATION TIPS

| Goal | File | What to Change |
|------|------|----------------|
| Warna utama | `css/main.css` | `--col-orange`, `--col-cyan` |
| Nama sistem | `js/data.js` | `group.name`, `group.codename` |
| Pesan boot | `js/boot.js` | `LOG_LINES` array |
| Tambah meeting | `js/data.js` | Tambah object ke `meetings[]` |
| Font | `css/main.css` | `--font-display`, `--font-terminal` |

---

```
// END OF README — NERV LKM SYSTEM DOCUMENTATION
// CLASSIFIED — UNIT-03 EYES ONLY
// STATUS: NOMINAL
```
