import { Mail, MapPin, Phone, Award, Briefcase, BookOpen, Download } from "lucide-react";
import { useDownloadPDF } from "@/hooks/useDownloadPDF";

/**
 * Bold Brutalism CV Design
 * 
 * Design Philosophy:
 * - Extreme contrast between black and white elements
 * - Bold, dominant typography using Space Mono
 * - Asymmetric layout with large blocks
 * - Red accent (#E63946) for highlights
 * - Sharp, direct interactions with color inversion
 * - No rounded corners, pure geometric shapes
 */

export default function Home() {
  const { downloadCV } = useDownloadPDF();
  return (
    <div className="min-h-screen bg-white text-black font-sans">
      {/* Navigation Bar */}
      <nav className="border-b-4 border-black bg-white sticky top-0 z-50">
        <div className="container py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold font-mono">FICESA</h1>
          <div className="flex gap-6">
            <a href="#about" className="font-mono font-bold text-sm hover:text-red-600 transition-colors">TENTANG</a>
            <a href="#experience" className="font-mono font-bold text-sm hover:text-red-600 transition-colors">PENGALAMAN</a>
            <a href="#education" className="font-mono font-bold text-sm hover:text-red-600 transition-colors">PENDIDIKAN</a>
            <a href="#skills" className="font-mono font-bold text-sm hover:text-red-600 transition-colors">KEAHLIAN</a>
          </div>
        </div>
      </nav>

      {/* Hero Section - Asymmetric Layout */}
      <section className="bg-white">
        <div className="container py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-start">
            {/* Left: Large Photo with Border */}
            <div className="order-2 lg:order-1">
              <div className="border-4 border-black overflow-hidden bg-black">
                <img 
                  src="/ficesa-portrait.jpg" 
                  alt="Ficesa Retna Nurmarisa" 
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>

            {/* Right: Name and Profile */}
            <div className="order-1 lg:order-2 flex flex-col justify-start">
              <div className="mb-8">
                <h1 className="text-5xl lg:text-7xl font-bold font-mono leading-tight mb-4">
                  FICESA<br />RETNA<br />NURMARISA
                </h1>
                <div className="h-1 w-32 bg-red-600 mb-6"></div>
                <p className="text-lg lg:text-xl leading-relaxed text-gray-800 max-w-lg">
                  Profesional berdedikasi dengan pengalaman di bidang manajemen rumah tangga dan layanan pelanggan. 
                  Disiplin, dapat diandalkan, dan berkomitmen untuk keunggulan dalam setiap tugas.
                </p>
              </div>

              {/* Contact Info */}
              <div className="space-y-3 border-t-4 border-black pt-6 pb-6">
                <div className="flex items-center gap-3 font-mono text-sm">
                  <MapPin size={20} className="text-red-600" />
                  <span>Nganjuk, Jawa Timur, Indonesia</span>
                </div>
                <div className="flex items-center gap-3 font-mono text-sm">
                  <Mail size={20} className="text-red-600" />
                  <span>firisa362@gmail.com</span>
                </div>
                <div className="flex items-center gap-3 font-mono text-sm">
                  <Phone size={20} className="text-red-600" />
                  <span>+62 813 9855 8223</span>
                </div>
              </div>

              {/* Download CV Button */}
              <button 
                onClick={downloadCV}
                className="mt-6 border-4 border-red-600 bg-red-600 text-white px-6 py-3 font-mono font-bold text-sm flex items-center gap-2 hover-invert transition-all duration-100"
              >
                <Download size={18} />
                UNDUH CV (PDF)
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Profile Section */}
      <section id="about" className="bg-black text-white py-16 lg:py-24 border-t-4 border-red-600">
        <div className="container">
          <h2 className="text-4xl lg:text-5xl font-bold font-mono mb-8">PROFIL</h2>
          <div className="max-w-2xl">
            <p className="text-lg leading-relaxed mb-6">
              Saya adalah pribadi yang ramah, disiplin, dan bertanggung jawab dengan pengalaman bekerja sebagai asisten rumah tangga (ART). 
              Saya terbiasa menjaga kebersihan, melayani dengan sopan, dan bekerja dengan efisien. 
              Saya antusias untuk belajar keterampilan baru dan berkembang secara profesional.
            </p>
            <p className="text-base text-gray-300">
              Dengan etos kerja yang kuat dan komitmen terhadap kualitas, saya membawa dedikasi dan keandalan ke setiap peran yang saya ambil.
            </p>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="bg-white py-16 lg:py-24 border-t-4 border-black">
        <div className="container">
          <h2 className="text-4xl lg:text-5xl font-bold font-mono mb-12">PENGALAMAN KERJA</h2>
          
          <div className="space-y-8">
            {/* Job 1 */}
            <div className="border-l-8 border-red-600 pl-6 lg:pl-8">
              <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-2">
                <h3 className="text-2xl font-bold font-mono">ASISTEN RUMAH TANGGA (ART)</h3>
                <span className="text-sm font-mono font-bold text-gray-600 mt-2 lg:mt-0">APR 2025 - NOV 2025</span>
              </div>
              <p className="text-lg font-mono font-bold text-red-600 mb-4">Surabaya</p>
              <ul className="space-y-2 text-gray-800">
                <li className="flex gap-3">
                  <span className="text-red-600 font-bold">•</span>
                  <span>Menjaga kebersihan dan organisasi rumah tangga</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-red-600 font-bold">•</span>
                  <span>Menyiapkan kebutuhan keluarga dan persyaratan harian</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-red-600 font-bold">•</span>
                  <span>Melaksanakan tugas harian sesuai instruksi</span>
                </li>
              </ul>
            </div>

            {/* Job 2 */}
            <div className="border-l-8 border-red-600 pl-6 lg:pl-8">
              <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-2">
                <h3 className="text-2xl font-bold font-mono">ASISTEN RUMAH TANGGA (ART)</h3>
                <span className="text-sm font-mono font-bold text-gray-600 mt-2 lg:mt-0">JUL 2024 - MAR 2025</span>
              </div>
              <p className="text-lg font-mono font-bold text-red-600 mb-4">Jombang</p>
              <ul className="space-y-2 text-gray-800">
                <li className="flex gap-3">
                  <span className="text-red-600 font-bold">•</span>
                  <span>Membersihkan dan mengorganisir ruang rumah tangga</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-red-600 font-bold">•</span>
                  <span>Mengelola kebutuhan rumah tangga harian</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-red-600 font-bold">•</span>
                  <span>Membantu tugas dan tanggung jawab domestik</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="bg-black text-white py-16 lg:py-24 border-t-4 border-red-600">
        <div className="container">
          <h2 className="text-4xl lg:text-5xl font-bold font-mono mb-12">PENDIDIKAN</h2>
          
          <div className="space-y-8">
            {/* Education 1 */}
            <div className="border-l-8 border-red-600 pl-6 lg:pl-8">
              <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-2">
                <h3 className="text-2xl font-bold font-mono">PESANTREN (BOARDING SCHOOL)</h3>
                <span className="text-sm font-mono font-bold text-gray-400 mt-2 lg:mt-0">2022 - 2024</span>
              </div>
              <p className="text-lg font-mono font-bold text-red-400 mb-2">Ponpes Wali Barokah, Kediri</p>
              <p className="text-gray-300">Tafsir Al-Qur'an & Hadist</p>
            </div>

            {/* Education 2 */}
            <div className="border-l-8 border-red-600 pl-6 lg:pl-8">
              <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-2">
                <h3 className="text-2xl font-bold font-mono">SEKOLAH MENENGAH PERTAMA</h3>
                <span className="text-sm font-mono font-bold text-gray-400 mt-2 lg:mt-0">2018 - 2021</span>
              </div>
              <p className="text-lg font-mono font-bold text-red-400 mb-2">SMP 2 Pace, Nganjuk</p>
              <p className="text-gray-300">Sekolah Menengah Pertama</p>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="bg-white py-16 lg:py-24 border-t-4 border-black">
        <div className="container">
          <h2 className="text-4xl lg:text-5xl font-bold font-mono mb-12">KEAHLIAN</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: "Layanan Pelanggan", icon: <Mail size={32} /> },
              { title: "Manajemen Waktu", icon: <Briefcase size={32} /> },
              { title: "Disiplin", icon: <Award size={32} /> },
              { title: "Perhatian Detail", icon: <BookOpen size={32} /> },
              { title: "Tanggung Jawab", icon: <Award size={32} /> },
              { title: "Komunikasi", icon: <Mail size={32} /> },
            ].map((skill, index) => (
              <div 
                key={index}
                className="border-4 border-black p-6 hover-invert transition-all duration-100"
              >
                <div className="text-red-600 mb-4">{skill.icon}</div>
                <h3 className="text-xl font-bold font-mono">{skill.title}</h3>
              </div>
              ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-black text-white py-16 lg:py-24 border-t-4 border-red-600">
        <div className="container text-center">
          <h2 className="text-4xl lg:text-5xl font-bold font-mono mb-8">SIAP BEKERJA</h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto">
            Saya antusias tentang peluang baru dan berkomitmen untuk memberikan hasil yang luar biasa. 
            Mari terhubung dan diskusikan bagaimana saya dapat berkontribusi pada tim Anda.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="https://wa.me/6281398558223">
              <button className="btn-accent text-lg font-mono">
                HUBUNGI SAYA
              </button></a>
              <button 
                onClick={downloadCV}
                className="border-4 border-white bg-transparent text-white px-8 py-3 font-mono font-bold text-lg flex items-center justify-center gap-2 hover:bg-white hover:text-black transition-all duration-100"
              >
                <Download size={20} />
                UNDUH CV
              </button>
            </div>
          </div>
        </section>

      {/* Footer */}
        <footer className="bg-white border-t-4 border-black py-8">
          <div className="container text-center">
            <p className="font-mono text-sm text-gray-600">
              © 2025 Ficesa Retna Nurmarisa. Semua hak dilindungi.
            </p>
          </div>
        </footer>
      </div>
      );
}
