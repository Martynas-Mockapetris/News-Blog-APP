import './Modal.css';
import './BlogsModal.css';
import demoIMG from '../assets/img/demo.jpg';

const BlogsModal = () => {
  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <span className="modal-close">
          <i className="fa-solid fa-xmark"></i>
        </span>
        <img src={demoIMG} alt="Modal Img" className="blogs-modal-img" />
        <h2 className="blog-post-title">Lorem ipsum dolor sit amet.</h2>
        <p className="blog-post-content">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Rerum, illum maiores animi repellendus amet nulla, harum eos, laborum nam quidem aliquam quia totam dolore. Quia enim voluptatum, cupiditate nulla eaque nihil dolorem quae neque nemo
          optio aspernatur culpa maiores harum vel aperiam, accusamus sunt perspiciatis. Inventore numquam, odio voluptatem eveniet similique recusandae, deleniti neque ad sed iusto veritatis id totam a cum vel nesciunt quidem! Saepe dolorem eaque
          voluptate omnis aperiam cum incidunt molestiae optio quae vel minus hic unde, veniam laborum explicabo debitis nulla temporibus assumenda consectetur consequuntur. Deleniti sit, dolores voluptatibus suscipit ex exercitationem ut incidunt
          nulla esse unde illum alias debitis impedit totam aut blanditiis reprehenderit iusto vitae praesentium doloribus in libero architecto? Eius, voluptates? Fugit modi saepe officia illum voluptatum eius animi molestiae, sapiente, nam in nemo.
          Quidem, quia reprehenderit. Modi itaque facilis nesciunt vel consequatur expedita illum rerum veniam, tempora quae perspiciatis blanditiis neque voluptatem officia laudantium aliquam fuga iure! Assumenda ab nihil libero blanditiis fugiat
          error nemo nulla pariatur expedita repellendus a, similique dicta corporis perspiciatis doloribus deserunt autem. Sit quos autem, veniam doloremque soluta reprehenderit consectetur, molestiae nesciunt quam fuga at libero nihil illum
          repellendus voluptatibus ratione aperiam quae aut consequuntur obcaecati alias.
        </p>
      </div>
    </div>
  );
};

export default BlogsModal;
