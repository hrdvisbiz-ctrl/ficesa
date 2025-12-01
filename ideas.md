# Konsep Desain Website CV Ficesa Retna Nurmarisa

## Pendekatan 1: Minimalis Modern dengan Aksen Warna Berani
**Design Movement:** Swiss Style meets Contemporary Minimalism
**Probability:** 0.08

### Core Principles
- Kesederhanaan ekstrem dengan fokus pada konten
- Tipografi besar dan berani untuk hierarki visual yang jelas
- Whitespace strategis untuk menciptakan ketenangan dan fokus
- Aksesibilitas tinggi dengan kontras warna yang optimal

### Color Philosophy
Palet warna netral dengan aksen berani: **Putih murni** (`#FFFFFF`) sebagai background, **Abu-abu gelap** (`#1A1A1A`) untuk teks, dan **Oranye cerah** (`#FF6B35`) sebagai aksen untuk highlight pengalaman dan skill. Filosofi ini mencerminkan profesionalisme dengan sentuhan energi dan ketegasan.

### Layout Paradigm
Layout asimetris dengan grid 12 kolom yang fleksibel. Foto profil ditempatkan di sisi kiri dengan ukuran besar (40% viewport), sementara informasi ditulis di sisi kanan dengan spacing yang luas. Setiap section dipisahkan dengan divider horizontal tipis, menciptakan ritme visual yang jelas.

### Signature Elements
1. **Vertical accent line** (oranye, 4px) di sebelah kiri setiap section untuk menandai transisi
2. **Typography contrast** - Heading menggunakan font sans-serif bold (Poppins), body menggunakan font ringan (Lato)
3. **Minimal icons** dari Lucide React untuk menambah visual interest tanpa clutter

### Interaction Philosophy
Hover effects yang subtle - text berubah warna oranye, elemen background mendapat shadow ringan. Transisi smooth 300ms untuk semua interaksi. No animation yang berlebihan, hanya functional micro-interactions.

### Animation
- Fade-in pada page load (300ms)
- Slide-in dari kiri untuk section content (500ms staggered)
- Hover: text color change ke oranye, subtle scale (1.02x) pada card
- Scroll reveal: section muncul saat masuk viewport

### Typography System
- **Display:** Poppins Bold 48px untuk nama, Poppins SemiBold 32px untuk section title
- **Body:** Lato Regular 16px untuk deskripsi, Lato 14px untuk detail
- **Accent:** Poppins Medium 14px untuk skill tags dan label

---

## Pendekatan 2: Luxury Gradient dengan Efek Depth
**Design Movement:** Contemporary Luxury meets Glassmorphism
**Probability:** 0.07

### Core Principles
- Keanggunan melalui gradient dan blur effects
- Depth layering untuk menciptakan dimensi visual
- Premium typography dengan letter-spacing yang luas
- Sophisticated color transitions

### Color Philosophy
Gradient dari **Biru navy** (`#0F172A`) ke **Ungu gelap** (`#3D1D5C`) sebagai background, dengan aksen **Emas** (`#D4AF37`) untuk highlight. Filosofi ini menciptakan aura luxury dan profesionalisme tinggi, cocok untuk personal branding yang premium.

### Layout Paradigm
Hero section dengan foto profil di center dengan blur background. Content sections menggunakan glassmorphism cards (semi-transparent white dengan backdrop blur) yang floating di atas gradient background. Asymmetric grid dengan kolom yang berbeda-beda untuk visual interest.

### Signature Elements
1. **Glassmorphic cards** dengan border subtle dan backdrop blur
2. **Gradient text** untuk nama (dari emas ke putih)
3. **Floating particles/orbs** di background untuk menambah dimensi

### Interaction Philosophy
Smooth transitions dengan easing functions yang sophisticated. Hover effects: card lift up (transform translateY -8px), glow effect dengan shadow, text color change ke emas. Click feedback dengan scale animation.

### Animation
- Parallax effect pada scroll untuk background
- Floating animation pada background orbs (infinite, 6s duration)
- Card hover: lift + glow shadow (300ms cubic-bezier)
- Text reveal: gradient animation dari transparent ke solid (600ms)
- Staggered entrance untuk setiap card (100ms delay)

### Typography System
- **Display:** Playfair Display Bold 56px untuk nama dengan gradient
- **Heading:** Playfair Display SemiBold 28px untuk section
- **Body:** Lato Regular 16px dengan letter-spacing 0.5px
- **Accent:** Montserrat Medium 12px untuk tags dengan uppercase

---

## Pendekatan 3: Bold Brutalism dengan Kontras Ekstrem
**Design Movement:** Neo-Brutalism meets Contemporary Design
**Probability:** 0.06

### Core Principles
- Kontras ekstrem antara elemen (hitam-putih, besar-kecil)
- Typography yang dominan dan berani
- Minimal decoration, fokus pada struktur
- Raw dan authentic aesthetic

### Color Philosophy
**Hitam murni** (`#000000`) dan **Putih murni** (`#FFFFFF`) sebagai primary, dengan **Merah cerah** (`#E63946`) untuk aksen dan call-to-action. Filosofi ini menciptakan visual impact yang kuat, modern, dan memorable - tidak ada kompromi pada kontras.

### Layout Paradigm
Asymmetric layout dengan blok-blok besar yang tidak selaras. Foto profil berukuran besar (50% dari viewport) dengan border tebal hitam. Text ditempatkan dalam blok-blok dengan background warna berbeda. Menggunakan negative space secara agresif untuk breathing room.

### Signature Elements
1. **Thick black borders** (3-4px) pada foto dan card sections
2. **Bold geometric shapes** - rectangle, circle, diagonal cuts
3. **Large typography** yang mendominasi visual hierarchy

### Interaction Philosophy
Direct dan immediate feedback. Hover: invert colors (background becomes foreground), scale up dengan sharp animation. Click: flash effect dengan warna aksen. No subtle effects - semua interaction harus terasa impactful.

### Animation
- Snap transitions (100ms linear) untuk semua hover states
- Color inversion pada hover (200ms)
- Scale animation yang sharp (1.05x) dengan bounce easing
- Entrance: slide dari berbagai arah sesuai posisi elemen
- Scroll: reveal dengan fade + scale combo

### Typography System
- **Display:** Space Mono Bold 64px untuk nama
- **Heading:** Space Mono Bold 32px untuk section
- **Body:** IBM Plex Sans Regular 16px
- **Accent:** Space Mono Regular 12px untuk detail

---

## Instruksi Pemilihan Desain

Silakan pilih **satu** dari tiga pendekatan di atas. Setelah Anda memilih, saya akan:

1. Mengimplementasikan design philosophy yang dipilih secara konsisten di seluruh website
2. Menggunakan warna, tipografi, dan layout yang sesuai dengan pendekatan yang dipilih
3. Membuat visual assets (hero image, icons, patterns) yang sesuai dengan aesthetic pilihan
4. Memastikan semua interaksi dan animasi mencerminkan design ethos yang dipilih

**Pertanyaan:** Pendekatan mana yang paling resonan dengan visi Anda untuk CV Ficesa?
