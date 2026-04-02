import './Progress.css';

const Progress = () => {
  return (
    <section className="progress reveal" id="progress">
      {/* Wavy line SVG */}
      <svg className="progress-wavy-line" viewBox="0 0 900 260" fill="none" preserveAspectRatio="none">
        <path
          d="M0 120 C 170 20, 310 220, 470 140 C 640 50, 760 220, 900 120"
          stroke="#e8a0bf"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
        />
      </svg>

      <div className="progress-inner">
        <div className="progress-image-wrapper">
          <img
            src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=600&h=450&fit=crop"
            alt="Working on progress"
            className="progress-image"
            loading="lazy"
          />
          <div className="progress-triangle">
            <svg viewBox="0 0 70 70" fill="none">
              <polygon points="35,0 70,70 0,70" fill="#ffb6c1" opacity="0.8" />
            </svg>
          </div>
        </div>

        <div className="progress-content">
          <h2 className="progress-heading">
            <span className="highlight-green">See</span> how we can
            <br />
            help you progress
          </h2>
          <p className="progress-text">
            We add a layer of fearless insights and action that allows change
            makers to accelerate their progress in areas such as brand, design
            digital, comms and social research.
          </p>
          <a href="#services" className="progress-readmore">
            Read more <span className="progress-readmore-line"></span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Progress;
