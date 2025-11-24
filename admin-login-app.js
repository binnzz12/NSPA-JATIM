function AdminLogin() {
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [error, setError] = React.useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    if (email === 'project.akhirat.jatim@gmail.com' && password === 'admin123') {
      localStorage.setItem('adminAuth', 'true');
      window.location.href = 'admin-dashboard.html';
    } else {
      setError('Email atau password salah');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <div className="icon-shield text-5xl text-[var(--primary-color)] mb-4"></div>
          <h1 className="text-3xl font-bold mb-2">Admin Login</h1>
          <p className="text-gray-400">Project Akhirat Jatim</p>
        </div>
        
        <div className="bg-[var(--secondary-color)] rounded-lg p-8 border border-[var(--primary-color)] border-opacity-30">
          {error && (
            <div className="mb-4 p-3 bg-red-500 bg-opacity-20 border border-red-500 rounded-lg text-red-400 text-sm">
              {error}
            </div>
          )}
          
          <form onSubmit={handleLogin}>
            <div className="mb-4">
              <label className="block text-sm font-semibold mb-2">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 bg-[var(--bg-dark)] border border-[var(--primary-color)] border-opacity-30 rounded-lg focus:outline-none focus:border-[var(--primary-color)]"
                required
              />
            </div>
            
            <div className="mb-6">
              <label className="block text-sm font-semibold mb-2">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 bg-[var(--bg-dark)] border border-[var(--primary-color)] border-opacity-30 rounded-lg focus:outline-none focus:border-[var(--primary-color)]"
                required
              />
            </div>
            
            <button type="submit" className="btn-primary w-full">Login</button>
          </form>
          
          <div className="mt-6 text-center text-sm text-gray-400">
            <p>Demo: project.akhirat.jatim@gmail.com / admin123</p>
          </div>
        </div>
      </div>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<AdminLogin />);