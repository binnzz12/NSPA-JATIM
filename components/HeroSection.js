function HeroSection() {
  try {
    return (
      <section className="pt-24 pb-16 px-4" data-name="hero" data-file="components/HeroSection.js">
        <div className="container mx-auto">
          <div className="text-center max-w-4xl mx-auto">
            <div className="mb-8">
              <div className="inline-block p-6 rounded-full bg-[var(--secondary-color)] glow-blue">
                <div className="icon-zap text-6xl text-[var(--primary-color)]"></div>
              </div>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold mb-6 text-glow">Project Akhirat Jatim</h1>
            
            <p className="text-xl md:text-2xl text-gray-300 mb-8">
              Portal Berita & Portofolio Profesional
            </p>
            
            <p className="text-lg text-gray-400 mb-12 max-w-2xl mx-auto">
              Platform modern yang menggabungkan informasi terkini dengan showcase project berkualitas. 
              Dibangun dengan profesionalisme, kejujuran, dan visi jangka panjang.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="news.html" className="btn-primary inline-block glow-blue">
                Baca Berita Terbaru
              </a>
              <a href="portfolio.html" className="px-6 py-3 border-2 border-[var(--primary-color)] text-[var(--primary-color)] rounded-lg font-semibold hover:bg-[var(--primary-color)] hover:text-white transition-all duration-300">
                Lihat Portofolio
              </a>
            </div>
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error('HeroSection component error:', error);
    return null;
  }
}