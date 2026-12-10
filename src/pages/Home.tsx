import { Link } from "react-router";
import heroImage from "../assets/spa-hero.png";
import logoImage from "../assets/radost-logo.png";
import teamAboutImg from "../assets/team-about.png";
import courseMassageImg from "../assets/course-massage.jpg";
import courseFaceImg from "../assets/course-face.jpg";
import productOilsImg from "../assets/product-oils.jpg";
import SiteHeader from "../components/SiteHeader";
import ServicesCarousel from "../components/ServicesCarousel";
import CardCarousel, { type CarouselCardItem } from "../components/CardCarousel";
import SpecialOffers from "../components/SpecialOffers";
import ContactsBlock from "../components/ContactsBlock";

const coursesItems: CarouselCardItem[] = [
  {
    id: "course-massage",
    title: "Массажное дело",
    category: "Обучение",
    image: courseMassageImg,
    features: [
      "Основы анатомии и мышечной системы",
      "Постановка рук и базовые техники классического массажа",
      "Практика на моделях под руководством преподавателя",
    ],
    ctaLabel: "Узнать о курсе",
  },
  {
    id: "course-face",
    title: "Массаж лица",
    category: "Обучение",
    image: courseFaceImg,
    features: [
      "Изучение схемы массажных линий и анатомии лица",
      "Скульптурные и лимфодренажные приёмы",
      "Индивидуальная отработка техники с постановкой рук",
    ],
    ctaLabel: "Узнать о курсе",
  },
];

const productsItems: CarouselCardItem[] = [
  {
    id: "product-oils",
    title: "Эфирные масла",
    category: "Для дома и ухода",
    image: productOilsImg,
    features: [
      "Натуральные эфирные и базовые масла dōTERRA",
      "Для ароматерапии, расслабления и домашнего ухода",
      "Поможем подобрать аромат и состав под ваш запрос",
    ],
    ctaLabel: "Узнать наличие",
  },
];

export default function Home() {
  return (
    <main>
      <SiteHeader />

      <section className="bg-[#24201a] px-5 pt-8 pb-12 text-white sm:px-10 sm:pt-12 sm:pb-16 lg:px-[5vw] lg:py-16" id="home">
        <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <p className="eyebrow light">Студия массажа и заботы о себе</p>
            <h1 className="mt-4 font-serif text-5xl leading-[0.95] sm:text-6xl lg:text-7xl">
              Тишина, в которой
              <br /> возвращается <em className="text-[#c5aa82]">радость</em>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
              Бережные массажные практики для лёгкости в теле, спокойствия внутри и вашего красивого самочувствия.
            </p>
            <div className="hero-actions mt-8">
              <a
                className="button button-light"
                href="https://lk.amango.ru"
                target="_blank"
                rel="noopener noreferrer"
              >
                Онлайн-запись
              </a>
              <button
                type="button"
                className="text-link light-link cursor-pointer bg-transparent"
                onClick={() => document.getElementById("services")?.scrollIntoView({ behavior: "smooth" })}
              >
                Выбрать ритуал
              </button>
              <button
                type="button"
                className="text-link light-link cursor-pointer bg-transparent"
                onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })}
              >
                О студии
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <img
              src={heroImage}
              alt="Мастер студии массажа «Радость»"
              className="mx-auto h-auto w-full max-w-md rounded-[28px] border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.45)] lg:max-w-full"
            />
          </div>
        </div>

        <div className="mx-auto mt-12 flex max-w-6xl flex-wrap items-center gap-4 border-t border-white/10 pt-6 text-xs uppercase tracking-[0.14em] text-white/60 sm:gap-6">
          <span>г. Пермь, ул. Екатерининская, 165</span>
          <span className="hidden h-px flex-1 bg-white/15 sm:block" />
          <span>Пн–Пт 9:00–21:00 · Сб 9:00–15:00</span>
        </div>
      </section>

      <section className="section bg-[#f3efe7] pb-0" id="about" style={{ paddingBottom: 0 }}>
        <div className="mx-auto max-w-4xl">
          <div className="intro-copy">
            <p className="eyebrow">О нас</p>
            <h2>
              Место, где можно отдохнуть <em>и восстановить силы.</em>
            </h2>
            <p className="large-copy">
              «Радость» — салон красоты и здоровья, где заботятся о вашей красоте, хорошем
              самочувствии и настроении. Здесь вас ждут профессиональный уход, уютная атмосфера и
              внимательное отношение к каждому гостю.
            </p>
          </div>
          <div className="mt-8 lg:mx-auto lg:mt-10 lg:max-w-3xl">
            <img
              src={teamAboutImg}
              alt="Команда салона красоты и здоровья «Радость»"
              className="block h-auto w-full"
            />
          </div>
        </div>
      </section>

      <section className="services section" id="services">
        <div className="section-heading">
          <div>
            <h2>Услуги</h2>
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

      <section className="services section" id="courses">
        <div className="section-heading">
          <div>
            <h2>Курсы</h2>
          </div>
          <p>
            Обучение массажным техникам и уходу за лицом с практикой и постановкой рук.
          </p>
        </div>

        <CardCarousel items={coursesItems} />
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

      <section className="services section" id="products">
        <div className="section-heading">
          <div>
            <h2>Товары</h2>
          </div>
          <p>
            Натуральные средства для домашнего ухода и ароматерапии.
          </p>
        </div>

        <CardCarousel items={productsItems} />
      </section>

      <section className="contact section" id="contacts">
        <div className="mb-12 text-center">
          <p className="eyebrow light">Будем рады встрече</p>
          <h2>
            Контакты <em>и как нас найти</em>
          </h2>
        </div>

        <ContactsBlock dark />

        <footer>
          <img src={logoImage} alt="Радость" />
          <p>Массаж, который возвращает к себе</p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="cursor-pointer bg-transparent text-inherit transition-opacity hover:opacity-80"
          >
            Наверх ↑
          </button>
        </footer>
      </section>
    </main>
  );
}
