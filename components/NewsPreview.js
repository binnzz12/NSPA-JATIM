function NewsPreview() {
  try {
    const newsItems = [
      { id: 1, title: 'Teknologi AI Terbaru 2025', category: 'Teknologi', date: '22 Nov 2025', icon: 'cpu' },
      { id: 2, title: 'Pendidikan Digital Era Modern', category: 'Pendidikan', date: '21 Nov 2025', icon: 'book-open' },
      { id: 3, title: 'Inovasi Sosial Berkelanjutan', category: 'Sosial', date: '20 Nov 2025', icon: 'users' }
    ];

    return (
      <section className="py-16 px-4 bg-[var(--secondary-color)] bg-opacity-30" data-name="news-preview" data-file="components/NewsPreview.js">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Berita Terbaru</h2>
            <p className="text-gray-400">Informasi dan artikel pilihan untuk Anda</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {newsItems.map(item => (
              <div key={item.id} className="bg-[var(--secondary-color)] rounded-lg p-6 border border-[var(--primary-color)] border-opacity-30 card-hover cursor-pointer">
                <div className="w-12 h-12 rounded-lg flex items-center justify-center mb-4 bg-[var(--primary-color)] bg-opacity-20">
                  <div className={`icon-${item.icon} text-xl text-[var(--primary-color)]`}></div>
                </div>
                <span className="text-sm text-[var(--primary-color)] font-semibold">{item.category}</span>
                <h3 className="text-xl font-bold mt-2 mb-3">{item.title}</h3>
                <p className="text-gray-400 text-sm">{item.date}</p>
              </div>
            ))}
          </div>

          <div className="text-center">
            <a href="news.html" className="btn-primary inline-block">Lihat Semua Berita</a>
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error('NewsPreview component error:', error);
    return null;
  }
}