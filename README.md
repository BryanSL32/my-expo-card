# MyExpoCard

Aplikasi kartu profil digital sederhana yang dibangun menggunakan **React Native** dan **Expo**. Aplikasi ini menampilkan informasi identitas diri, daftar keahlian (*skills*), motto hidup, serta tombol kontak interaktif.

## Identitas Pembuat
- Nama : Bryan Stevenson Leonardo
- Nim : 253303620006
- Program Studi : Sistem Informasi

## Fitur Utama

- **Foto Profil:** Menampilkan foto profil berbentuk lingkaran dengan bingkai (*border*) berwarna biru muda (`#38bdf8`).
- **Identitas Diri:** Menampilkan nama lengkap, NIM, dan program studi.
- **Lencana Keahlian (*Skill Badges*):** Menampilkan daftar keahlian dalam bentuk label berwarna-warni (`React Native`, `JavaScript`, `UI/UX Design`, `HTML`).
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
```

## Cara Menjalankan Proyek

1. **Clone repositori ini**
   ```bash
   git clone [https://github.com/BryanSL32/my-expo-card.git](https://github.com/BryanSL32/my-expo-card.git)
   ```

2. **Masuk ke direktori proyek**
   ```bash
   cd my-expo-card
   ```

3. **Instal dependensi**
   ```bash
   npm install
   ```

4. **Jalankan server Expo**
   ```bash
   npx expo start
   ```

5. **Buka aplikasi**
   - Pindai kode QR menggunakan aplikasi **Expo Go** di perangkat Android atau iOS.
   - Atau tekan `a` untuk membuka di emulator Android, `i` untuk simulator iOS, dan `w` untuk menjalankan di browser web.

## Screenshot dari Handphone
<img width="280"  alt="tp3 1" src="https://github.com/user-attachments/assets/21a707d5-7edd-43bc-9567-7968dfb37bbe" />
<img width="280"  alt="tp3" src="https://github.com/user-attachments/assets/a2a73c34-180d-4577-93ce-db500526f82b" />
