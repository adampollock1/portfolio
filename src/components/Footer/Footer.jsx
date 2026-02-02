import { FaGithub, FaLinkedin, FaTwitter, FaHeart } from 'react-icons/fa';
import { socialLinks, personalInfo } from '../../data/content';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialIconsData = [
    { icon: FaGithub, url: socialLinks.github, label: 'GitHub' },
    { icon: FaLinkedin, url: socialLinks.linkedin, label: 'LinkedIn' },
    { icon: FaTwitter, url: socialLinks.twitter, label: 'Twitter' },
  ];

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__content">
          <div className="footer__brand">
            <span className="footer__logo">Portfolio</span>
            <p className="footer__tagline">
              Building digital experiences with passion and precision.
            </p>
          </div>

          <div className="footer__social">
            {socialIconsData.map(({ icon: Icon, url, label }) => (
              <a
                key={label}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="footer__social-link"
                aria-label={label}
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>

        <div className="footer__bottom">
          <p className="footer__copyright">
            &copy; {currentYear} {personalInfo.name}. All rights reserved.
          </p>
          <p className="footer__made-with">
            Made with <FaHeart className="footer__heart" /> using React
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
