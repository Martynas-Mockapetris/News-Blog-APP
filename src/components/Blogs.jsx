import userImg from '../assets/img/user.jpg';
import './Blogs.css';
import { useState } from 'react';

const Blogs = ({ onBack }) => {
  const [showForm, setShowForm] = useState(false);

  return (
    <div className="blogs-container">
      <div className="blogs-left">
        <img src={userImg} alt="User Avatar" />
      </div>
      <div className="blogs-right">
        {showForm ?
          <div className="blogs-right-form">
            <h1>New Post</h1>
            <form>
              <div className="img-upload">
                <label htmlFor="file-upload" className="file-upload">
                  <i className="bx bx-arrow-in-up-square-half" />
                  Upload Image
                </label>
                <input type="file" id="file-upload" />
              </div>
              <input type="text" placeholder="Enter post title" className="title-input" />
              <textarea placeholder="Enter post content" className="content-input"></textarea>
              <button className="submit-btn" type="submit">
                Submit Post
              </button>
            </form>
          </div>
        : <button className="post-btn" onClick={() => setShowForm(true)}>
            Create New Post
          </button>
        }

        <button className="blogs-close-btn" onClick={onBack}>
          Back <i className="bx bx-chevron-right"></i>
        </button>
      </div>
    </div>
  );
};

export default Blogs;
