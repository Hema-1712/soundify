
import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import image1 from '../assets/images/m1.webp';
import image2 from '../assets/images/m2.webp';
import image3 from '../assets/images/m3.webp';
import image4 from '../assets/images/m4.webp';
import image5 from '../assets/images/m5.webp';
import image6 from '../assets/images/m6.webp';
import img1 from '../assets/images/f1.jpg';
import img2 from '../assets/images/f2.jpg';
import img3 from '../assets/images/f3.jpg';
import image7 from '../assets/images/m7.webp';

import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import { FaHeadphones, FaBolt, FaBluetooth, FaMobileAlt } from "react-icons/fa";
import { MdNoiseAware } from "react-icons/md";
function Home() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);
 const featuredProducts = [
    {
      id: 1,
      title: "Pro Studio Headphones",
      image:
        img1,
      desc: "Experience sound with unmatched clarity and comfort — perfect for studio recording or immersive listening.",
    },
    {
      id: 2,
      title: "Wireless Soundbar X5",
      image:
        img2,
      desc: "Bring cinematic sound to your home with deep bass and seamless Bluetooth connectivity.",
    },
    {
      id: 3,
      title: "USB Condenser Microphone",
      image:img3,
      desc: "Ideal for podcasts, vocals, and streaming — achieve studio-grade sound with plug-and-play simplicity.",
    },
  ];

  const testimonials = [
    {
      name: "Amit Sharma",
      text: "The quality of headphones I bought here is simply amazing! It’s like hearing music for the first time.",
    },
    {
      name: "Lisa Fernandes",
      text: "Super fast delivery and the team helped me pick the right microphone for my podcast setup. Highly recommend!",
    },
    {
      name: "Rahul Nair",
      text: "Excellent service and great collection. Their soundbar completely changed my movie nights!",
    },
  ];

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

 <div id="manualCarousel" className="carousel slide mt-4 mb-4" data-bs-ride="carousel">
        <div className="carousel-inner">
          <div className="carousel-item active">
            <img src={image1} className="d-block w-100" alt="Slide 1" />
          </div>
          <div className="carousel-item">
            <img src={image2} className="d-block w-100" alt="Slide 2" />
          </div>
          <div className="carousel-item">
            <img src={image3} className="d-block w-100" alt="Slide 3" />
          </div>
          <div className="carousel-item">
            <img src={image4} className="d-block w-100" alt="Slide 4" />
          </div>
           <div className="carousel-item">
            <img src={image5} className="d-block w-100" alt="Slide 4" />
          </div>
           <div className="carousel-item">
            <img src={image6} className="d-block w-100" alt="Slide 4" />
          </div>
        </div>

        <button className="carousel-control-prev" type="button" data-bs-target="#manualCarousel" data-bs-slide="prev">
          <span className="carousel-control-prev-icon"></span>
        </button>
        <button className="carousel-control-next" type="button" data-bs-target="#manualCarousel" data-bs-slide="next">
          <span className="carousel-control-next-icon"></span>
        </button>

        <div className="carousel-indicators">
          <button type="button" data-bs-target="#manualCarousel" data-bs-slide-to="0" className="active"></button>
          <button type="button" data-bs-target="#manualCarousel" data-bs-slide-to="1"></button>
          <button type="button" data-bs-target="#manualCarousel" data-bs-slide-to="2"></button>
          <button type="button" data-bs-target="#manualCarousel" data-bs-slide-to="3"></button>
                    <button type="button" data-bs-target="#manualCarousel" data-bs-slide-to="4"></button>
          <button type="button" data-bs-target="#manualCarousel" data-bs-slide-to="5"></button>

        </div>
      </div>




 
    <div className="bg-dark text-light">
      {/* Hero Section */}
      <section
        className="text-center text-light d-flex align-items-center justify-content-center"
      
      >
        <div
          className="bg-dark bg-opacity-75 p-5 rounded"
          data-aos="fade-up"
        >
          <h1 className="fw-bold text-warning text-uppercase mb-3">
            Feel the Power of Sound
          </h1>
          <p className="lead mb-4">
            Explore high-performance audio gear — built for creators, audiophiles,
            and music lovers.
          </p>
          <Link to="/shop" className="btn btn-warning fw-bold px-4 py-2">
            Shop Now
          </Link>
        </div>
      </section>

      {/* Featured Products */}
      <section className="container py-5">
        <div className="text-center mb-5" data-aos="fade-up">
          <h2 className="fw-bold text-uppercase text-warning">
            Featured Products
          </h2>
          <p className="text-muted">
            Handpicked audio gear for professionals and enthusiasts alike.
          </p>
        </div>

        <div className="row">
          {featuredProducts.map((item) => (
            <div className="col-md-4 mb-4" key={item.id} data-aos="zoom-in">
              <div className="card bg-secondary text-light border-0 shadow-lg rounded-4 h-100">
                <img
                  src={item.image}
                  className="card-img-fluid rounded-top-4"
                  alt={item.title}
                  style={{ height: "250px", objectFit: "cover" }}
                />
                <div className="card-body">
                  <h5 className="fw-bold text-warning">{item.title}</h5>
                  <p>{item.desc}</p>
                 <Link to="/shop" className="btn btn-warning fw-bold px-4 py-2">
            Learn More
          </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* About Preview */}
      <section className=" py-5">
        <div className="container text-center" data-aos="fade-up">
          <h2 className="fw-bold text-warning mb-3 text-uppercase">
            About Our Store
          </h2>
          <p className="w-75 mx-auto text-light">
            At <strong>Soundify</strong>, we believe sound is more than
            just hearing — it’s an experience. From professional studio equipment
            to personal audio gear, we bring the world’s best brands and latest
            innovations to your fingertips.
          </p>
        <Link to="/about" className="btn btn-warning fw-bold px-4 py-2">
            Soundify
          </Link>
        </div>
      </section>

<section className="py-5 bg-dark text-light">
  <div className="container text-center">
    <h3 className="mb-4 fw-bold text-uppercase text-warning">Why Choose Us</h3>
    <p className="lead mb-5 text-light">
      We deliver premium-quality audio gear that blends innovation, style, and performance — ensuring your sound experience stays pure and powerful.
    </p>
    <div className="row">
      <div className="col-md-4 mb-4">
        <h5 className="text-warning">🎧 Premium Brands</h5>
        <p className='text-light'>We offer the latest headphones, speakers, and amps from trusted global manufacturers.</p>
      </div>
      <div className="col-md-4 mb-4">
        <h5 className="text-warning">⚡ Expert Guidance</h5>
        <p className='text-light'>Our specialists help you choose the perfect audio setup for your needs and budget.</p>
      </div>
      <div className="col-md-4 mb-4">
        <h5 className="text-warning">🚚 Fast & Secure Shipping</h5>
        <p className='text-light'>Enjoy reliable delivery across India with secure packaging and easy returns.</p>
      </div>
    </div>
  </div>
</section>



    <section className="py-5  text-light">
      <div className="container">
        <h3 className="text-center text-light fw-bold mb-5 text-uppercase">
          Elevating Everyday Listening
        </h3>

        <div className="row align-items-center">
          {/* Image Section */}
          <div className="col-md-6 mb-4" data-aos="fade-right">
            <img
              src={image7}
              alt="MOONDROP MOCA True Wireless Earbuds"
              className="img-fluid rounded-4 shadow-lg"
            />
          </div>

          {/* Details Section */}
          <div className="col-md-6" data-aos="fade-left">
            <h4 className="fw-bold text-light mb-3">
              MOONDROP MOCA True Wireless Earbuds
            </h4>

            <ul className="list-unstyled text-light mb-4">
              <li className="mb-2">
                <FaHeadphones className="text-warning me-2" />
                10mm TiN Dynamic Driver for rich, clear sound
              </li>
              <li className="mb-2">
                <MdNoiseAware className="text-danger me-2" />
                Hybrid ANC for effective noise cancellation
              </li>
              <li className="mb-2">
                <FaBolt className="text-warning me-2" />
                55ms low-latency Game/Music mode
              </li>
              <li className="mb-2">
                <FaBluetooth className="text-primary me-2" />
                Bluetooth 5.4 with LE Audio support
              </li>
              <li className="mb-2">
                <FaMobileAlt className="text-info me-2" />
                App support, touch controls & wireless charging
              </li>
            </ul>

            <button className="btn btn-warning fw-bold px-4 py-2">
              Order Now
            </button>
          </div>
        </div>
      </div>
    </section>
 

      {/* Testimonials */}
      <section className="container py-5">
        <div className="text-center mb-5" data-aos="fade-up">
          <h2 className="fw-bold text-uppercase text-warning">What Customers Say</h2>
          <p className="text-light">
            Hear from our happy audiophiles and creators around the world.
          </p>
        </div>

        <div className="row">
          {testimonials.map((review, index) => (
            <div className="col-md-4 mb-4" key={index} data-aos="fade-up">
              <div className="card bg-dark border-warning border-2 h-100 rounded-4 shadow">
                <div className="card-body text-center">
                  <i className="bi bi-quote fs-1 text-warning"></i>
                  <p className="mt-3 text-light">“{review.text}”</p>
                  <h6 className="fw-bold text-warning mt-3">— {review.name}</h6>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
<section className="py-5 bg-warning text-dark text-center">
  <div className="container">
    <h3 className="fw-bold text-uppercase text-light mb-3">Join the Audio Revolution</h3>
    <p className="lead mb-4">
      Sign up for product updates, exclusive offers, and audio tips from industry experts.
    </p>
    <form className="d-flex justify-content-center">
      <input
        type="email"
        placeholder="Enter your email"
        className="form-control w-50 me-2"
      />
      <button className="btn btn-dark">Subscribe</button>
    </form>
  </div>
</section>

      {/* Call-to-Action */}
      <section
        className="text-center bg-warning mt-5 mb-5 text-dark py-5"
        data-aos="zoom-in"
      >
        <h2 className="fw-bold text-uppercase mb-3">
          Ready to Upgrade Your Sound?
        </h2>
        <p className="mb-4">
          Discover the latest in audio innovation and bring studio-quality sound
          to your world.
        </p>
       <Link to="/contact" className="btn btn-warning fw-bold px-4 py-2">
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
  
  export default Home;
  