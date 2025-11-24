function AdminDashboard() {
  const [news, setNews] = React.useState([]);
  const [showForm, setShowForm] = React.useState(false);
  const [editingNews, setEditingNews] = React.useState(null);

  React.useEffect(() => {
    if (!localStorage.getItem('adminAuth')) {
      window.location.href = 'admin-login.html';
      return;
    }
    loadNews();
  }, []);

  const loadNews = () => setNews(NewsStorage.getNews());

  const handleLogout = () => {
    localStorage.removeItem('adminAuth');
    window.location.href = 'admin-login.html';
  };

  const handleDelete = (id) => {
    if (confirm('Hapus berita ini?')) {
      NewsStorage.deleteNews(id);
      loadNews();
    }
  };

  const handleEdit = (item) => {
    setEditingNews(item);
    setShowForm(true);
  };

  return (
    <div className="min-h-screen">
      <header className="bg-[var(--secondary-color)] border-b border-[var(--primary-color)] p-4">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold">Dashboard Admin</h1>
          <button onClick={handleLogout} className="btn-danger text-sm">Logout</button>
        </div>
      </header>

      <main className="container mx-auto p-4">
        <div className="mb-6 flex justify-between items-center">
          <h2 className="text-xl font-bold">Kelola Berita</h2>
          <button onClick={() => { setShowForm(true); setEditingNews(null); }} className="btn-primary">
            <div className="flex items-center gap-2">
              <div className="icon-plus text-sm"></div>
              Tambah Berita
            </div>
          </button>
        </div>

        {showForm && (
          <NewsForm
            news={editingNews}
            onClose={() => { setShowForm(false); setEditingNews(null); }}
            onSave={() => { loadNews(); setShowForm(false); setEditingNews(null); }}
          />
        )}

        <div className="grid gap-4">
          {news.map(item => (
            <div key={item.id} className="bg-[var(--secondary-color)] rounded-lg p-4 border border-[var(--primary-color)] border-opacity-30">
              <div className="flex gap-4">
                <img src={item.image} alt={item.title} className="w-32 h-32 object-cover rounded-lg" />
                <div className="flex-1">
                  <span className="text-xs text-[var(--primary-color)]">{item.category}</span>
                  <h3 className="font-bold text-lg mb-1">{item.title}</h3>
                  <p className="text-sm text-gray-400 mb-2">{item.excerpt}</p>
                  <p className="text-xs text-gray-500">{item.date}</p>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => handleEdit(item)} className="btn-primary text-sm">Edit</button>
                  <button onClick={() => handleDelete(item.id)} className="btn-danger text-sm">Hapus</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

function NewsForm({ news, onClose, onSave }) {
  const [formData, setFormData] = React.useState(news || { title: '', category: 'Teknologi', excerpt: '', content: '', image: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (news) {
      NewsStorage.updateNews(news.id, formData);
    } else {
      NewsStorage.addNews(formData);
    }
    onSave();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center p-4 z-50">
      <div className="bg-[var(--secondary-color)] rounded-lg p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <h3 className="text-xl font-bold mb-4">{news ? 'Edit' : 'Tambah'} Berita</h3>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="block text-sm mb-1">Judul</label>
            <input type="text" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} className="w-full px-3 py-2 bg-[var(--bg-dark)] border border-[var(--primary-color)] border-opacity-30 rounded-lg" required />
          </div>
          <div className="mb-3">
            <label className="block text-sm mb-1">Kategori</label>
            <select value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})} className="w-full px-3 py-2 bg-[var(--bg-dark)] border border-[var(--primary-color)] border-opacity-30 rounded-lg">
              <option>Teknologi</option>
              <option>Pendidikan</option>
              <option>Sosial</option>
              <option>Opini</option>
            </select>
          </div>
          <div className="mb-3">
            <label className="block text-sm mb-1">Ringkasan</label>
            <textarea value={formData.excerpt} onChange={e => setFormData({...formData, excerpt: e.target.value})} rows="2" className="w-full px-3 py-2 bg-[var(--bg-dark)] border border-[var(--primary-color)] border-opacity-30 rounded-lg" required></textarea>
          </div>
          <div className="mb-3">
            <label className="block text-sm mb-1">Konten Lengkap</label>
            <textarea value={formData.content} onChange={e => setFormData({...formData, content: e.target.value})} rows="4" className="w-full px-3 py-2 bg-[var(--bg-dark)] border border-[var(--primary-color)] border-opacity-30 rounded-lg" required></textarea>
          </div>
          <div className="mb-4">
            <label className="block text-sm mb-1">URL Gambar</label>
            <input type="url" value={formData.image} onChange={e => setFormData({...formData, image: e.target.value})} className="w-full px-3 py-2 bg-[var(--bg-dark)] border border-[var(--primary-color)] border-opacity-30 rounded-lg" required />
          </div>
          <div className="flex gap-2">
            <button type="submit" className="btn-primary flex-1">Simpan</button>
            <button type="button" onClick={onClose} className="btn-danger flex-1">Batal</button>
          </div>
        </form>
      </div>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<AdminDashboard />);