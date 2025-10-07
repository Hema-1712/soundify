
import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';

import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import img1 from '../assets/images/p1.jpg';
import img2 from '../assets/images/p2.jpg';
import img3 from '../assets/images/p3.jpg';
import img4 from '../assets/images/p4.jpg';
import img5 from '../assets/images/p5.jpg';
import img6 from '../assets/images/p6.jpg';
import img7 from '../assets/images/p7.jpg';
import img8 from '../assets/images/p8.jpg';
import img9 from '../assets/images/p9.jpg';
import img10 from '../assets/images/p10.jpg';
import img11 from '../assets/images/p11.jpg';
import img12 from '../assets/images/p12.jpg';
import img13 from '../assets/images/p13.jpg';
import img14 from '../assets/images/p14.jpg';
import img15 from '../assets/images/p15.jpg';
import img16 from '../assets/images/p16.jpg';
import img17 from '../assets/images/p17.jpg';
import img18 from '../assets/images/p18.jpg';
import img19 from '../assets/images/p19.jpg';
import img20 from '../assets/images/p20.jpg';
import img21 from '../assets/images/p21.jpg';

function Shop() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);

 const [category, setCategory] = useState("All");

  const products = [
    {
      id: 1,
      name: "JBL Headphones Quantum 810",
      category: "Headphones",
      price: "$199",
      image:
        img1,
      desc: "Crystal-clear sound and comfort for long sessions.",
    },
    {
      id: 2,
      name: "JBL Headphones Quantum 50",
      category: "Headphones",
      price: "$299",
      image: img2,
      desc: "Wireless soundbar with cinematic bass and clarity.",
    },
    {
      id: 3,
      name: "JBL Headphones Quantum 80",
      category: "Headphones",
      price: "$149",
      image: img3,
      desc: "Perfect for podcasts, vocals, and streaming.",
    },
    {
      id: 4,
      name: "JBL Earbuds",
      category: "Earbuds",
      price: "$349",
      image: img4,
      desc: "Accurate sound reproduction for mixing and mastering.",
    },
    {
      id: 5,
      name: " JBL Wireless Earbuds Pro",
      category: "Earbuds",
      price: "$129",
      image: img5,
      desc: "Compact design with rich bass and noise cancellation.",
    },
    {
      id: 6,
      name: "Sony Earbuds 78",
      category: "Earbuds",
      price: "$199",
      image: img6,
      desc: "Rugged design for live performances and studio use.",
    },
       {
      id: 6,
      name: " Sony Wired Headphones",
      category: "Headphones",
      price: "$99",
      image: img7,
      desc: "Rugged design for live performances and studio use.",
    },   {
      id: 6,
      name: " Denon Channel AV Receivers ",
      category: "Speakers",
      price: "$299",
      image: img8,
      desc: "Rugged design for live performances and studio use.",
    },   {
      id: 6,
      name: "Denon AVXR Audio Video Receiver",
      category: "Speakers",
      price: "$399",
      image: img9,
      desc: "Rugged design for live performances and studio use.",
    },   {
      id: 6,
      name: "Kopon Video Projector",
      category: "Speakers",
      price: "$299",
      image: img10,
      desc: "Rugged design for live performances and studio use.",
    },   {
      id: 6,
      name: "Kopon Smart Video Projector Screen",
      category: "Speakers",
      price: "$399",
      image: img11,
      desc: "Rugged design for live performances and studio use.",
    },   {
      id: 6,
      name: "Portable Speaker",
      category: "Speakers",
      price: "$299",
      image: img12,
      desc: "Rugged design for live performances and studio use.",
    },   {
      id: 6,
      name: "Sony Portable Speakers",
      category: "Speakers",
      price: "$99",
      image: img13,
      desc: "Rugged design for live performances and studio use.",
    },   {
      id: 6,
      name: " Sony Floor Stand Speakers ",
      category: "Speakers",
      price: "$399",
      image: img14,
      desc: "Rugged design for live performances and studio use.",
    },   {
      id: 6,
      name: "Sony Bookshelf Speakers                                              ",
      category: "Speakers",
      price: "$199",
      image: img15,
      desc: "Rugged design for live performances and studio use.",
    },   {
      id: 6,
      name: "Center Channel Speakers",
      category: "Speakers",
      price: "$399",
      image: img16,
      desc: "Rugged design for live performances and studio use.",
    },   {
      id: 6,
      name: "Active Speakers",
      category: "Microphones",
      price: "$299",
      image: img17,
      desc: "Rugged design for live performances and studio use.",
    },   {
      id: 6,
      name: "Inwall /Onwall Speakers",
      category: "Speakers",
      price: "$199",
      image: img18,
      desc: "Rugged design for live performances and studio use.",
    },   {
      id: 6,
      name: "Satellite Sony Speakers",
      category: "Speakers",
      price: "$99",
      image: img19,
      desc: "Rugged design for live performances and studio use.",
    },   {
      id: 6,
      name: "Sony Subwoofers",
      category: "Speakers",
      price: "$399",
      image: img20,
      desc: "Rugged design for live performances and studio use.",
    },   {
      id: 6,
      name: "Stonewater Wall Mount Speakers",
      category: "Microphones",
      price: "$299",
      image: img21,
      desc: "Rugged design for live performances and studio use.",
    }
  ];

  const categories = ["All", "Headphones", "Speakers", "Microphones", "Earbuds"];

  const filteredProducts =
    category === "All"
      ? products
      : products.filter((p) => p.category === category);
 return (
      <>
        {/* Navbar */}


   <nav
  className="navbar navbar-expand-lg px-4 shadow-sm"
  style={{ backgroundColor: '#003636' }}
  data-aos="fade-right"
>
  <div className="container-fluid">
    {/* Brand Logo + Text */}
    <Link className="navbar-brand text-white fw-bold d-flex align-items-center" to="/">
      <img
        src={icon}
        alt="logo"
        className="img-fluid me-2"
        loading="eager"
        style={{ width: "45px", height: "45px", borderRadius: "8px" }}
      />
        SOUNDIFY
    </Link>

    {/* Toggler */}
    <button
      className="navbar-toggler bg-white mx-2"
      type="button"
      data-bs-toggle="collapse"
      data-bs-target="#mainNavbar"
    >
      <span className="navbar-toggler-icon"></span>
    </button>

    {/* Menu Items */}
    <div className="collapse navbar-collapse justify-content-end" id="mainNavbar">
      <ul className="navbar-nav align-items-lg-center">
        <li className="nav-item mx-2">
          <Link to="/" className="nav-link text-white d-flex align-items-center">Home</Link>
        </li>
        <li className="nav-item mx-2">
          <Link to="/shop" className="nav-link text-white d-flex align-items-center">Our Shop</Link>
        </li>
        <li className="nav-item mx-2">
          <Link to="/about" className="nav-link text-white d-flex align-items-center">About Us</Link>
        </li>
        <li className="nav-item mx-2">
          <Link to="/contact" className="nav-link text-white d-flex align-items-center">Get in Touch</Link>
        </li>
        <li className="nav-item mx-2">
          <Link to="/blog" className="nav-link text-white d-flex align-items-center">Blog</Link>
        </li>
        <li className="nav-item mx-2">
          <Link to="/sup" className="nav-link text-white d-flex align-items-center">Help & Support</Link>
        </li>
        <li className="nav-item mx-2">
          <Link to="/signin" className="nav-link text-white d-flex align-items-center">Get Started</Link>
        </li>

        {/* Search Bar */}
        <li className="nav-item mx-2 mb-3">
          <form className="d-flex" role="search">
            <input
              className="form-control"
              type="search"
              placeholder="Search..."
              aria-label="Search"
            />
           
          </form>
        </li>

        {/* Cart Icon */}
        <li className="nav-item mx-2 mb-3">
          <Link
            to="/cart"
            className="btn btn-warning fw-bold d-flex align-items-center"
            style={{ fontSize: "1.2rem" }}
          >
            🛒
          </Link>
        </li>

        {/* Login Button */}
        <li className="nav-item mx-2">
          <Link
            to="/login"
            className="btn btn-primary fw-bold  px-3 py-1 d-flex align-items-center"
          >
            Login
          </Link>
        </li>
      </ul>
    </div>
  </div>
</nav>


    <div className="bg-dark text-light mt-5">
      {/* Header Banner */}
      <section
        className="text-center text-light d-flex align-items-center justify-content-center"
        style={{
          height: "50vh",
          backgroundImage:
            "url('https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1500&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          position: "relative",
        }}
      >
        <div className="bg-dark bg-opacity-75 p-4 rounded" data-aos="fade-up">
          <h1 className="fw-bold text-warning text-uppercase">Shop</h1>
          <p className="lead">Explore the best in professional audio equipment</p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="container py-5">
        <div className="text-center mb-4" data-aos="fade-up">
          <h4 className="fw-bold text-warning text-uppercase">Shop by Category</h4>
        </div>

        <div className="d-flex justify-content-center mb-5" data-aos="zoom-in">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`btn mx-2 ${
                category === cat ? "btn-warning text-dark" : "btn-outline-warning"
              }`}
              onClick={() => setCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div className="row">
          {filteredProducts.map((item) => (
            <div className="col-md-4 mb-4" key={item.id} data-aos="zoom-in">
              <div className="card bg-secondary text-light border-0 shadow-lg rounded-4 h-100">
                <img
                  src={item.image}
                  className="img-fluid rounded-top-4"
                  alt={item.name}
                  style={{ height: "250px", objectFit: "cover" }}
                />
                <div className="card-body">
                  <h5 className="fw-bold text-warning">{item.name}</h5>
                  <p className="text-light small">{item.category}</p>
                  <p>{item.desc}</p>
                  <div className="d-flex justify-content-between align-items-center">
                    <span className="fw-bold">{item.price}</span>
                    <button className="btn btn-warning btn-sm fw-bold">
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center mt-5">
            <h5 className="text-warning">No products found in this category.</h5>
          </div>
        )}
      </section>
<section className="py-5">
  <div className="container text-center">
    <h3 className="fw-bold text-uppercase text-light mb-4">Trusted Audio Brands</h3>
    <div className="row justify-content-center">
      {["Sony", "Sennheiser", "JBL", "Bose", "Audio-Technica", "Moondrop"].map((brand, i) => (
        <div key={i} className="col-4 col-md-2 mb-3">
          <div className="border rounded-3 p-3 shadow-sm bg-white fw-semibold">{brand}</div>
        </div>
      ))}
    </div>
  </div>
</section>

      {/* Call to Action */}
      <section className="text-center bg-warning mb-5 text-dark py-5" data-aos="zoom-in">
        <h2 className="fw-bold text-uppercase mb-3">Can’t Find What You Need?</h2>
        <p className="mb-4">
          Get in touch with our experts for personalized audio gear recommendations.
        </p>
        <Link to="/contact" className="btn btn-dark fw-bold px-4 py-2">
          Contact Us
        </Link>
      </section>
    </div>
    {/* Footer */}
        <footer>
          <div className="footer-content p-4 d-flex justify-content-around flex-wrap"data-aos="slide-right">
            
                             <div className="footer-links">
                              <h4>
                               SOUNDIFY
                              </h4>

              <ul>
                 <li><a href="#">About Us</a></li>
              <li><a href="#" >Careers</a></li>
              <li><a href="#" >Blog</a></li>
              <li><a href="#" >Contact Us</a></li>

              </ul>
            </div>
               
  
            <div className="footer-links">
              <h3>SHOP</h3>
              <ul>
                <li><a href="#" > Warranty</a></li>
              <li><a href="#" >Categories</a></li>
              <li><a href="#" >Your Account</a></li>
                            <li><a href="#" >Support</a></li>
                            <li><a href="#" >Store Organizers</a></li>

              </ul>
            </div>
  
            <div className="footer-links">
              <h3>SUPPORT</h3>
              <ul>
               <li><a href="#" >Help Center</a></li>
              <li><a href="#" >FAQs</a></li>
              <li><a href="#" >Privacy Policy</a></li>
              <li><a href="#" >Terms & Conditions</a></li>
                            <li><a href="#" >Quality Check</a></li>

            </ul>

            </div>

            <div className="footer-links">
              <h4 className="text-white mb-3">Stay Updated</h4>
              <p className="mb-3">     Subscribe for the latest digital assets & offers.</p>
              <form className="d-flex flex-column flex-sm-row gap-2">
                <input type="email" clasName="form-control" placeholder="Enter your email" required />
                <button className="btn btn-danger">Subscribe</button>
              </form>
            </div>
          </div>
         <div className="footer-bottom"data-aos="flip-right">
                       <div className="icons"data-aos="flip-right">
                        <i className="bi bi-facebook"></i>
                        <i className="bi bi-linkedin"></i>
                        <i className="bi bi-pinterest"></i>
                        <i className="bi bi-whatsapp"></i>
                        <i className="bi bi-instagram"></i>
                      </div>
                         <p> Soundify &copy; 2025 All rights reserved.</p>
                         </div>
        </footer>
      </>
    );
  }
  
  export default Shop;
  