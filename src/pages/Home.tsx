import { Link } from "react-router";
import heroImage from "../assets/spa-hero.png";
import logoImage from "../assets/radost-logo.png";
import CareSections from "../components/CareSections";
import SiteHeader from "../components/SiteHeader";
import ServicesCarousel from "../components/ServicesCarousel";
import SpecialOffers from "../components/SpecialOffers";

const benefits = [
  [
    "01",
    "С заботой о вас",
    "Перед сеансом мы бережно уточняем запрос и подбираем подходящую технику.",
  ],
  [
    "02",
    "Опытные мастера",
    "Дипломированные специалисты, которые слышат тело и работают деликатно.",
  ],
  [
    "03",
    "Тихое пространство",
    "Тёплый свет, натуральные ароматы и никакой спешки — только ваш ритм.",
  ],
];

function Arrow() {
  return null;
}

export default function Home() {
  return (
    <main>
      <section className="hero" id="home" style={{ backgroundImage: `url(${heroImage})` }}>
        <div className="hero-shade" />
        <SiteHeader overlay />

        <div className="hero-content">
          <p className="eyebrow light">Студия массажа и заботы о себе</p>
          <h1>
            Тишина, в которой
            <br /> возвращается <em>радость</em>
          </h1>
          <p className="hero-copy">
            Бережные массажные практики для лёгкости в теле,
            <br /> спокойствия внутри и вашего красивого самочувствия.
          </p>
          <div className="hero-actions">
            <a
              className="button button-light"
              href="https://lk.amango.ru"
              target="_blank"
              rel="noopener noreferrer"
            >
              Онлайн-запись
            </a>
            <a className="text-link light-link" href="#services">
              Выбрать ритуал
            </a>
            <a className="text-link light-link" href="#about">
              О студии
            </a>
          </div>
        </div>
        <div className="hero-foot">
          <span>Студия массажа «Радость»</span>
          <span className="hero-foot-line" />
          <span>Скоро открытие</span>
        </div>
      </section>

      <section className="intro section" id="about">
        <div className="intro-copy">
          <p className="eyebrow">Место, где можно выдохнуть</p>
          <h2>
            Мы верим, что забота о теле —
            <br /> это не роскошь, а способ
            <br /> <em>вернуться к себе</em>
          </h2>
          <p className="large-copy">
            «Радость» — камерная студия массажа, созданная для вашего восстановления. Здесь нет
            случайных деталей: от мягкого света до прикосновений мастера всё помогает замедлиться и
            почувствовать себя.
          </p>
        </div>
        <div className="benefit-grid">
          {benefits.map(([number, title, text]) => (
            <article className="benefit-card" key={number}>
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="services section" id="services">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Ваше время для себя</p>
            <h2>
              Выберите свою <em>паузу</em>
            </h2>
          </div>
          <p>
            Каждый сеанс начинается с разговора. Мы подберём практику под ваш запрос и текущее
            состояние.
          </p>
        </div>
        
        <ServicesCarousel />

        <div style={{ marginTop: "40px", display: "flex", justifyContent: "center" }}>
          <Link
            to="/services"
            className="button button-dark"
            style={{ display: "inline-flex", alignItems: "center", gap: "12px", textDecoration: "none" }}
          >
            Весь прайс-лист студии (16 услуг)
          </Link>
        </div>
      </section>

      <section className="results section" id="results">
        <div className="results-head">
          <div>
            <p className="eyebrow light">Состояние и чувства</p>
            <h2>
              То, что остаётся <em>после</em>
            </h2>
          </div>
          <p>Лёгкость в теле. Мягкий взгляд. Спокойное дыхание.</p>
        </div>
        <div className="results-cards">
          <div className="result-card">
            <h3>Глубокое расслабление</h3>
            <p>Уходит накопленное напряжение в мышцах шеи, плеч и спины. Тело наполняется лёгкостью и свободой.</p>
          </div>
          <div className="result-card">
            <h3>Внутренняя тишина</h3>
            <p>Замедление ритма и мягкая атмосфера помогают отпустить тревожные мысли и восстановить душевный ресурс.</p>
          </div>
          <div className="result-card">
            <h3>Забота и тепло</h3>
            <p>Натуральные тёплые масла, бережные руки мастеров и внимание к каждой индивидуальной особенности.</p>
          </div>
        </div>
        <p className="result-quote">
          «После сеанса я впервые за долгое время почувствовала, что никуда не тороплюсь. И это
          ощущение осталось со мной».
          <span>— Гость студии «Радость»</span>
        </p>
      </section>

      <section className="offers section" id="offers">
        <div className="section-heading offers-heading">
          <div>
            <p className="eyebrow">Приятные поводы</p>
            <h2>
              Акции и <em>предложения</em>
            </h2>
          </div>
        </div>
        <SpecialOffers />
      </section>

      <CareSections />

      <section className="contact section" id="contacts">
        <div className="contact-intro text-center mx-auto max-w-2xl">
          <p className="eyebrow light">Будем рады встрече</p>
          <h2>
            Студия массажа <em>«Радость»</em>
          </h2>
          <p>
            Мы готовимся к открытию нашего камерного пространства. Скоро здесь появится точный адрес, телефон и возможность онлайн-записи на ритуалы.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href="https://lk.amango.ru"
              target="_blank"
              rel="noopener noreferrer"
              className="button button-light"
            >
              Онлайн-запись
            </a>
            <Link to="/services" className="button button-dark" style={{ border: "1px solid rgba(255,255,255,0.3)" }}>
              Посмотреть прайс-лист
            </Link>
          </div>
        </div>
        <footer>
          <img src={logoImage} alt="Радость" />
          <p>Массаж, который возвращает к себе</p>
          <a href="#home">Наверх ↑</a>
        </footer>
      </section>
    </main>
  );
}
