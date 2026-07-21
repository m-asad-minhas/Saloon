import React, { useEffect, useState, useRef } from 'react';
import { Sparkles, Scissors, Droplets, MapPin, Phone, Mail, Star, MessageCircle } from 'lucide-react';
import './index.css';

// Intersection Observer Hook for scroll animations
function useIntersectionObserver(options = { threshold: 0.1 }) {
  const [elements, setElements] = useState([]);
  const [entries, setEntries] = useState([]);

  const observer = useRef(null);

  useEffect(() => {
    if (elements.length) {
      observer.current = new IntersectionObserver((observedEntries) => {
        setEntries(observedEntries);
      }, options);

      elements.forEach((el) => {
        if (el) observer.current.observe(el);
      });
    }

    return () => {
      if (observer.current) {
        observer.current.disconnect();
      }
    };
  }, [elements, options]);

  return [setElements, entries];
}

function FadeInSection({ children, delay = '' }) {
  const domRef = useRef();
  const [isVisible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => setVisible(entry.isIntersecting));
    }, { threshold: 0.1 });
    
    if (domRef.current) observer.observe(domRef.current);
    
    return () => {
      if (domRef.current) observer.unobserve(domRef.current);
    }
  }, []);

  return (
    <div
      className={`fade-in-section ${isVisible ? 'is-visible' : ''} ${delay}`}
      ref={domRef}
    >
      {children}
    </div>
  );
}


function App() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Top Bar */}
      <div className="top-bar">
        <div className="container top-bar-inner">
          <div className="top-bar-item">
            <MapPin size={14} />
            <span>123 Glamour Ave, New York, NY 10001</span>
          </div>
          <div className="top-bar-item" style={{gap: '1.5rem'}}>
            <span className="top-bar-item">
              <Mail size={14} />
              <a href="mailto:hello@lumieresalon.example.com">hello@lumieresalon.example.com</a>
            </span>
            <span className="top-bar-item">
              <Phone size={14} />
              <a href="tel:5550198472">555-019-8472</a>
            </span>
          </div>
        </div>
      </div>

      {/* Header */}
      <header className={scrolled ? 'scrolled' : ''}>
        <div className="container header-inner">
          <div className="logo">LUMIÈRE</div>
          <div className="nav-right">
            <nav className="nav-links">
              <a href="#home">Home</a>
              <a href="#about">About</a>
              <a href="#services">Services</a>
              <a href="#gallery">Gallery</a>
              <a href="#reviews">Reviews</a>
              <a href="#contact">Contact</a>
            </nav>
            <a href="tel:5550198472" className="btn btn-outline header-btn">
              <Phone size={14} style={{marginRight: '6px'}} />
              Call Now
            </a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section id="home" className="hero">
        <div className="hero-bg"></div>
        <div className="hero-overlay"></div>
        <div className="hero-container relative z-10">
          <div className="hero-content animate-fade-in">
            <span className="hero-subtitle">Premium Salon Experience</span>
            <h1 className="hero-title">Reveal Your <i>Inner</i> Radiance</h1>
            <p className="hero-desc">
              Experience the pinnacle of beauty and relaxation at Lumière. Our expert stylists and therapists are dedicated to elevating your natural beauty.
            </p>
            <button className="btn btn-primary delay-2">Book an Appointment</button>
          </div>
        </div>
      </section>

      {/* About Us */}
      <section id="about" className="section">
        <div className="container">
          <FadeInSection>
            <div className="about-grid">
              <div className="about-image">
                <img src="https://images.unsplash.com/photo-1522337660859-02fbefca4702?q=80&w=2000&auto=format&fit=crop" alt="Luxury Spa Interior" />
              </div>
              <div className="about-content">
                <h2 className="section-title" style={{textAlign: 'left', marginBottom: '1rem'}}>Our <span>Story</span></h2>
                <h3>Redefining Beauty Standards</h3>
                <p>Founded on the belief that beauty is an intricate balance of art and science, Lumière has been the premier destination for luxury grooming and relaxation. We believe in enhancing, not masking, your natural features.</p>
                <p>Our hand-selected team of international stylists and therapists undergo rigorous continuous training to bring you the latest innovations in hair, skin, and nail care.</p>
                <button className="btn btn-outline" style={{marginTop: '1rem'}}>Discover More</button>
              </div>
            </div>
          </FadeInSection>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="section" style={{backgroundColor: 'var(--color-surface)'}}>
        <div className="container">
          <FadeInSection>
            <h2 className="section-title">Our <span>Services</span></h2>
          </FadeInSection>
          <div className="services-grid">
            <FadeInSection delay="delay-1">
              <div className="service-card" style={{ backgroundImage: `linear-gradient(to bottom, rgba(18,18,18,0.7), rgba(18,18,18,0.9)), url('https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=1974&auto=format&fit=crop')`, backgroundSize: 'cover', backgroundPosition: 'center', border: '1px solid rgba(255,255,255,0.05)' }}>
                <Scissors size={40} strokeWidth={1} className="service-icon" />
                <h3>Hair Styling</h3>
                <p>Expert cuts, coloring, and treatments tailored to enhance your unique features and lifestyle.</p>
              </div>
            </FadeInSection>
            <FadeInSection delay="delay-2">
              <div className="service-card" style={{ backgroundImage: `linear-gradient(to bottom, rgba(18,18,18,0.7), rgba(18,18,18,0.9)), url('https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=2069&auto=format&fit=crop')`, backgroundSize: 'cover', backgroundPosition: 'center', border: '1px solid rgba(255,255,255,0.05)' }}>
                <Sparkles size={40} strokeWidth={1} className="service-icon" />
                <h3>Nail Care</h3>
                <p>Luxurious manicures and pedicures using premium products for lasting elegance and health.</p>
              </div>
            </FadeInSection>
            <FadeInSection delay="delay-3">
              <div className="service-card" style={{ backgroundImage: `linear-gradient(to bottom, rgba(18,18,18,0.7), rgba(18,18,18,0.9)), url('https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=2070&auto=format&fit=crop')`, backgroundSize: 'cover', backgroundPosition: 'center', border: '1px solid rgba(255,255,255,0.05)' }}>
                <Droplets size={40} strokeWidth={1} className="service-icon" />
                <h3>Spa & Skincare</h3>
                <p>Rejuvenating facials and body treatments designed to restore your skin's natural glow.</p>
              </div>
            </FadeInSection>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section id="gallery" className="section gallery">
        <div className="container">
          <FadeInSection>
            <h2 className="section-title">The <span>Gallery</span></h2>
          </FadeInSection>
          <div className="gallery-grid">
            <FadeInSection delay="delay-1">
              <div className="gallery-item">
                <img src="https://images.unsplash.com/photo-1595152772835-219674b2a8a6?q=80&w=2000&auto=format&fit=crop" alt="Hair styling" />
                <div className="gallery-overlay">
                  <span>Precision Hair Care</span>
                </div>
              </div>
            </FadeInSection>
            <FadeInSection delay="delay-2">
              <div className="gallery-item">
                <img src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=2070&auto=format&fit=crop" alt="Spa treatments" />
                <div className="gallery-overlay">
                  <span>Tranquility Spa</span>
                </div>
              </div>
            </FadeInSection>
            <FadeInSection delay="delay-3">
              <div className="gallery-item">
                <img src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=2069&auto=format&fit=crop" alt="Nail treatment" />
                <div className="gallery-overlay">
                  <span>Elegance Nails</span>
                </div>
              </div>
            </FadeInSection>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section id="reviews" className="section">
        <div className="container">
          <FadeInSection>
            <h2 className="section-title">Client <span>Testimonials</span></h2>
          </FadeInSection>
          <div className="reviews-grid">
            <FadeInSection delay="delay-1">
              <div className="review-card glass" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                <div className="review-stars">
                  <Star fill="#d4af37" size={18} />
                  <Star fill="#d4af37" size={18} />
                  <Star fill="#d4af37" size={18} />
                  <Star fill="#d4af37" size={18} />
                  <Star fill="#d4af37" size={18} />
                </div>
                <p className="review-text" style={{ flexGrow: 1 }}>"Absolutely the best salon experience I have ever had. The staff is attentive, and the atmosphere is pure luxury. I left feeling completely rejuvenated."</p>
                <div style={{ display: 'flex', alignItems: 'center', marginTop: '1rem' }}>
                  <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150&auto=format&fit=crop" alt="Sarah" style={{ width: '50px', height: '50px', borderRadius: '50%', objectFit: 'cover', marginRight: '1rem' }} />
                  <div className="review-author">Sarah Jenkins</div>
                </div>
              </div>
            </FadeInSection>
            <FadeInSection delay="delay-2">
              <div className="review-card glass" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                <div className="review-stars">
                  <Star fill="#d4af37" size={18} />
                  <Star fill="#d4af37" size={18} />
                  <Star fill="#d4af37" size={18} />
                  <Star fill="#d4af37" size={18} />
                  <Star fill="#d4af37" size={18} />
                </div>
                <p className="review-text" style={{ flexGrow: 1 }}>"The balayage technique used by my stylist was flawless. Lumière has certainly earned my loyalty. Highly recommended for anyone seeking top-tier hair care."</p>
                <div style={{ display: 'flex', alignItems: 'center', marginTop: '1rem' }}>
                  <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&auto=format&fit=crop" alt="Emily" style={{ width: '50px', height: '50px', borderRadius: '50%', objectFit: 'cover', marginRight: '1rem' }} />
                  <div className="review-author">Emily R.</div>
                </div>
              </div>
            </FadeInSection>
            <FadeInSection delay="delay-3">
              <div className="review-card glass" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                <div className="review-stars">
                  <Star fill="#d4af37" size={18} />
                  <Star fill="#d4af37" size={18} />
                  <Star fill="#d4af37" size={18} />
                  <Star fill="#d4af37" size={18} />
                  <Star fill="#d4af37" size={18} />
                </div>
                <p className="review-text" style={{ flexGrow: 1 }}>"From the moment you walk in, you are treated like royalty. The signature facial left my skin glowing for weeks. A true sanctuary in the city."</p>
                <div style={{ display: 'flex', alignItems: 'center', marginTop: '1rem' }}>
                  <img src="https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=150&auto=format&fit=crop" alt="Jessica" style={{ width: '50px', height: '50px', borderRadius: '50%', objectFit: 'cover', marginRight: '1rem' }} />
                  <div className="review-author">Jessica Martinez</div>
                </div>
              </div>
            </FadeInSection>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="section" style={{backgroundColor: 'var(--color-surface)'}}>
        <div className="container contact-grid">
          <FadeInSection>
            <div className="contact-info">
              <h2>Visit <span>Us</span></h2>
              <p>Step into our sanctuary of beauty. We recommend booking in advance to secure your preferred time.</p>
              
              <div className="info-item">
                <MapPin className="info-icon" size={24} />
                <div className="info-text">
                  <h4>Location</h4>
                  <p>123 Glamour Ave<br />New York, NY 10001</p>
                </div>
              </div>
              
              <div className="info-item">
                <Phone className="info-icon" size={24} />
                <div className="info-text">
                  <h4>Phone</h4>
                  <p>555-019-8472</p>
                </div>
              </div>

              <div className="info-item">
                <MessageCircle className="info-icon" size={24} />
                <div className="info-text">
                  <h4>WhatsApp</h4>
                  <p>+1 (555) 019-8473</p>
                </div>
              </div>
              
              <div className="info-item">
                <Mail className="info-icon" size={24} />
                <div className="info-text">
                  <h4>Email</h4>
                  <p>hello@lumieresalon.example.com</p>
                </div>
              </div>
            </div>
          </FadeInSection>
          
          <FadeInSection delay="delay-2">
            <div className="contact-form glass" style={{ padding: '3rem', borderRadius: '8px' }}>
              <h3 style={{ marginBottom: '2rem', fontSize: '1.75rem' }}>Send a Message</h3>
              <form onSubmit={(e) => e.preventDefault()}>
                <div style={{ marginBottom: '1.5rem' }}>
                  <input type="text" placeholder="Your Name" style={{ width: '100%', padding: '1rem', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', borderRadius: '4px', outline: 'none' }} />
                </div>
                <div style={{ marginBottom: '1.5rem' }}>
                  <input type="email" placeholder="Your Email" style={{ width: '100%', padding: '1rem', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', borderRadius: '4px', outline: 'none' }} />
                </div>
                <div style={{ marginBottom: '1.5rem' }}>
                  <textarea placeholder="Your Message" rows="4" style={{ width: '100%', padding: '1rem', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', borderRadius: '4px', outline: 'none', resize: 'vertical' }}></textarea>
                </div>
                <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Send Message</button>
              </form>
            </div>
          </FadeInSection>
        </div>
      </section>

      {/* WhatsApp Float */}
      <a href="#" className="whatsapp-float" target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
        <MessageCircle size={32} />
      </a>

      {/* Footer */}
      <footer>
        <div className="container">
          <div className="footer-grid">
            <div>
              <a href="#" className="footer-logo">LUMIÈRE</a>
              <p className="footer-desc">Experience the pinnacle of beauty and relaxation at our premier luxury salon.</p>
              <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                <a href="#" style={{ color: '#a0a0a0' }}>Instagram</a>
                <a href="#" style={{ color: '#a0a0a0' }}>Facebook</a>
                <a href="#" style={{ color: '#a0a0a0' }}>Twitter</a>
              </div>
            </div>
            
            <div>
              <h4 className="footer-heading">Quick Links</h4>
              <div className="footer-links">
                <a href="#home">Home</a>
                <a href="#about">About Us</a>
                <a href="#services">Our Services</a>
                <a href="#gallery">Gallery</a>
                <a href="#reviews">Testimonials</a>
                <a href="#contact">Contact Us</a>
              </div>
            </div>

            <div>
              <h4 className="footer-heading">Contact Information</h4>
              <div className="footer-contact-item">
                <MapPin size={18} />
                <span>123 Glamour Ave<br />New York, NY 10001</span>
              </div>
              <div className="footer-contact-item">
                <Phone size={18} />
                <span>555-019-8472</span>
              </div>
              <div className="footer-contact-item">
                <Mail size={18} />
                <span>hello@lumieresalon.example.com</span>
              </div>
            </div>
          </div>
          
          <div className="footer-bottom">
            <p>&copy; {new Date().getFullYear()} Lumière Salon. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </>
  );
}

export default App;
