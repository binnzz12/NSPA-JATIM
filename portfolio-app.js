class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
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

function PortfolioApp() {
  try {
    const [selectedFilter, setSelectedFilter] = React.useState('Semua');
    const filters = ['Semua', 'Web Development', 'UI/UX Design', 'API', 'Mobile'];
    
    const projects = [
      { id: 1, title: 'Dashboard Analytics', category: 'Web Development', tech: 'React, TailwindCSS, Chart.js', icon: 'layout-dashboard', description: 'Dashboard analitik modern dengan visualisasi data real-time' },
      { id: 2, title: 'E-Commerce Platform', category: 'Web Development', tech: 'React, Node.js, MongoDB', icon: 'shopping-cart', description: 'Platform e-commerce lengkap dengan payment gateway' },
      { id: 3, title: 'Mobile Banking App', category: 'Mobile', tech: 'React Native, Firebase', icon: 'smartphone', description: 'Aplikasi mobile banking dengan fitur keamanan tinggi' },
      { id: 4, title: 'Design System Library', category: 'UI/UX Design', tech: 'Figma, Storybook', icon: 'palette', description: 'Library komponen design system untuk konsistensi brand' },
      { id: 5, title: 'REST API Service', category: 'API', tech: 'Node.js, Express, PostgreSQL', icon: 'server', description: 'RESTful API dengan dokumentasi lengkap dan autentikasi' },
      { id: 6, title: 'Portfolio Website', category: 'Web Development', tech: 'React, Tailwind', icon: 'briefcase', description: 'Website portofolio profesional dengan animasi modern' }
    ];

    const filteredProjects = selectedFilter === 'Semua' 
      ? projects 
      : projects.filter(p => p.category === selectedFilter);

    return (
      <div className="min-h-screen" data-name="portfolio-app" data-file="portfolio-app.js">
        <Header />
        
        <main className="pt-24 pb-16 px-4">
          <div className="container mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-center">Portofolio</h1>
            <p className="text-gray-400 text-center mb-12 max-w-2xl mx-auto">
              Koleksi project dan karya yang telah diselesaikan dengan kualitas profesional
            </p>

            <div className="flex flex-wrap gap-3 justify-center mb-12">
              {filters.map(filter => (
                <button
                  key={filter}
                  onClick={() => setSelectedFilter(filter)}
                  className={`px-6 py-2 rounded-lg font-semibold transition-all ${
                    selectedFilter === filter
                      ? 'bg-[var(--primary-color)] text-white'
                      : 'bg-[var(--secondary-color)] text-gray-300 hover:bg-opacity-80'
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProjects.map(project => (
                <div key={project.id} className="bg-[var(--secondary-color)] rounded-lg p-6 border border-[var(--primary-color)] border-opacity-30 card-hover cursor-pointer glow-blue">
                  <div className="w-16 h-16 rounded-lg flex items-center justify-center mb-4 bg-white">
                    <div className={`icon-${project.icon} text-2xl text-[var(--primary-color)]`}></div>
                  </div>
                  <span className="text-xs text-[var(--accent-color)] font-semibold">{project.category}</span>
                  <h2 className="text-xl font-bold mt-2 mb-2">{project.title}</h2>
                  <p className="text-gray-400 text-sm mb-4">{project.description}</p>
                  <p className="text-[var(--primary-color)] text-xs mb-4">{project.tech}</p>
                  <button className="text-sm text-gray-300 hover:text-[var(--primary-color)] transition-colors flex items-center gap-2">
                    Lihat Detail
                    <div className="icon-arrow-right text-sm"></div>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </main>
        
        <Footer />
      </div>
    );
  } catch (error) {
    console.error('PortfolioApp component error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <ErrorBoundary>
    <PortfolioApp />
  </ErrorBoundary>
);