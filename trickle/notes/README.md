# Project Akhirat - Documentation

## Overview
Project Akhirat adalah website modern yang menggabungkan platform berita dan portofolio profesional dengan tema futuristik hitam dan biru.

## Struktur Website

### Halaman Utama
- **index.html** - Homepage dengan hero section, preview berita, dan preview portofolio
- **news.html** - Halaman daftar berita dengan filter kategori
- **portfolio.html** - Halaman showcase portofolio dengan filter project
- **about.html** - Halaman tentang visi, misi, dan nilai-nilai
- **contact.html** - Halaman kontak dengan form dan informasi kontak

## Tema & Design

### Warna
- Primary: #0B6EFE (Biru Neon)
- Secondary: #0A0F3C (Biru Gelap)
- Accent: #00D9FF (Cyan)
- Background: #000000 (Hitam)
- Text: #FFFFFF (Putih)

### Gaya Visual
- Futuristik dan modern
- Efek glow biru pada elemen penting
- Minimalis dengan fokus pada konten
- Animasi hover yang smooth

## Komponen Utama

### Header
- Logo dan brand name
- Navigasi utama
- Mobile responsive menu

### Footer
- Link navigasi
- Informasi sosial media
- Copyright notice

## Teknologi
- React 18
- TailwindCSS
- Lucide Icons

## Admin System

### Login Credentials (Demo)
- Email: project.akhirat.jatim@gmail.com
- Password: admin123

### Admin Features
- Login/Logout
- Dashboard untuk kelola berita
- CRUD berita (Create, Read, Update, Delete)
- Upload foto berita via URL
- Preview dan edit berita

### Admin Pages
- **admin-login.html** - Halaman login admin
- **admin-dashboard.html** - Dashboard kelola berita
- **news-detail.html** - Halaman detail berita lengkap

## Data Storage
- Menggunakan LocalStorage untuk menyimpan data dummy
- Data admin dan berita tersimpan di browser
- Data akan hilang jika LocalStorage dibersihkan

## Update History
- 23 Nov 2025: Tambah sistem admin dengan login dan kelola berita
- 22 Nov 2025: Initial setup dengan 5 halaman utama
