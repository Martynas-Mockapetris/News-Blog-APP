import './Modal.css';
import './BlogsModal.css';

const BlogsModal = ({ show, blog, onClose }) => {
  if (!show) {
    return null;
  }

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <span className="modal-close" onClick={onClose}>
          <i className="fa-solid fa-xmark"></i>
        </span>
        {blog.image && <img src={blog.image} alt={blog.title} className="blogs-modal-img" />}
        <h2 className="blog-post-title">{blog.title}</h2>
        <p className="blog-post-content">
          {blog.content}
        </p>
      </div>
    </div>
  );
};

export default BlogsModal;
