import News from './components/News';
import Blogs from './components/Blogs';

const App = () => {
  return (
    <div className="app-container">
      <div className="news-blog-app">
        {/* <News /> */}
        <Blogs />
      </div>
    </div>
  );
};

export default App;
