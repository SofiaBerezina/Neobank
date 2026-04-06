import Button from '../components/ui/Button.tsx';
import cardImage1 from '../assets/images/cardImage1.jpg';
import cardImage2 from '../assets/images/cardImage2.jpg';
import cardImage3 from '../assets/images/cardImage3.jpg';
import cardImage4 from '../assets/images/cardImage4.jpg';
import developer from '../assets/images/developer.png';
import FeatureIcon from '../assets/icons/feature.svg?react';
import Currency from '../components/Currency.tsx';
import map from '../assets/images/map.svg';
import Support from '../components/Support.tsx';

const Home = () => {
  const cardImages = [
    {
      alt: 'card-design-1',
      src: cardImage1,
    },
    {
      alt: 'card-design-2',
      src: cardImage2,
    },
    {
      alt: 'card-design-3',
      src: cardImage3,
    },
    {
      alt: 'card-design-4',
      src: cardImage4,
    },
  ];
  const features = [
    'Powerful online protection.',
    'Cashback without borders.',
    'Personal design',
    'Work anywhere in the world',
  ];
  return (
    <>
      <section className="choose-card">
        <div className="choose-card__left-container">
          <h1 className="choose-card__title">
            Choose the design you like and apply for card right now
          </h1>
          <Button
            onClick={() => console.log('pressed')}
            className="choose-card__button"
          >
            Choose the card
          </Button>
        </div>
        <div className="choose-card__right-container">
          {cardImages.map((img, index) => (
            <img
              src={img.src}
              alt={img.alt}
              className="choose-card__card-image"
              width={250}
              height={148.78}
              loading="lazy"
              key={index}
            />
          ))}
        </div>
      </section>
      <section className="features">
        <img
          src={developer}
          alt=""
          className="features__image"
          width={450}
          height={367.28}
          loading="lazy"
        />
        <article className="features__right-container">
          <h2 className="features__title">
            We Provide Many Features You Can Use
          </h2>
          <p className="features__text">
            You can explore the features that we provide with fun and have their
            own functions each feature
          </p>
          <ul className="features__list">
            {features.map((feature, index) => (
              <li className="features__item" key={index}>
                <FeatureIcon
                  className="features__icon"
                  width={20}
                  height={20}
                />
                {feature}
              </li>
            ))}
          </ul>
        </article>
      </section>
      <Currency />
      <section className="map">
        <h2 className="map__title">
          You can use our services anywhere in the world
        </h2>
        <p className="map__text">
          Withdraw and transfer money online through our application
        </p>
        <img
          src={map}
          alt="map"
          className="map__image"
          width={1060}
          height={538}
          loading="lazy"
        />
      </section>
      <Support />
    </>
  );
};
export default Home;
