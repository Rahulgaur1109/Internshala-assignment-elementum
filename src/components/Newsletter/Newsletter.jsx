import './Newsletter.css';

const Newsletter = () => {
  return (
    <section className="newsletter reveal" id="newsletter">
      <div className="newsletter-inner">
        <div className="newsletter-card">
          <h2 className="newsletter-heading">
            Subscribe to<br />our newsletter
          </h2>
          <p className="newsletter-subtitle">
            To make your stay special and even more memorable
          </p>
          <a href="#subscribe" className="newsletter-btn" id="subscribe-btn">
            Subscribe Now
          </a>

          {/* Purple decorative shape */}
          <div className="newsletter-deco">
            <svg viewBox="0 0 100 120" fill="none">
              <path d="M50 0C80 20 100 50 90 80C80 110 40 120 20 100C0 80 10 40 30 20C40 10 45 5 50 0Z" fill="#7c3aed" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
