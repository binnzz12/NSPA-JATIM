function NewsDetail() {
  const [newsItem, setNewsItem] = React.useState(null);

  React.useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const id = parseInt(params.get('id'));
    const allNews = NewsStorage.getNews();
    const found = allNews.find(n => n.id === id);
    setNewsItem(found);
  }, []);

  if (!newsItem) {
    return (
      <div className="min-h-screen">
        <Header />
        <div className="pt-24 pb-16 px-4 text-center">
          <p className="text-gray-400">Memuat berita...</p>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-24 pb-16 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="mb-6">
            <a href="news.html" className="text-[var(--primary-color)] hover:underline flex items-center gap-2">
              <div className="icon-arrow-left text-sm"></div>
              Kembali ke Berita
            </a>
          </div>

          <article className="bg-[var(--secondary-color)] rounded-lg p-8 border border-[var(--primary-color)] border-opacity-30">
            <span className="text-sm text-[var(--primary-color)] font-semibold">{newsItem.category}</span>
            <h1 className="text-3xl md:text-4xl font-bold mt-2 mb-4">{newsItem.title}</h1>
            
            <div className="flex items-center gap-4 text-sm text-gray-400 mb-6">
              <span>Oleh {newsItem.author}</span>
              <span>•</span>
              <span>{newsItem.date}</span>
            </div>

            <img src={newsItem.image} alt={newsItem.title} className="w-full h-96 object-cover rounded-lg mb-6" />

            <div className="prose prose-invert max-w-none">
              <p className="text-lg text-gray-300 leading-relaxed mb-4">{newsItem.excerpt}</p>
              <p className="text-gray-300 leading-relaxed whitespace-pre-line">{newsItem.content}</p>
            </div>
          </article>
        </div>
      </main>
      <Footer />
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<NewsDetail />);