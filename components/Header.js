function Header() {
  try {
    const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';

    const navigateToSection = (sectionId) => {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.location.href = `index.html#${sectionId}`;
      }
    };

    return (
      <header className="fixed top-0 left-0 right-0 z-50 bg-[var(--secondary-color)] bg-opacity-95 border-b border-[var(--primary-color)]" data-name="header" data-file="components/Header.js">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <a href="index.html" className="flex items-center space-x-2">
              <div className="icon-layers text-3xl text-[var(--primary-color)] text-glow"></div>
              <h1 className="text-2xl font-bold text-glow">Project Akhirat Jatim</h1>
            </a>
            
            <nav className="hidden md:flex space-x-8">
              <a href="index.html" className="hover:text-[var(--primary-color)] transition-colors">Beranda</a>
              <a href="news.html" className="hover:text-[var(--primary-color)] transition-colors">Berita</a>
              <a href="portfolio.html" className="hover:text-[var(--primary-color)] transition-colors">Program</a>
              <a href="about.html" className="hover:text-[var(--primary-color)] transition-colors">Tentang</a>
              <a href="contact.html" className="hover:text-[var(--primary-color)] transition-colors">Kontak</a>
            </nav>

            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden text-2xl">
              <div className={`icon-${mobileMenuOpen ? 'x' : 'menu'}`}></div>
            </button>
          </div>

          {mobileMenuOpen && (
            <nav className="md:hidden mt-4 flex flex-col space-y-3">
              <a href="index.html" className="hover:text-[var(--primary-color)] transition-colors">Beranda</a>
              <a href="news.html" className="hover:text-[var(--primary-color)] transition-colors">Berita</a>
              <a href="portfolio.html" className="hover:text-[var(--primary-color)] transition-colors">Portofolio</a>
              <a href="about.html" className="hover:text-[var(--primary-color)] transition-colors">Tentang</a>
              <a href="contact.html" className="hover:text-[var(--primary-color)] transition-colors">Kontak</a>
            </nav>
          )}
        </div>
      </header>
    );
  } catch (error) {
    console.error('Header component error:', error);
    return null;
  }
}