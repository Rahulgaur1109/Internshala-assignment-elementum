import './About.css';

const About = () => {
  return (
    <section className="about reveal" id="about">
      <div className="about-inner">
        <div className="about-content">
          <h2 className="about-heading">
            <span className="about-underline">Tomorrow</span> should
            <br />
            be better than <span className="highlight-green">today</span>
          </h2>
          <p className="about-text">
            We are a team of strategists, designers communicators, researchers.
            Together, we belive that progress only happens when you refuse
            to play things safe.
          </p>
          <a href="#services" className="about-readmore">
            Read more <span className="about-readmore-line"></span>
          </a>
        </div>

        <div className="about-image-wrapper">
          <img
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&h=450&fit=crop"
            alt="Team collaboration"
            className="about-image"
            loading="lazy"
          />
          <div className="about-triangle">
            <svg viewBox="0 0 80 80" fill="none">
              <polygon points="40,0 80,80 0,80" fill="#ef4444" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
