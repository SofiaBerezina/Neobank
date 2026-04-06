import { Link } from 'react-router-dom';
import Button from './ui/Button.tsx';

const Header = () => {
  const navlinks = [
    { text: 'Credit Card', linkTo: '/loan' },
    { text: 'Product', linkTo: '/' },
    { text: 'Account', linkTo: '/' },
    { text: 'Resources', linkTo: '/' },
  ];
  return (
    <header className="header">
      <Link to="/" className="header__logo">
        NeoBank
      </Link>
      <nav>
        <ul className="header__nav-list">
          {navlinks.map((link, index) => (
            <li className="header__nav-item" key={index}>
              <Link to={link.linkTo} className="header__nav-link">
                {link.text}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <Button onClick={() => console.log('pressed')} className="header__button">
        Online Bank
      </Button>
    </header>
  );
};
export default Header;
