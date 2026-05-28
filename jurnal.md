# Jurnal Vibecoding & Rekayasa Perangkat Lunak

**Nama:** [ Muhammad Jibril ]

**Kelas:** [ 11 ]

**Nama Proyek:** To-Do List App [ project-2 ]

**Link Vercel:** [ - ]

---

## ðŸ—ï¸ 1. Definisi Stack & Arsitektur

*Jelaskan perencanaan tingkat tinggi (high-level planning) dari aplikasimu sebelum mulai menulis kode. Seorang arsitek perangkat lunak harus tahu alat apa yang dipakai dan di mana meletakkannya.*

- **Lingkungan Pengembangan:** ReactJS dengan Vite
- **Routing:** `react-router-dom`
- **Styling:** [ CSS Modules ]
- **Manajemen State:** `useState` & `localStorage`
- **AI Code Editor / LLM Assistant:** [ ChatGPT ]

**Alasan Pemisahan Komponen:***Tuliskan alasan logismu mengapa kamu membagi komponen seperti Header, Footer, atau Card. Bagaimana struktur folder `src/components` milikmu?*

> [Pada project ini saya belum memisahkan komponen secara banyak karena aplikasi masih sederhana. Semua logic masih berada di dalam satu file App.jsx karena fitur masih sedikit, yaitu menambah, menampilkan, dan menghapus task.Struktur folder src/components nantinya akan dipakai jika project dikembangkan agar lebih rapi dan mudah dikelola.]
> 

---

## ðŸ—£ï¸ 2. Strategi Prompting

*Vibecoding membutuhkan kemampuan komunikasi yang jelas dengan AI. Tuliskan 1 atau 2 prompt andalan yang kamu gunakan untuk membangun fitur kompleks (misalnya saat menyambungkan LocalStorage dengan form contact).*

**Prompt 1 (Fokus pada Logika / State):**

> "[ Buatkan aplikasi to-do list React menggunakan useState, bisa tambah dan hapus task ]"
> 

**Prompt 2 (Fokus pada UI / Routing):**

> "[ Tambahkan UI sederhana untuk to-do list React dengan input, button tambah, dan list item yang bisa dihapus ]"
> 

**Hasil Evaluasi Prompt:***Apakah AI langsung memberikan kode yang benar? Atau kamu harus mengoreksi prompt tersebut? Jelaskan.*

> [ AI cukup membantu dan langsung memberikan struktur dasar kode. Namun beberapa bagian masih perlu disesuaikan, seperti validasi input kosong dan perbaikan state agar lebih rapi. Jadi saya tetap melakukan revisi manual setelah menerima hasil dari AI. ]
> 

---

## ðŸ› 3. Log Problem Solving

*Programmer sejati belajar dari error warna merah. Ceritakan minimal 1 masalah/bug paling menantang yang kamu temui selama satu pekan ini.*

- **Deskripsi Error / Bug:** *Contoh: Data pesan di form kontak hilang saat halaman di-refresh.*
    
    > [ Task tidak muncul karena state belum di-update dengan benar saat menambahkan data baru.
Awalnya ketika saya klik tombol tambah, data tidak muncul di list atau kadang tidak update dengan benar.]
    > 
- **Langkah Investigasi:** *Bagaimana cara kamu mencari tahu letak kesalahannya? (Apakah pakai console.log?)*
    
    > [ Saya menggunakan console.log() untuk mengecek isi state task dan list, serta melihat apakah fungsi setList berjalan atau tidak. ]
    > 
- **Kolaborasi dengan AI:** *Bagaimana kamu mengarahkan AI untuk membantu mencari solusi?*
    
    > [ Saya meminta AI untuk mengecek kenapa state React tidak berubah setelah klik button dan meminta contoh penggunaan useState yang benar untuk array. ]
    > 
- **Solusi Akhir:** *Jelaskan secara singkat logika pemecahan masalahnya (jangan sekadar copy-paste kode).*
    
    > [ Ternyata masalahnya ada pada cara update state array. Saya harus menggunakan spread operator [...list, task] agar React mendeteksi perubahan state dan melakukan re-render komponen. ]
    > 

---

## ðŸŽ¯ 4. Refleksi Pribadi

*Setelah 1 pekan mengerjakan proyek ini dengan metode Vibecoding, pelajaran berharga apa yang kamu dapatkan tentang peran manusia sebagai 'Arsitek' dibandingkan AI sebagai 'Asisten Pengetik'?*

> [ Setelah satu minggu mengerjakan proyek ini dengan metode vibecoding, saya belajar bahwa manusia tetap berperan sebagai “arsitek” yang menentukan ide dan alur aplikasi. Sedangkan AI hanya membantu mempercepat proses pembuatan kode. ]
>