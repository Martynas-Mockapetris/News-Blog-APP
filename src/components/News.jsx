import axios from 'axios';
import './News.css';
import { useState, useEffect } from 'react';
import Calendar from './Calendar';
import Weather from './Weather';
import userImg from '../assets/img/user.jpg';
import noImg from '../assets/img/no-img.png';
import blogImg from '../assets/img/blog1.jpg';
import blog2Img from '../assets/img/blog2.jpg';
import blog3Img from '../assets/img/blog3.jpg';
import NewsModal from './NewsModal';
import Bookmarks from './Bookmarks';

const categories = ['general', 'world', 'nation', 'business', 'technology', 'entertainment', 'sports', 'science', 'health'];

const News = ({ onShowBlogs }) => {
  const [headline, setHeadline] = useState(null);
  const [news, setNews] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('general');
  const [searchInput, setSearchInput] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [bookmarks, setBookmarks] = useState([]);
  const [showBookmarksModal, setShowBookmarksModal] = useState(false);

  useEffect(() => {
    const fetchNews = async () => {
      const api_key = '33b4de5ac8d377bc174b246739a92920';
      let url = `https://gnews.io/api/v4/top-headlines?category=${selectedCategory}&lang=en&apikey=${api_key}`;

      if (searchQuery) {
        url = `https://gnews.io/api/v4/search?q=${searchQuery}&lang=en&apikey=${api_key}`;
      }

      const response = await axios.get(url);
      const fetchedNews = response.data.articles;

      fetchedNews.forEach((article) => {
        if (!article.image) {
          article.image = noImg;
        }
      });

      setHeadline(fetchedNews[0]);
      setNews(fetchedNews.slice(1, 7));
      // console.log(fetchedNews[0]);
      // console.log(news);

      const savedBookmarks = JSON.parse(localStorage.getItem('bookmarks')) || [];
      setBookmarks(savedBookmarks);
    };

    fetchNews();
  }, [selectedCategory, searchQuery]);

  const handleCategoryClick = (e, category) => {
    e.preventDefault();
    setSelectedCategory(category);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setSearchQuery(searchInput);
    setSearchInput('');
  };

  const handleArticleClick = (article) => {
    setSelectedArticle(article);
    setShowModal(true);

    console.log(article);
  };

  const handleBookmarkClick = (article) => {
    setBookmarks((prevBookmarks) => {
      const updatedBookmarks = prevBookmarks.find((bookmark) => bookmark.title === article.title) ? prevBookmarks.filter((bookmark) => bookmark.title !== article.title) : [...prevBookmarks, article];
      localStorage.setItem('bookmarks', JSON.stringify(updatedBookmarks));
      return updatedBookmarks;
    });
  };

  return (
    <div className="news">
      <header className="news-header">
        <h1 className="logo">News & Blog</h1>
        <div className="search-bar">
          <form onSubmit={handleSearch}>
            <input type="text" placeholder="Search..." value={searchInput} onChange={(e) => setSearchInput(e.target.value)} />
            <button type="submit">
              <i className="fa-solid fa-magnifying-glass"></i>
            </button>
          </form>
        </div>
      </header>
      <div className="news-content">
        <div className="navbar">
          <div className="user" onClick={onShowBlogs}>
            <img src={userImg} alt="User" />
            <p>Ieva's Corner</p>
          </div>
          <nav className="categories">
            <h1 className="nav-header">Categories</h1>
            <div className="nav-links">
              {categories.map((category) => (
                <a href="#" className="nav-link" key={category} onClick={(e) => handleCategoryClick(e, category)}>
                  {category}
                </a>
              ))}
              <a href="#" className="nav-link" onClick={() => setShowBookmarksModal(true)}>
                Bookmarks <i className="fa-solid fa-bookmark"></i>
              </a>
            </div>
          </nav>
        </div>
        <div className="news-section">
          {headline && (
            <div className="headline" onClick={() => handleArticleClick(headline)}>
              <img src={headline.image || noImg} alt={headline.title} />
              <h2 className="headline-title">
                {headline.title}{' '}
                <i
                  className={`${bookmarks.some((bookmark) => bookmark.title === headline.title) ? 'fa-solid' : 'fa-regular'} fa-bookmark bookmark`}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleBookmarkClick(headline);
                  }}
                ></i>
              </h2>
            </div>
          )}
          <div className="news-grid">
            {news.map((article, index) => (
              <div className="news-grid-item" key={index} onClick={() => handleArticleClick(article)}>
                <img src={article.image || noImg} alt={article.title} />
                <h3>
                  {article.title}{' '}
                  <i
                    className={`${bookmarks.some((bookmark) => bookmark.title === article.title) ? 'fa-solid' : 'fa-regular'} fa-bookmark bookmark`}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleBookmarkClick(article);
                    }}
                  ></i>
                </h3>
              </div>
            ))}
          </div>
        </div>
        <NewsModal showModal={showModal} article={selectedArticle} onClose={() => setShowModal(false)} />
        <Bookmarks show={showBookmarksModal} bookmarks={bookmarks} onClose={() => setShowBookmarksModal(false)} onSelectArticle={handleArticleClick} onDeleteBookmark={handleBookmarkClick} />
        <div className="my-blogs">
          <h1 className="my-blogs-heading">My Blogs</h1>
          <div className="blog-posts">
            <div className="blog-post">
              <img src={blogImg} alt="Post Img" />
              <h3>Lorem ipsum dolor sit.</h3>
              <div className="post-buttons">
                <button className="edit-post">
                  <i className="bx bx-edit"></i>
                </button>
                <button className="delete-button">
                  <i className="bx bx-x-circle"></i>
                </button>
              </div>
            </div>
            <div className="blog-post">
              <img src={blog2Img} alt="Post Img" />
              <h3>Lorem ipsum dolor sit.</h3>
              <div className="post-buttons">
                <button className="edit-post">
                  <i className="bx bx-edit"></i>
                </button>
                <button className="delete-button">
                  <i className="bx bx-x-circle"></i>
                </button>
              </div>
            </div>
            <div className="blog-post">
              <img src={blog3Img} alt="Post Img" />
              <h3>Lorem ipsum dolor sit.</h3>
              <div className="post-buttons">
                <button className="edit-post">
                  <i className="bx bx-edit"></i>
                </button>
                <button className="delete-button">
                  <i className="bx bx-x-circle"></i>
                </button>
              </div>
            </div>
          </div>
        </div>
        <div className="w-c-container">
          <Weather />
          <Calendar />
        </div>
      </div>
      <footer className="news-footer">
        <p>
          <span>My News & Blogs</span>
        </p>
        <p>&copy; {new Date().getFullYear()} My News & Blogs. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default News;
