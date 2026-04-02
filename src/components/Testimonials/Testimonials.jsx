import './Testimonials.css';

const FLOATING_PHOTOS = [
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=200&h=200&fit=crop&crop=face',
];

const Testimonials = () => {
  return (
    <section className="testimonials reveal" id="testimonials">
      <div className="testimonials-inner">
        <h2 className="testimonials-heading">
          <span className="highlight-green">What</span> our customer
          <br />
          says <span className="testimonials-underline">About Us</span>
        </h2>

        <div className="testimonials-layout">
          {/* Wavy line decoration */}
          <svg className="testimonials-wavy" viewBox="0 0 1200 200" fill="none" preserveAspectRatio="none">
            <path
              d="M0 100 C 200 20, 400 180, 600 100 C 800 20, 1000 180, 1200 100"
              stroke="#e8a0bf"
              strokeWidth="2"
              fill="none"
              strokeLinecap="round"
            />
          </svg>

          {/* Floating photos */}
          <div className="testimonials-photos">
            {FLOATING_PHOTOS.map((src, idx) => (
              <img
                key={idx}
                src={src}
                alt={`Customer ${idx + 1}`}
                className="testimonial-float-photo"
                loading="lazy"
              />
            ))}
          </div>

          {/* Quote card */}
          <div className="testimonial-quote-card">
            <span className="testimonial-quote-marks">"</span>
            <p className="testimonial-quote-text">
              Elementum delivered the site with in the timeline
              as they requested. In the end, the client found a 50%
              increase in traffic with in days since its launch. They
              also had an impressive ability to use technologies that
              the company hasn't used, which have also proved to
              be easy to use and reliable.
            </p>
            <span className="testimonial-quote-marks close">"</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
