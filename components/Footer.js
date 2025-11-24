function Footer() {
  try {
    return (
      <footer className="bg-[var(--secondary-color)] border-t border-[var(--primary-color)] py-12 px-4" data-name="footer" data-file="components/Footer.js">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-xl font-bold mb-4 text-[var(--primary-color)]">Project Akhirat</h3>
              <p className="text-gray-400 text-sm">Platform berita dan portofolio profesional dengan visi jangka panjang.</p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Navigasi</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="index.html" className="text-gray-400 hover:text-[var(--primary-color)] transition-colors">Beranda</a></li>
                <li><a href="news.html" className="text-gray-400 hover:text-[var(--primary-color)] transition-colors">Berita</a></li>
                <li><a href="portfolio.html" className="text-gray-400 hover:text-[var(--primary-color)] transition-colors">Portofolio</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Informasi</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="about.html" className="text-gray-400 hover:text-[var(--primary-color)] transition-colors">Tentang Kami</a></li>
                <li><a href="contact.html" className="text-gray-400 hover:text-[var(--primary-color)] transition-colors">Kontak</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Sosial Media</h4>
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-[var(--primary-color)] bg-opacity-20 cursor-pointer hover:bg-opacity-40 transition-all">
                  <div className="icon-twitter text-lg text-[var(--primary-color)]"></div>
                </div>
                <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-[var(--primary-color)] bg-opacity-20 cursor-pointer hover:bg-opacity-40 transition-all">
                  <div className="icon-linkedin text-lg text-[var(--primary-color)]"></div>
                </div>
                <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-[var(--primary-color)] bg-opacity-20 cursor-pointer hover:bg-opacity-40 transition-all">
                  <div className="icon-github text-lg text-[var(--primary-color)]"></div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-700 pt-8 text-center text-sm text-gray-400">
            <p>© 2025 Project Akhirat. All rights reserved.</p>
          </div>
        </div>
      </footer>
    );
  } catch (error) {
    console.error('Footer component error:', error);
    return null;
  }
}