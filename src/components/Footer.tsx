import logo from '../assets/images/logo.png';

const Footer = () => {
  const links = [
    'About bank',
    'Ask a Question',
    'Quality of service',
    'Requisites',
    'Press center',
    'About bank career',
    'Investors',
    'Analytics',
    'Business and processes',
    'Compliance and business ethics',
  ];
  return (
    <footer className="footer">
      <div className="footer__contacts">
        <img
          src={logo}
          alt="logo"
          className="footer__logo"
          width={158}
          height={50}
          loading="lazy"
        />
        <div>
          <a href="tel:+74959842513" className="footer__phone-number">
            +7 (495) 984 25 13
          </a>
          <a href="mailto:info@neoflex.ru" className="footer__mail">
            info@neoflex.ru
          </a>
        </div>
      </div>
      <nav>
        <ul className="footer__list">
          {links.map((link, index) => (
            <li className="footer__item" key={index}>
              <a href="#" className="footer__link">
                {link}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <p className="footer__text">
        We use cookies to personalize our services and improve the user
        experience of our website. Cookies are small files containing
        information about previous visits to a website. If you do not want to
        use cookies, please change your browser settings
      </p>
    </footer>
  );
};

export default Footer;
