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

function AboutApp() {
  try {
    const values = [
      { icon: 'target', title: 'Profesionalisme', desc: 'Bekerja dengan standar tinggi dan dedikasi penuh' },
      { icon: 'heart', title: 'Kejujuran', desc: 'Transparansi dan integritas dalam setiap langkah' },
      { icon: 'trending-up', title: 'Inovasi', desc: 'Terus berkembang mengikuti perkembangan teknologi' },
      { icon: 'users', title: 'Kolaborasi', desc: 'Membangun koneksi dan kerjasama yang kuat' }
    ];

    return (
      <div className="min-h-screen" data-name="about-app" data-file="about-app.js">
        <Header />
        
        <main className="pt-24 pb-16 px-4">
          <div className="container mx-auto max-w-4xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-center">Tentang Project Akhirat</h1>
            
            <div className="mb-16">
              <div className="bg-[var(--secondary-color)] rounded-lg p-8 border border-[var(--primary-color)] border-opacity-30">
                <h2 className="text-2xl font-bold mb-4 text-[var(--primary-color)]">Visi Kami</h2>
                <p className="text-gray-300 leading-relaxed mb-6">
                  Menjadi platform terdepan yang menggabungkan informasi berkualitas dengan showcase karya profesional, 
                  membangun ekosistem digital yang bermanfaat dan berkelanjutan untuk jangka panjang.
                </p>
                
                <h2 className="text-2xl font-bold mb-4 text-[var(--primary-color)]">Misi Kami</h2>
                <ul className="text-gray-300 space-y-3">
                  <li className="flex items-start gap-3">
                    <div className="icon-check text-[var(--primary-color)] mt-1"></div>
                    <span>Menyajikan berita dan artikel berkualitas dengan sudut pandang yang objektif</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="icon-check text-[var(--primary-color)] mt-1"></div>
                    <span>Menampilkan karya dan project dengan standar profesional tinggi</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="icon-check text-[var(--primary-color)] mt-1"></div>
                    <span>Membangun komunitas yang saling mendukung dan berbagi pengetahuan</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="icon-check text-[var(--primary-color)] mt-1"></div>
                    <span>Terus berinovasi mengikuti perkembangan teknologi dan kebutuhan pengguna</span>
                  </li>
                </ul>
              </div>
            </div>

            <h2 className="text-3xl font-bold mb-8 text-center">Nilai-Nilai Kami</h2>
            <div className="grid md:grid-cols-2 gap-6 mb-16">
              {values.map((value, index) => (
                <div key={index} className="bg-[var(--secondary-color)] rounded-lg p-6 border border-[var(--primary-color)] border-opacity-30">
                  <div className="w-14 h-14 rounded-xl flex items-center justify-center mb-4 bg-white">
                    <div className={`icon-${value.icon} text-2xl text-[var(--primary-color)]`}></div>
                  </div>
                  <h3 className="text-xl font-bold mb-2">{value.title}</h3>
                  <p className="text-gray-400">{value.desc}</p>
                </div>
              ))}
            </div>

            <div className="text-center">
              <p className="text-gray-400 mb-6">
                Project Akhirat adalah perjalanan panjang yang dibangun dengan dedikasi, 
                profesionalisme, dan visi untuk memberikan dampak positif berkelanjutan.
              </p>
              <a href="contact.html" className="btn-primary inline-block">Hubungi Kami</a>
            </div>
          </div>
        </main>
        
        <Footer />
      </div>
    );
  } catch (error) {
    console.error('AboutApp component error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <ErrorBoundary>
    <AboutApp />
  </ErrorBoundary>
);