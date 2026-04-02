import './Footer.css';

const FOOTER_DATA = {
  company: {
    title: 'Company',
    links: [
      { label: 'Home', href: '#home' },
      { label: 'Studio', href: '#about' },
      { label: 'Service', href: '#services' },
      { label: 'Blog', href: '#blog' },
    ],
  },
  terms: {
    title: 'Terms & Policies',
    links: [
      { label: 'Privacy Policy', href: '#privacy' },
      { label: 'Terms & Conditions', href: '#terms' },
      { label: 'Explore', href: '#explore' },
      { label: 'Accessibility', href: '#accessibility' },
    ],
  },
  social: {
    title: 'Follow Us',
    links: [
      { label: 'Instagram', href: '#instagram' },
      { label: 'LinkedIn', href: '#linkedin' },
      { label: 'Youtube', href: '#youtube' },
      { label: 'Twitter', href: '#twitter' },
    ],
  },
};

const Footer = () => {
  return (
    <footer className="footer" id="footer">
      <div className="footer-inner">
        <div className="footer-grid">
          {/* Company */}
          <div className="footer-col" id="footer-company">
            <h4 className="footer-col-title">{FOOTER_DATA.company.title}</h4>
            <ul>
              {FOOTER_DATA.company.links.map((link) => (
                <li key={link.label}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Terms */}
          <div className="footer-col" id="footer-terms">
            <h4 className="footer-col-title">{FOOTER_DATA.terms.title}</h4>
            <ul>
              {FOOTER_DATA.terms.links.map((link) => (
                <li key={link.label}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Follow Us */}
          <div className="footer-col" id="footer-social">
            <h4 className="footer-col-title">{FOOTER_DATA.social.title}</h4>
            <ul>
              {FOOTER_DATA.social.links.map((link) => (
                <li key={link.label}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="footer-col" id="footer-contact">
            <h4 className="footer-col-title">Terms & Policies</h4>
            <div className="footer-contact-item">
              1499er Fulton ste, STE<br />
              2D Chicago, IL 63667.
            </div>
            <div className="footer-contact-item">
              <a href="tel:+12345679000">(123) 456/79000</a>
            </div>
            <div className="footer-contact-item">
              <a href="mailto:info@elementum.com">info@elementum.com</a>
            </div>
          </div>
        </div>

        <div className="footer-copyright">
          ©2023 Elementum. All rights reserved
        </div>
      </div>
    </footer>
  );
};

export default Footer;
