const NewsStorage = {
  getNews: () => {
    const news = localStorage.getItem('newsData');
    return news ? JSON.parse(news) : [
      { id: 1, title: 'Teknologi AI Terbaru 2025', category: 'Teknologi', date: '2025-11-22', excerpt: 'Artificial Intelligence terus berkembang pesat dengan inovasi terbaru di berbagai sektor industri.', content: 'Lorem ipsum dolor sit amet...', image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800', author: 'Admin' },
      { id: 2, title: 'Pendidikan Digital Era Modern', category: 'Pendidikan', date: '2025-11-21', excerpt: 'Sistem pendidikan mengalami transformasi digital yang signifikan untuk masa depan.', content: 'Lorem ipsum dolor sit amet...', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800', author: 'Admin' }
    ];
  },
  
  saveNews: (newsData) => {
    localStorage.setItem('newsData', JSON.stringify(newsData));
  },
  
  addNews: (news) => {
    const allNews = NewsStorage.getNews();
    const newId = Math.max(...allNews.map(n => n.id), 0) + 1;
    const newNews = { ...news, id: newId, date: new Date().toISOString().split('T')[0], author: 'Admin' };
    allNews.unshift(newNews);
    NewsStorage.saveNews(allNews);
    return newNews;
  },
  
  updateNews: (id, updatedNews) => {
    const allNews = NewsStorage.getNews();
    const index = allNews.findIndex(n => n.id === id);
    if (index !== -1) {
      allNews[index] = { ...allNews[index], ...updatedNews };
      NewsStorage.saveNews(allNews);
    }
  },
  
  deleteNews: (id) => {
    const allNews = NewsStorage.getNews().filter(n => n.id !== id);
    NewsStorage.saveNews(allNews);
  }
};