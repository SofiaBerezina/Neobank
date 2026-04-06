import SubscribeIcon from '../assets/icons/subscribe.svg?react';
import EmailIcon from '../assets/icons/email.svg?react';
import Button from './ui/Button.tsx';

const Support = () => {
  return (
    <section className="support">
      <h2 className="support__title">Support</h2>
      <p className="support__text">Subscribe Newsletter & get</p>
      <p className="support__text">Bank News</p>
      <form action="" className="support__form">
        <div>
          <EmailIcon className="support__icon" width={28} height={38} />
          <input
            type="email"
            name=""
            aria-label="email-input"
            className="support__input"
            placeholder="Your email"
          />
        </div>

        <Button
          className="support__subscribe-button"
          onClick={() => console.log('pressed')}
        >
          <SubscribeIcon className="support__icon" width={24} height={26} />
          Subscribe
        </Button>
      </form>
    </section>
  );
};

export default Support;
