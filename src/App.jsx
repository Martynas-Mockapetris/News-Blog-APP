import { useState } from 'react';
import News from './components/News';
import Blogs from './components/Blogs';

const App = () => {
  const [showNews, setShowNews] = useState(true);
  const [showBlogs, setShowBlogs] = useState(false);
  const [blogs, setBlogs] = useState([]);

  const handleCreateBlog = (newBlog) => {
    setBlogs((prevBlogs) => [...prevBlogs, newBlog]);
  }

  const handleShowBlogs = () => {
    setShowBlogs(true);
    setShowNews(false);
  };

  const handleBackToNews = () => {
    setShowNews(true);
    setShowBlogs(false);
  };



  return (
    <div className="app-container">
      <div className="news-blog-app">
        {showNews && <News onShowBlogs={handleShowBlogs} blogs={blogs} />}
        {showBlogs && <Blogs onBack={handleBackToNews} onCreateBlog={handleCreateBlog} />}
      </div>
    </div>
  );
};

export default App;
