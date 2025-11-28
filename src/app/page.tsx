import "./css/home.css";
import Header from "./components/header/header";
import Footer from "./components/footer/footer";

export default function Page() {
  return (
    <div className="page-root">
      <Header />

      <main className="max-w-6xl mx-auto px-6 pt-28 pb-20">
        <section id="hero" className="hero bg-white rounded-2xl p-8 mb-8">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="flex-1">
              <p className="text-gray-600">Assalomu alaykum!</p>
              <h1 className="text-3xl md:text-5xl font-bold mb-4">Shodiyorbek Soliyev</h1>
              <p className="text-gray-700 mb-6">
                Men frontendga ixtisoslashgan talaba va dasturchiman. HTML, CSS, JavaScript, TypeScript, React va Next.js yordamida zamonaviy, responsiv veb-interfeyslar yarataman. Hozir kichik va o'rta loyihalarda amaliy tajriba orttiryapman va yangi texnologiyalarni o'rganishga intilaman.
              </p>
              <div className="flex gap-4">
                <a href="#projects" className="bg-blue-600 text-white px-4 py-2 rounded-lg">Loyihalarim</a>
                <a href="#contact" className="border border-blue-600 text-blue-600 px-4 py-2 rounded-lg">Bog'lanish</a>
              </div>
            </div>
            <div className="w-48 h-48 bg-gray-100 rounded-full flex items-center justify-center">
              <span className="text-gray-400">Profil rasmi</span>
            </div>
          </div>
        </section>

        <section id="about" className="bg-white rounded-2xl p-8 mb-8">
          <h2 className="text-2xl font-semibold mb-4">Men haqimda</h2>
          <p className="text-gray-700">
            Salom! Men Shodiyorbek — loyihalar yaratishni va muammolarni yechishni yoqtiradigan frontend dasturchiman. Foydalanuvchi tajribasiga e'tibor qaratib, samarali va chiroyli interfeyslar yaratishga intilaman. Hozirda TypeScript va Next.js bilan chuqurroq ishlashni o'rganmoqdaman.
          </p>
        </section>

        <section id="projects" className="bg-white rounded-2xl p-8 mb-8">
          <h2 className="text-2xl font-semibold mb-4">Loyihalar</h2>
          <div className="projects-grid">
            Hali loyihalarim yo'q
          </div>
        </section>

        <section id="skills" className="bg-white rounded-2xl p-8 mb-8">
          <h2 className="text-2xl font-semibold mb-4">Ko'nikmalar</h2>
          <ul className="skills-list">
            <li>HTML / CSS</li>
            <li>JavaScript / TypeScript</li>
            <li>React / Next.js</li>
            <li>Responsive dizayn</li>
            <li>Git / GitHub</li>
          </ul>
        </section>

        <section id="contact" className="bg-white rounded-2xl p-8 mb-8">
          <h2 className="text-2xl font-semibold mb-4">Aloqa</h2>
          <p className="text-gray-700 mb-4">Hamkorlik yoki savollar uchun quyidagi manzillarga yozishingiz mumkin:</p>
          <a href="mailto:shodiyorbek172014@gmail.com" className="text-blue-600">shodiyorbek172014@gmail.com</a>
          <div className="mt-3">
            <a href="https://t.me/Soliyev_coder" target="_blank" rel="noreferrer" className="text-blue-600">Telegram: @Soliyev_coder</a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}