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

function ContactApp() {
  try {
    const [formData, setFormData] = React.useState({ name: '', email: '', message: '' });
    const [submitted, setSubmitted] = React.useState(false);

    const handleSubmit = (e) => {
      e.preventDefault();
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 3000);
      setFormData({ name: '', email: '', message: '' });
    };

    const contactMethods = [
      { icon: 'mail', title: 'Email', value: 'contact@projectakhirat.com', color: 'bg-blue-500' },
      { icon: 'twitter', title: 'Twitter', value: '@projectakhirat', color: 'bg-sky-500' },
      { icon: 'linkedin', title: 'LinkedIn', value: 'Project Akhirat', color: 'bg-blue-600' }
    ];

    return (
      <div className="min-h-screen" data-name="contact-app" data-file="contact-app.js">
        <Header />
        
        <main className="pt-24 pb-16 px-4">
          <div className="container mx-auto max-w-4xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-center">Hubungi Kami</h1>
            <p className="text-gray-400 text-center mb-12">
              Ada pertanyaan atau ingin berkolaborasi? Jangan ragu untuk menghubungi kami
            </p>

            <div className="grid md:grid-cols-3 gap-6 mb-12">
              {contactMethods.map((method, index) => (
                <div key={index} className="bg-[var(--secondary-color)] rounded-lg p-6 border border-[var(--primary-color)] border-opacity-30 text-center">
                  <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-4 mx-auto ${method.color}`}>
                    <div className={`icon-${method.icon} text-2xl text-white`}></div>
                  </div>
                  <h3 className="font-bold mb-2">{method.title}</h3>
                  <p className="text-gray-400 text-sm">{method.value}</p>
                </div>
              ))}
            </div>

            <div className="bg-[var(--secondary-color)] rounded-lg p-8 border border-[var(--primary-color)] border-opacity-30">
              <h2 className="text-2xl font-bold mb-6">Kirim Pesan</h2>
              
              {submitted && (
                <div className="mb-6 p-4 bg-green-500 bg-opacity-20 border border-green-500 rounded-lg">
                  <p className="text-green-400">Pesan Anda berhasil dikirim!</p>
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="mb-4">
                  <label className="block text-sm font-semibold mb-2">Nama</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full px-4 py-3 bg-[var(--bg-dark)] border border-[var(--primary-color)] border-opacity-30 rounded-lg focus:outline-none focus:border-[var(--primary-color)] transition-colors"
                    required
                  />
                </div>
                
                <div className="mb-4">
                  <label className="block text-sm font-semibold mb-2">Email</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full px-4 py-3 bg-[var(--bg-dark)] border border-[var(--primary-color)] border-opacity-30 rounded-lg focus:outline-none focus:border-[var(--primary-color)] transition-colors"
                    required
                  />
                </div>
                
                <div className="mb-6">
                  <label className="block text-sm font-semibold mb-2">Pesan</label>
                  <textarea
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    rows="5"
                    className="w-full px-4 py-3 bg-[var(--bg-dark)] border border-[var(--primary-color)] border-opacity-30 rounded-lg focus:outline-none focus:border-[var(--primary-color)] transition-colors resize-none"
                    required
                  ></textarea>
                </div>
                
                <button type="submit" className="btn-primary w-full">
                  Kirim Pesan
                </button>
              </form>
            </div>
          </div>
        </main>
        
        <Footer />
      </div>
    );
  } catch (error) {
    console.error('ContactApp component error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <ErrorBoundary>
    <ContactApp />
  </ErrorBoundary>
);