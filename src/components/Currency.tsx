import bank from '../assets/images/bank.png';
import { useEffect, useState } from 'react';
import axios from 'axios';
const API_KEY = 'ae25b41b792e6e80336c9ac63f18e8bc';
const SOURCE = 'RUB';
const CURRENCIES = 'USD,EUR,CNY,CAD,CHF,SGD';
const BASE_URL = `https://api.exchangerate.host/live?access_key=${API_KEY}&source=${SOURCE}&currencies=${CURRENCIES}`;

const Currency = () => {
  const [rates, setRates] = useState<Record<string, number>>({});

  const currencies = ['USD', 'CNY', 'EUR', 'CAD', 'CHF', 'SGD'];

  useEffect(() => {
    const getCurrencies = async () => {
      try {
        const response = await axios.get(BASE_URL);
        setRates(response.data.quotes);
      } catch (err) {
        console.error(err);
      }
    };

    getCurrencies().catch(console.error);

    const interval = setInterval(getCurrencies, 900000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="currency">
      <article className="currency__widget">
        <h2 className="currency__title">Exchange rate in internet bank</h2>
        <h3 className="currency__subtitle">Currency</h3>
        <ul className="currency__list">
          {currencies.map((currency, index) => (
            <li className="currency__item" key={index}>
              {currency}:{'  '}
              {rates[`${SOURCE}${currency}`]
                ? (1 / rates[`${SOURCE}${currency}`]).toFixed(2)
                : '---'}
            </li>
          ))}
        </ul>
        <a href="#" className="currency__link">
          All courses
        </a>
        <img
          src={bank}
          alt=""
          className="currency__image"
          width={280}
          height={280}
          loading="lazy"
        />
      </article>
    </section>
  );
};

export default Currency;
