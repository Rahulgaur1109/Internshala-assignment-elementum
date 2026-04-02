import './Hero.css';

const TEAM_PHOTOS = [
  { src: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=300&h=300&fit=crop&crop=face', size: 'small', alt: 'Team member 1' },
  { src: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&h=300&fit=crop&crop=face', size: 'small', alt: 'Team member 2' },
  { src: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=300&h=300&fit=crop&crop=face', size: 'medium', alt: 'Team member 3' },
  { src: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face', size: 'medium', alt: 'Team member 4' },
  { src: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=300&h=300&fit=crop&crop=face', size: 'small', alt: 'Team member 5' },
  { src: 'https://images.unsplash.com/photo-1552058544-f2b08422138a?w=300&h=300&fit=crop&crop=face', size: 'medium', alt: 'Team member 6' },
  { src: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&h=300&fit=crop&crop=face', size: 'small', alt: 'Team member 7' },
];

const Hero = () => {
  return (
    <section className="hero" id="home">
      <div className="hero-inner">
        {/* Decorative shapes */}
        <svg className="hero-deco-purple" viewBox="0 0 50 60" fill="none">
          <path d="M25 0C40 10 50 30 40 50C30 60 10 55 5 40C0 25 10 -5 25 0Z" fill="#7c3aed" />
        </svg>

        <svg className="hero-deco-black-squiggle" viewBox="0 0 60 170" fill="none">
          <path d="M14 0C43 22 16 44 42 67C67 89 22 110 44 130C56 140 57 153 44 168" stroke="#222" strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M4 26C33 48 6 70 32 93C57 115 12 136 34 156" stroke="#ff7d7d" strokeWidth="3" fill="none" strokeLinecap="round" />
        </svg>

        {/* Main heading */}
        <h1 className="hero-heading">
          The <span className="highlight-yellow">thinkers</span> and doers were <span className="highlight-pink-blob">changing</span> the <span className="highlight-green">status</span> Quo with
        </h1>

        {/* Subtitle */}
        <p className="hero-subtitle">
          We are a team of strategists, designers communicators, researchers, Together,
          we belive that progress only highappens when you refuse to play things safe.
        </p>

        {/* Team photo grid */}
        <div className="hero-photos">
          {TEAM_PHOTOS.map((photo, photoIdx) => (
            <div className={`hero-photo-wrap p-${photoIdx + 1}`} key={photoIdx}>
              <img
                src={photo.src}
                alt={photo.alt}
                className={`hero-photo ${photo.size}`}
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
