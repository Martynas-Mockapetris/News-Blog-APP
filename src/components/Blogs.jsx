import userImg from '../assets/img/user.jpg';
import './Blogs.css';

const Blogs = () => {
  return (
    <div className="blogs-container">
      <div className="blogs-left">
        <img src={userImg} alt="User Avatar" />
      </div>
      <div className="blogs-right">
        {/* <button className="post-btn">Create New Post</button> */}
        <div className="blogs-right-form">
          <h1>New Post</h1>
          <form>
            <div className="img-upload">
              <label htmlFor="file-upload" className="file-upload">
                <i class="bx bx-arrow-in-up-square-half" />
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
        <button className="blogs-close-btn">
          Back <i className="bx bx-chevron-right"></i>
        </button>
      </div>
    </div>
  );
};

export default Blogs;
