class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center">
          <button onClick={() => window.location.reload()} className="btn-primary">Muat Ulang</button>
        </div>
      );
    }
    return this.props.children;
  }
}

function NewsApp() {
  try {
    const [selectedCategory, setSelectedCategory] = React.useState('Semua');
    const [newsArticles, setNewsArticles] = React.useState([]);
    const categories = ['Semua', 'Teknologi', 'Pendidikan', 'Sosial', 'Opini'];

    React.useEffect(() => {
      const allNews = NewsStorage.getNews();
      setNewsArticles(allNews);
    }, []);

    const filteredNews = selectedCategory === 'Semua' 
      ? newsArticles 
      : newsArticles.filter(news => news.category === selectedCategory);

    return (
      <div className="min-h-screen" data-name="news-app" data-file="news-app.js">
        <Header />
        
        <main className="pt-24 pb-16 px-4">
          <div className="container mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-center">Berita & Artikel</h1>
            <p className="text-gray-400 text-center mb-12 max-w-2xl mx-auto">
              Informasi terkini dan artikel berkualitas untuk memperluas wawasan Anda
            </p>

            <div className="flex flex-wrap gap-3 justify-center mb-12">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-6 py-2 rounded-lg font-semibold transition-all ${
                    selectedCategory === cat
                      ? 'bg-[var(--primary-color)] text-white'
                      : 'bg-[var(--secondary-color)] text-gray-300 hover:bg-opacity-80'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredNews.map(news => (
                <article key={news.id} className="bg-[var(--secondary-color)] rounded-lg p-6 border border-[var(--primary-color)] border-opacity-30 card-hover cursor-pointer">
                  <div className="w-12 h-12 rounded-lg flex items-center justify-center mb-4 bg-[var(--primary-color)] bg-opacity-20">
                    <div className={`icon-${news.icon} text-xl text-[var(--primary-color)]`}></div>
                  </div>
                  <span className="text-sm text-[var(--primary-color)] font-semibold">{news.category}</span>
                  <h2 className="text-xl font-bold mt-2 mb-3">{news.title}</h2>
                  <p className="text-gray-400 text-sm mb-4">{news.excerpt}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-500">{news.date}</span>
                    <a href={`news-detail.html?id=${news.id}`} className="text-sm text-[var(--primary-color)] hover:underline">Baca Selengkapnya</a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </main>
        
        <Footer />
      </div>
    );
  } catch (error) {
    console.error('NewsApp component error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <ErrorBoundary>
    <NewsApp />
  </ErrorBoundary>
);