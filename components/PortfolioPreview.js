function PortfolioPreview() {
  try {
    const projects = [
      { id: 1, title: 'Web App Dashboard', tech: 'React, Tailwind', icon: 'layout-dashboard' },
      { id: 2, title: 'Mobile Design System', tech: 'Figma, UI/UX', icon: 'smartphone' },
      { id: 3, title: 'API Integration', tech: 'Node.js, Express', icon: 'server' }
    ];

    return (
      <section className="py-16 px-4" data-name="portfolio-preview" data-file="components/PortfolioPreview.js">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Portofolio Unggulan</h2>
            <p className="text-gray-400">Karya dan project terbaik yang telah diselesaikan</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {projects.map(project => (
              <div key={project.id} className="bg-[var(--secondary-color)] rounded-lg p-6 border border-[var(--primary-color)] border-opacity-30 card-hover cursor-pointer glow-blue">
                <div className="w-16 h-16 rounded-lg flex items-center justify-center mb-4 bg-white">
                  <div className={`icon-${project.icon} text-2xl text-[var(--primary-color)]`}></div>
                </div>
                <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                <p className="text-[var(--primary-color)] text-sm mb-4">{project.tech}</p>
                <button className="text-sm text-gray-300 hover:text-[var(--primary-color)] transition-colors flex items-center gap-2">
                  Lihat Detail
                  <div className="icon-arrow-right text-sm"></div>
                </button>
              </div>
            ))}
          </div>

          <div className="text-center">
            <a href="portfolio.html" className="btn-primary inline-block">Jelajahi Semua Project</a>
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error('PortfolioPreview component error:', error);
    return null;
  }
}