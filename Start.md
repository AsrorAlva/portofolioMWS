<!-- # PROJECT PROMPT — PROFESSIONAL DEVELOPER PORTFOLIO
## Muhammad Asror Alva | Minimalist Terminal Portfolio

Buatkan sebuah website portofolio profesional yang lengkap untuk saya menggunakan HTML, CSS, dan Vanilla JavaScript.

Website ini akan digunakan sebagai portofolio pekerjaan semester 1 dan personal portfolio profesional. Website akan di-host menggunakan GitHub Pages, kemudian di-embed ke Google Sites melalui URL GitHub Pages.

Gunakan arsitektur multi-file agar kode modular, mudah dikembangkan, dan mudah dipelihara.

**PENTING:**
- Jangan gunakan React, Vue, Angular, Svelte, atau framework lainnya.
- Jangan gunakan Tailwind, Bootstrap, atau CSS framework.
- Jangan gunakan library JavaScript eksternal.
- Jangan gunakan CDN eksternal.
- Jangan gunakan backend atau database.
- Jangan gunakan external fonts.
- Seluruh website harus berjalan menggunakan HTML, CSS, dan Vanilla JavaScript.
- Jangan menghilangkan komponen penilaian yang sudah ditentukan.

---

# 1. DESIGN DIRECTION — MINIMALIST TERMINAL

Gunakan tema **Modern Minimalist Terminal / Developer Portfolio**.

Konsep terminal harus menjadi identitas visual website, bukan simulasi terminal yang berlebihan.

Website harus terlihat seperti personal website seorang software developer profesional: clean, technical, elegant, dan mudah dibaca.

Hindari desain hacker movie, cyberpunk, neon berlebihan, atau tampilan yang terlalu ramai.

## 1.1 Color Palette

Gunakan warna berikut:

| Element | Color |
|---|---|
| Main Background | #0d1117 |
| Secondary Background | #0a0e14 |
| Card / Surface | #161b22 |
| Primary Text | #e6edf3 |
| Secondary Text | #8b949e |
| Terminal Green | #3fb950 |
| Terminal Blue / Cyan | #58a6ff |
| Border | rgba(255,255,255,0.12) |

Gunakan warna aksen secara selektif. Jangan membuat seluruh komponen berwarna hijau atau cyan.

## 1.2 Typography

Gunakan system monospace font:

`'JetBrains Mono', 'Fira Code', 'Cascadia Code', ui-monospace, monospace`

Gunakan fallback system font tanpa mengambil font dari sumber eksternal.

Pastikan ukuran font dan line-height nyaman dibaca.

## 1.3 Terminal Visual Identity

Gunakan elemen terminal secara subtle:

- Prompt prefix seperti `asror@portfolio:~$`.
- Section identifiers seperti `A.1`, `A.2`, `D.1`.
- Terminal window dots pada beberapa komponen.
- Cursor blinking pada hero section.
- Terminal-style labels.
- Border tipis.
- Minimalist cards.
- Subtle hover effects.

Jangan membuat seluruh website terlihat seperti command prompt. Konten tetap harus memiliki hierarki visual yang jelas.

## 1.4 Animation & Interaction

Gunakan animasi seminimal mungkin.

Ketentuan:
- Transition sederhana sekitar 150–250ms.
- Smooth scrolling.
- Hover effect berupa perubahan border, teks, atau background.
- Cursor blinking hanya pada hero section.
- Tidak menggunakan matrix rain.
- Tidak menggunakan particle effects.
- Tidak menggunakan parallax.
- Tidak menggunakan neon glow.
- Tidak menggunakan typing animation berulang.
- Tidak menggunakan animasi loading palsu.
- Hormati `prefers-reduced-motion`.

Prioritaskan usability daripada dekorasi.

## 1.5 Overall Design Reference

Gunakan nuansa visual:
- GitHub Dark UI.
- Visual Studio Code Dark Theme.
- Modern Developer Documentation.

Hasil akhir harus clean, professional, technical, minimalist, dan timeless.

---

# 2. PROJECT STRUCTURE

Gunakan struktur folder modular berikut:

```text
asror-portfolio/
│
├── index.html
│
├── assets/
│   ├── images/
│   │   ├── profile/
│   │   ├── projects/
│   │   └── activities/
│   │
│   └── documents/
│
├── css/
│   ├── style.css
│   ├── components.css
│   └── responsive.css
│
└── js/
    ├── main.js
    ├── navigation.js
    ├── work.js
    └── data.js
```

Setiap file memiliki tanggung jawab yang jelas.

**index.html**
- Struktur utama website.
- Semantic HTML.
- Seluruh section portofolio.
- Import CSS dan JavaScript.

**style.css**
- Global styles.
- Color variables.
- Typography.
- Layout.
- Section styling.

**components.css**
- Buttons.
- Cards.
- Terminal window.
- Tabs.
- Filters.
- Evidence preview.
- Lightbox.

**responsive.css**
- Tablet layout.
- Mobile layout.
- Responsive navigation.
- Responsive cards and grids.

**main.js**
- Main initialization.
- General interactions.
- Shared functionality.

**navigation.js**
- Header navigation.
- Smooth scrolling.
- Active section detection.

**work.js**
- Work tabs.
- Side Work filters.
- Dynamic rendering.

**data.js**
- Project data.
- Cross-unit project data.
- Additional responsibilities.
- Evidence data.
- Professional development data.
- Appreciation data.

Pastikan urutan import JavaScript benar. Gunakan ES Modules jika diperlukan dengan `<script type="module">` dan pastikan semuanya kompatibel dengan GitHub Pages.

---

# 3. HEADER & NAVIGATION

Buat sticky header dengan gaya terminal minimalis.

Menu utama:

1. `home`
2. `about me`
3. `work`
4. `side work`

Ketentuan:

- Logo atau identitas kecil `asror@portfolio`.
- Navigation menu sederhana.
- Active menu indicator.
- Smooth scrolling.
- Active section detection menggunakan Intersection Observer.
- Responsive navigation untuk mobile.
- Tidak ada horizontal overflow.
- Semua navigasi harus berfungsi ketika website dibuka langsung maupun melalui Google Sites iframe.

Gunakan anchor ID berikut secara konsisten:

- `#home`
- `#about-me`
- `#work`
- `#side-work`

---

# 4. SECTION A — HOME

ID: `#home`

Buat hero section yang profesional dan memiliki visual hierarchy kuat.

## Personal Information

**Full Name:**
Muhammad Asror Alva

**Position:**
Junior Fullstack Web Developer

**Terminal Prompt:**

`asror@portfolio:~$ whoami`

**Professional Introduction:**

Buat short introduction dalam bahasa Inggris profesional yang natural.

Fokus pada:
- Web application development.
- Internal systems.
- Digital platforms.
- Workflow automation.
- System integration.
- Continuous learning.

Jangan menggunakan kalimat yang terlalu generik atau berlebihan.

## Hero Components

- Nama lengkap.
- Jabatan.
- Professional introduction.
- Profile photo.
- CTA `Learn More`.
- GitHub profile link.
- Optional contact link.

CTA `Learn More` harus melakukan smooth scroll menuju `#about-me`.

## Profile Photo

Buat frame foto bergaya terminal yang sederhana.

Sediakan placeholder gambar:

`assets/images/profile/profile.jpg`

Tambahkan komentar pada HTML untuk memudahkan penggantian foto.

Jangan membuat foto profil palsu.

---

# 5. SECTION B — ABOUT ME

ID: `#about-me`

Bagian ini WAJIB mencakup seluruh komponen A.1 sampai A.7.

Setiap bagian harus memiliki identifier yang jelas.

Gunakan layout yang terstruktur, rapi, dan tidak terlalu banyak nested cards.

## A.1 — Personal Identity

**Full Name:**
Muhammad Asror Alva

**Education:**

Associate Degree in Informatics Engineering

Universitas Sebelas Maret

2022–2025

**Professional Summary:**

Buat ringkasan profesional dalam bahasa Inggris yang menjelaskan pengalaman dan fokus saya dalam membangun aplikasi web, mengembangkan sistem internal, memodernisasi workflow lama, serta mengintegrasikan kebutuhan operasional ke dalam platform digital.

## A.2 — Profile Photo

Tampilkan foto diri profesional.

Ketentuan:
- Gunakan frame bertema terminal.
- Gunakan gambar yang proporsional.
- Sediakan image URL atau local path yang mudah diganti.
- Pastikan responsive pada desktop dan mobile.
- Gunakan alt text.

Image placeholder:

`assets/images/profile/profile.jpg`

## A.3 — Current Role

**Position:**
Junior Fullstack Web Developer

**Organization:**
Millennia World School

**Main Responsibilities:**

Membangun serta memelihara aplikasi web internal, platform digital sekolah, dan integrasi alur kerja pendukung operasional harian.

Tampilkan tanggung jawab:

1. Developing internal web applications.
2. Maintaining existing digital platforms.
3. Building frontend interfaces and backend integrations.
4. Improving operational workflows through technology.
5. Supporting system migration and modernization.
6. Collaborating with teams to deliver digital solutions.

## A.4 — Hobbies & Interests

Tampilkan dua kategori minat.

**1. Fitness & Running**

Gym dan lari rutin untuk menjaga energi, disiplin, dan kejernihan fokus di luar jam coding.

**2. Technology Exploration & Music**

Eksplorasi IoT, automation, perangkat keras, serta menikmati musik live dengan genre rock, pop-punk, dan metal.

Setiap kategori memiliki:
- Description.
- Activity notes.
- Evidence / photo area.
- Placeholder URL.

## A.5 — Skills & Personal Characteristics

Tampilkan kompetensi dan karakteristik berikut.

**Core Competencies**

**1. System Development from Scratch**

Membangun sistem baru dari nol dan melakukan migrasi workflow lama seperti Google Forms dan Google Apps Script ke teknologi web modern.

**2. System Flow & UI Planning**

Menyusun flow sistem dan rough UI mockup sebelum memulai implementasi penuh.

**3. Fast & Pragmatic Execution**

Mengeksekusi pekerjaan dengan cepat, teliti, dan pragmatis, sekaligus mengevaluasi bug, keterbatasan server, dan kendala teknis.

**4. Automation & Computer Vision**

Memiliki pengalaman dalam Python automation, computer vision, dan sistem IoT.

**Technical Skills Categories**

- Frontend Development.
- Backend Development.
- Database & API.
- Automation.
- DevOps & Deployment.
- UI/UX Design.
- IoT & Computer Vision.

Jangan mengarang tingkat kemahiran atau menambahkan teknologi yang tidak relevan.

Tampilkan skill dalam bentuk tag atau kategori sederhana, bukan progress bar persentase yang tidak memiliki dasar pengukuran.

## A.6 — Semester 1 Achievements

Tampilkan lima proyek utama dalam project showcase.

Setiap proyek wajib memiliki:

- Project name.
- Project overview.
- Initial problem / needs.
- Personal role.
- Personal contribution.
- Technical implementation.
- Outcome.
- Screenshot preview.
- Launch button.
- GitHub button.

### PROJECT 01 — Central Database User

Description:

Membantu membuat frontend dari awal hingga tahap perilisan, mencakup layout UI/UX dan responsive design.

Launch:

https://db.millenniaws.sch.id/

GitHub:

https://github.com/MWS-MAD-Labs/mws-central-database-user.git

Screenshot placeholder:

`assets/images/projects/central-database-user.png`

### PROJECT 02 — MWS HUB

Description:

Menginisiasi pembuatan MWS HUB sebagai jembatan integrasi sistem.

Membangun frontend dengan dukungan rekan pada backend, serta mengintegrasikan pengambilan kode GPT yang sebelumnya menggunakan Apps Script menjadi terpusat di HUB.

Sistem memungkinkan pengaturan akses akun berdasarkan jabatan dan role.

Launch:

https://app.millenniaws.sch.id/

GitHub:

https://github.com/MWS-MAD-Labs/mws-hub.git

Screenshot placeholder:

`assets/images/projects/mws-hub.png`

### PROJECT 03 — MWS Website

Description:

Melakukan redesign website MWS mulai dari nol, menyusun alur sistem, dan mengembangkan fitur tampilan 360 derajat.

Launch:

https://beta.millenniaws.sch.id/

GitHub:

https://github.com/MWS-MAD-Labs/mws-website.git

Screenshot placeholder:

`assets/images/projects/mws-website.png`

### PROJECT 04 — MWS IDP

Description:

Membangun ulang sistem menggunakan modern web technology.

Menyatukan pengisian form yang sebelumnya menggunakan Google Forms dan dashboard analitik yang sebelumnya menggunakan Apps Script terpisah menjadi satu platform.

Turut mengembangkan identitas visual dan logo aplikasi.

Launch:

https://app.millenniaws.sch.id/idp/

GitHub:

https://github.com/MWS-MAD-Labs/mws-idp.git

Screenshot placeholder:

`assets/images/projects/mws-idp.png`

### PROJECT 05 — Sade (Rebranding Exima to Sade)

Description:

Mengimplementasikan rebranding dari Exima ke Sade, termasuk pembaruan identitas visual dan palet warna hingga tampilan saat ini.

Launch:

https://sade.millenniaws.sch.id/dashboard

GitHub:

https://github.com/MWS-MAD-Labs/Sade.git

Screenshot placeholder:

`assets/images/projects/sade.png`

Gunakan card yang konsisten.

Jangan mengklaim seluruh proyek dikerjakan secara individu. Jelaskan kontribusi personal secara spesifik.

## A.7 — Personal Development

Tampilkan dua kategori kegiatan pengembangan diri.

### 1. GDG DevFest Bogor 2026

Event:

GDG DevFest Bogor 2026

Location:

Graha Pakuan Siliwangi Unpak, Kota Bogor.

Activities:

- Developers Stage — Main Stage, 1st Floor.
- Builders Stage — Studio, 10th Floor.
- Cloud learning sessions.
- Cloud hands-on labs.

Tampilkan:
- Event description.
- Learning outcomes.
- Knowledge gained.
- Practical application.
- Activity photos.
- Supporting evidence URL.

### 2. Individual Development Plan (IDP)

Fokus pengembangan profesional:

- UI/UX Visual Design.
- DevOps & CI/CD.
- Technical Presentation.
- Technical Documentation.

Career Direction:

Pengembangan kemampuan jangka panjang untuk mendukung arah karier menuju Tech Lead, Project Manager, atau Assistant CTO.

Tampilkan:
- Development goals.
- Learning activities.
- Progress notes.
- Practical outcomes.
- Supporting evidence.

Jangan mengarang sertifikat atau pencapaian yang belum tersedia.

---

# 6. SECTION C — WORK

ID: `#work`

Bagian ini merupakan representasi lingkup pekerjaan saya sebagai karyawan.

WAJIB memiliki lima tab interaktif:

- D.1 Role & Responsibilities.
- D.2 Cross-Unit Projects.
- D.3 Others.
- D.4 Professional Development.
- D.5 Appreciation.

Gunakan tab bergaya terminal yang minimalis.

Hanya tampilkan konten tab yang sedang aktif.

Tab harus dapat digunakan menggunakan mouse, keyboard, dan layar sentuh.

## D.1 — Role & Responsibilities

Organization:

Millennia World School

Position:

Junior Fullstack Web Developer

Tampilkan:

1. Organization / department.
2. Main responsibilities.
3. Work implementation.
4. Achievements.
5. Supporting evidence.

Gunakan informasi dari A.3 sebagai dasar.

Sediakan area dokumentasi untuk screenshot, laporan, dan hasil pekerjaan.

## D.2 — Cross-Unit Projects

Bagian ini berisi proyek lintas unit selama semester 1.

Setiap proyek memiliki:

- Project name.
- Participating units.
- Project background.
- My role.
- Personal contribution.
- Implementation.
- Outcome.
- Supporting evidence.

Gunakan JavaScript data structure yang mudah diperbarui.

Jangan mengasumsikan seluruh proyek A.6 merupakan proyek lintas unit. Masukkan hanya proyek yang memang melibatkan lintas unit.

Jika belum ada data, tampilkan placeholder yang jelas dan profesional.

## D.3 — Additional Responsibilities / Others

Bagian ini berisi amanah tambahan atau tanggung jawab di luar pekerjaan utama.

Setiap item memiliki:

- Activity / responsibility name.
- Role / PIC position.
- Description.
- Contribution.
- Outcome.
- Documentation / evidence.

Jangan mengarang kegiatan atau amanah yang belum pernah dilakukan.

Sediakan placeholder yang mudah diedit.

## D.4 — Professional Development

Tampilkan daftar pelatihan, workshop, dan seminar.

WAJIB mencakup:

**1. GDG DevFest Bogor 2026**

Tampilkan informasi kegiatan, materi yang dipelajari, hasil pembelajaran, dan penerapan dalam pekerjaan.

**2. Google Workspace for Education Training**

Sediakan informasi:

- Training name.
- Date.
- Organizer.
- Learning outcomes.
- Practical application.
- Certificate URL.
- Assignment letter URL.

Gunakan placeholder apabila informasi atau sertifikat belum tersedia.

## D.5 — Appreciation

Bagian ini berisi bentuk penghargaan dan apresiasi atas kontribusi pekerjaan.

Sediakan struktur:

- Award name.
- Appreciation type.
- Date.
- Issuer.
- Description.
- Certificate / appreciation letter.
- Supporting evidence.

Jenis apresiasi dapat berupa:
- Certificate.
- Appreciation letter.
- Shoutout.
- Other recognition.

Jika belum ada data, tampilkan empty state profesional dengan keterangan bahwa belum ada dokumentasi yang ditambahkan.

---

# 7. SECTION D — SIDE WORK

ID: `#side-work`

Bagian ini secara khusus menampilkan:

- D.2 Cross-Unit Projects.
- D.3 Additional Responsibilities / Others.

Sediakan tiga filter:

1. All.
2. D.2 Cross-Unit.
3. D.3 Others.

Filter harus benar-benar berfungsi menggunakan JavaScript tanpa reload halaman.

## Data Synchronization

D.2 dan D.3 WAJIB menggunakan satu sumber data JavaScript.

Gunakan struktur seperti:

```javascript
const workData = {
  crossUnit: [
    // Cross-unit project data
  ],
  others: [
    // Additional responsibility data
  ]
};
```

Ketentuan:

- Work membaca D.2 dan D.3 dari `workData`.
- Side Work membaca data yang sama.
- Jangan membuat data proyek yang sama secara terpisah.
- Perubahan data harus otomatis tercermin pada kedua section.
- Setiap item memiliki ID unik.
- Pisahkan data dan rendering logic.

Jika data belum tersedia, tampilkan empty state yang rapi.

---

# 8. EVIDENCE & DOCUMENTATION SYSTEM

Bukti pendukung merupakan bagian penting dari portofolio.

Buat komponen evidence yang konsisten untuk seluruh section.

Jenis evidence:

- Screenshot.
- Project Documentation.
- Certificate.
- Assignment Letter.
- Deployment URL.
- GitHub Repository.
- Activity Photos.
- Supporting Documents.

Setiap evidence memiliki URL yang mudah diganti.

Tambahkan komentar kode:

`// REPLACE WITH YOUR ACTUAL EVIDENCE URL`

Ketentuan:

- Screenshot memiliki preview.
- Screenshot bisa diperbesar melalui lightbox.
- Dokumen dan sertifikat memiliki tombol View.
- Link eksternal dibuka menggunakan tab baru dengan `rel="noopener noreferrer"`.
- Jangan membuat link palsu.
- Jika URL belum tersedia, tampilkan status `Evidence Pending`.
- Jangan menampilkan tombol aktif tanpa tujuan.
- Jangan menggunakan gambar acak sebagai pengganti bukti.

---

# 9. JAVASCRIPT FUNCTIONALITY

Seluruh fitur harus benar-benar berjalan menggunakan Vanilla JavaScript.

## 9.1 Navigation

- Smooth scrolling.
- Active navigation highlight.
- Scroll position detection.
- Responsive mobile navigation.

## 9.2 Work Tabs

- D.1 sampai D.5.
- Hanya tab aktif yang menampilkan kontennya.
- Keyboard accessible.
- Indikator tab aktif jelas.

## 9.3 Side Work Filters

- All.
- D.2 Cross-Unit.
- D.3 Others.
- Filtering tanpa reload halaman.

## 9.4 Evidence Lightbox

- Preview screenshot.
- Click to enlarge.
- Close button.
- Escape key support.
- Responsive image sizing.

## 9.5 Dynamic Rendering

- Gunakan `workData` sebagai single source of truth.
- Render D.2 dan D.3 secara otomatis di Work dan Side Work.
- Pisahkan data dan rendering logic.

## 9.6 Accessibility

- Semantic HTML.
- Keyboard navigation.
- Focus states.
- Accessible button labels.
- Alt text.
- `prefers-reduced-motion`.

---

# 10. GITHUB PAGES DEPLOYMENT COMPATIBILITY

Website akan di-deploy menggunakan GitHub Pages.

Pastikan:

- Entry point bernama `index.html`.
- Tidak membutuhkan build process.
- Tidak membutuhkan backend.
- Tidak membutuhkan environment variables.
- Tidak menggunakan filesystem API.
- Seluruh asset dapat diakses secara publik.
- Gunakan relative paths untuk seluruh file lokal.
- Jangan mengasumsikan website di-host pada root domain.
- Repository bisa menggunakan subpath seperti `/asror-portfolio/`.
- Tidak ada asset path yang rusak akibat repository subpath.
- JavaScript modules berjalan melalui HTTP/HTTPS.
- Semua internal navigation tetap berjalan.

Target deployment:

`https://USERNAME.github.io/REPOSITORY-NAME/`

Jangan menggunakan URL repository biasa sebagai URL deployment.

---

# 11. GOOGLE SITES EMBED COMPATIBILITY

Website akan di-embed melalui:

Google Sites → Insert → Embed → By URL.

Karena itu, pastikan:

- Layout mengikuti lebar iframe.
- Tidak ada horizontal overflow.
- Gunakan responsive container.
- Semua elemen tetap terbaca pada lebar iframe terbatas.
- Navigasi tetap berjalan.
- Tabs dan filters tetap berfungsi.
- Lightbox tetap berfungsi.
- Tidak menggunakan `window.top`.
- Tidak mencoba mengakses parent document.
- Tidak mengandalkan akses ke browser storage yang tidak diperlukan.
- Tidak menggunakan fixed positioning secara berlebihan.
- Tidak memaksakan ukuran minimum yang terlalu besar.
- Tidak menggunakan fitur yang membutuhkan backend.

Pastikan website tetap nyaman digunakan pada:
- Desktop.
- Tablet.
- Mobile.

---

# 12. CONTENT & WRITING GUIDELINES

Gunakan bahasa Inggris profesional yang natural dan konsisten di seluruh website.

Ketentuan:

- Jangan menggunakan bahasa yang terlalu kaku.
- Hindari deskripsi generik dan berulang.
- Fokus pada kontribusi personal.
- Jelaskan hasil pekerjaan secara konkret.
- Jangan mengklaim pekerjaan tim sebagai hasil individu.
- Jangan mengarang prestasi, sertifikat, tanggung jawab, atau hasil pekerjaan.
- Gunakan placeholder untuk informasi yang belum tersedia.
- Pastikan semua komponen checklist mudah ditemukan.

---

# 13. CODE QUALITY

Pastikan kode:

- Modular dan maintainable.
- Menggunakan semantic HTML.
- Memiliki CSS variables.
- Tidak memiliki duplicate data yang tidak diperlukan.
- Tidak memiliki JavaScript errors.
- Tidak memiliki broken internal navigation.
- Tidak memiliki broken asset references.
- Tidak memiliki placeholder link yang mengarah ke `#` tanpa fungsi.
- Tidak memiliki external dependencies.
- Tidak memiliki fitur dekoratif yang tidak berfungsi.

Tambahkan komentar pada bagian yang perlu saya edit:

- Profile image.
- Project screenshots.
- Project data.
- Cross-unit project data.
- Additional responsibilities.
- Evidence URLs.
- Certificate URLs.
- Documentation URLs.

---

# 14. FINAL DELIVERABLE

Berikan hasil akhir berupa seluruh project files yang diperlukan.

WAJIB mencakup:

1. `index.html`
2. `css/style.css`
3. `css/components.css`
4. `css/responsive.css`
5. `js/main.js`
6. `js/navigation.js`
7. `js/work.js`
8. `js/data.js`

Jika ada file tambahan yang benar-benar dibutuhkan, jelaskan alasannya.

Jangan hanya memberikan contoh sebagian kode.

Jangan memotong implementasi dengan pseudocode.

Seluruh file harus memiliki kode lengkap dan saling terhubung dengan benar.

Jika tersedia kemampuan membuat file, buatkan struktur folder dan seluruh file tersebut agar siap diunduh atau di-commit ke GitHub.

Jika hanya dapat memberikan kode melalui chat, pisahkan kode berdasarkan nama file dan sertakan struktur foldernya.

Sertakan petunjuk singkat untuk menjalankan website secara lokal dan deployment menggunakan GitHub Pages.

---

# FINAL DESIGN GOAL

Hasil akhir harus menjadi personal developer portfolio yang:

- Memiliki identitas visual terminal yang minimalis.
- Terlihat profesional dan matang.
- Tidak dipenuhi animasi.
- Mudah dibaca dan dinavigasi.
- Memenuhi seluruh checklist A.1–A.7 dan D.1–D.5.
- Memiliki area evidence yang jelas.
- Responsive pada berbagai ukuran layar.
- Mudah dikembangkan.
- Siap di-deploy menggunakan GitHub Pages.
- Siap di-embed ke Google Sites.

**Prioritas utama: Completeness, Readability, Evidence, Professionalism, Maintainability, dan Deployment Compatibility.**

Jangan mengorbankan usability demi estetika. -->
