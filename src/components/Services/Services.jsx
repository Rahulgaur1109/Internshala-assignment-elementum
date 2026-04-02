import './Services.css';

const SERVICES = [
  {
    label: 'Office of multiple\ninterest content',
    title: 'Collaborative & partnership',
    hasDeco: false,
  },
  {
    label: 'The hanger US Air force\ndigital experimental',
    title: 'We talk about our weight',
    hasDeco: false,
  },
  {
    label: 'Delta faucet content,\nsocial, digital',
    title: 'Piloting digital confidence',
    hasDeco: true,
    // decoSrc: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&h=100&fit=crop&crop=face',
  },
];

const Services = () => {
  return (
    <section className="services reveal" id="services">
      <div className="services-inner">
        <h2 className="services-heading">
          What we <span className="highlight-green">can</span><br />
          <span className="services-underline">offer</span> you!
        </h2>

        <div className="services-list">
          {SERVICES.map((service, idx) => (
            <div className="service-row" key={idx} id={`service-row-${idx}`}>
              <div className="service-row-left">
                <p className="service-row-label">
                  {service.label.split('\n').map((line, i) => (
                    <span key={i}>
                      {line}
                      {i === 0 && <br />}
                    </span>
                  ))}
                </p>
              </div>
              <div className="service-row-center">
                <span className="service-row-title">{service.title}</span>
                {service.hasDeco && (
                  <div className="service-row-deco">
                    {/* <img src={service.decoSrc} alt="Decorative" loading="lazy" /> */}
                  </div>
                )}
              </div>
              <span className="service-row-arrow">→</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
