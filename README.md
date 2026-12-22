# MyExpoCard

Aplikasi kartu profil digital sederhana yang dibangun menggunakan **React Native** dan **Expo**. Aplikasi ini menampilkan informasi identitas diri, daftar keahlian (*skills*), motto hidup, serta tombol kontak interaktif.

## Fitur Utama

- **Foto Profil:** Menampilkan foto profil berbentuk lingkaran dengan bingkai (*border*) berwarna biru muda (`#38bdf8`).
- **Identitas Diri:** Menampilkan nama lengkap, NIM, dan program studi.
- **Lencana Keahlian (*Skill Badges*):** Menampilkan daftar keahlian dalam bentuk label berwarna-warni (`React Native`, `JavaScript`, `UI/UX Design`, `HTML`).
- **Motto Hidup:** Menampilkan kutipan motivasi di bagian tengah kartu.
- **Tombol Kontak Interaktif:** Tombol **"Hubungi Saya"** menggunakan komponen `Pressable` dengan efek tekan (*opacity*) yang memunculkan dialog `Alert` berisi alamat email.
- **Desain Modern (*Dark Mode*):** Menggunakan skema warna gelap (*slate*) dengan efek bayangan (*shadow* untuk iOS dan *elevation* untuk Android).

## Tampilan / Identitas

- **Nama:** Bryan Stevenson Leonardo
- **NIM:** 253303620006
- **Program Studi:** Sistem Information
- **Email:** bryanstevensonleonardo@unprimdn.ac.id

## Teknologi yang Digunakan

- [React Native](https://reactnative.dev/)
- [Expo](https://expo.dev/)
- JavaScript

## Struktur Folder

```text
MyExpoCard/
├── .expo/
├── .vscode/
├── assets/
│   └── fotoku.jpg
├── scripts/
├── src/
├── .gitignore
├── AGENTS.md
├── App.js
├── app.json
├── LICENSE
├── package-lock.json
├── package.json
├── README.md
└── tsconfig.json
