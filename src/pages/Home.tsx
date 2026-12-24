import { Link } from "react-router";
import heroImage from "../assets/spa-hero.png";
import logoImage from "../assets/radost-logo.png";
import teamAboutImg from "../assets/eto.png";
import courseMassageImg from "../assets/course-massage.jpg";
import courseFaceImg from "../assets/course-face.jpg";
import classic60Img from "../assets/classic-60-massage.jpg";
import honeyFaceImg from "../assets/honey-face-massage.jpg";
import productOilsImg from "../assets/product-oils.jpg";
import productCupsImg from "../assets/product-cups.jpg";
import productGuashaImg from "../assets/product-guasha.jpg";
import productCoconutImg from "../assets/product-coconut-oil.jpg";
import productMagneticCupsImg from "../assets/product-magnetic-cups.jpg";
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
    price: "75 000 ₽",
    image: courseMassageImg,
    features: [
      "15 занятий по 3 часа",
      "Основы анатомии, мышечной системы и техник массажа",
      "Практика на моделях под руководством преподавателя",
    ],
    ctaLabel: "Узнать о курсе",
  },
  {
    id: "course-classic",
    title: "Классический массаж",
    category: "Обучение",
    price: "50 000 ₽",
    image: classic60Img,
    features: [
      "10 занятий по 3 часа",
      "График: 3 раза в неделю",
      "Постановка рук и практика классических приёмов",
    ],
    ctaLabel: "Узнать о курсе",
  },
  {
    id: "course-face",
    title: "Массаж лица",
    category: "Обучение",
    price: "30 000 ₽",
    image: courseFaceImg,
    features: [
      "6 занятий по 3 часа",
      "Изучение схемы массажных линий и анатомии лица",
      "Индивидуальная отработка техники с постановкой рук",
    ],
    ctaLabel: "Узнать о курсе",
  },
  {
    id: "course-cupping",
    title: "Баночный массаж",
    category: "Обучение",
    price: "15 000 ₽",
    image: courseMassageImg,
    features: [
      "5 дней по 3 часа",
      "Вакуумная техника и работа с проблемными зонами",
      "Практическая отработка на моделях",
    ],
    ctaLabel: "Узнать о курсе",
  },
  {
    id: "course-honey",
    title: "Медовый массаж",
    category: "Обучение",
    price: "10 000 ₽",
    image: honeyFaceImg,
    features: [
      "2 дня по 3 часа",
      "Техники бережной работы с мёдом",
      "Постановка рук и закрепление навыка",
    ],
    ctaLabel: "Узнать о курсе",
  },
  {
    id: "course-guasha",
    title: "Гуаша",
    category: "Обучение",
    price: "5 000 ₽",
    image: courseFaceImg,
    features: [
      "1 день · 3 часа",
      "Работа скребком Гуаша по массажным линиям",
      "Интенсивная практика за одно занятие",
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
    link: "/oils?category=oils",
    linkLabel: "Прайс",
  },
  {
    id: "product-cups",
    title: "Вакуумные банки",
    category: "Для массажа и дома",
    price: "600 – 2 000 ₽",
    image: productCupsImg,
    imageAspect: "square",
    features: [
      "Банки с усиленной стенкой и широкой областью применения",
      "Наборы по 6, 10 и 20 шт (диаметр 60 мм)",
      "Полный комплект: 12 банок разных размеров + насос",
    ],
    ctaLabel: "Узнать наличие",
    link: "/oils?category=cups",
    linkLabel: "Прайс",
  },
  {
    id: "product-magnetic-cups",
    title: "Магнитные банки (12 шт)",
    category: "Полный комплект",
    price: "2 650 ₽",
    image: productMagneticCupsImg,
    imageAspect: "square",
    features: [
      "Полный комплект: 12 магнитных акупунктурных банок",
      "Удобный чехол на молнии, крем и инструкция в наборе",
      "Для точечного и оздоровительного вакуумного массажа",
    ],
    ctaLabel: "Узнать наличие",
    link: "/oils?category=cups",
    linkLabel: "Прайс",
  },
  {
    id: "product-guasha",
    title: "Гуаша из можжевельника",
    category: "Для массажа и ухода",
    price: "700 ₽",
    image: productGuashaImg,
    imageAspect: "portrait",
    features: [
      "Натуральная древесина можжевельника с тёплой текстурой",
      "Для бережного массажа лица, шеи и тела",
      "Удобная анатомическая форма для домашнего ухода",
    ],
    ctaLabel: "Узнать наличие",
    link: "/oils?category=guasha",
    linkLabel: "Прайс",
  },
  {
    id: "product-coconut-oil",
    title: "Кокосовое масло California Gold Nutrition",
    category: "Органическое · 1,6 л",
    price: "5 000 ₽",
    image: productCoconutImg,
    imageAspect: "square",
    features: [
      "Organic Extra Virgin Coconut Oil, холодный отжим",
      "Большой объём: 1,6 л (54 fl. oz.)",
      "Без ГМО, гексана и пестицидов — для массажа и ухода",
    ],
    ctaLabel: "Узнать наличие",
    link: "/oils?category=coconut",
    linkLabel: "Прайс",
  },
];

export default function Home() {
  return (
    <main>
      <SiteHeader />

      <section className="relative overflow-hidden bg-[#24201a] text-white" id="home">
        {/* Фото на фоне текста в естественных пропорциях, без растягивания на весь экран */}
        <div className="relative mx-auto flex min-h-[540px] max-w-3xl flex-col sm:min-h-[600px]">
          <img
            src={heroImage}
            alt="Мастер салона массажа «Радость»"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(36,32,26,0.52) 0%, rgba(36,32,26,0.34) 45%, rgba(36,32,26,0.86) 100%)",
            }}
          />
          <div
            className="pointer-events-none absolute inset-y-0 left-0 hidden w-24 sm:block"
            style={{ background: "linear-gradient(90deg, #24201a 0%, transparent 100%)" }}
          />
          <div
            className="pointer-events-none absolute inset-y-0 right-0 hidden w-24 sm:block"
            style={{ background: "linear-gradient(270deg, #24201a 0%, transparent 100%)" }}
          />

          <div className="relative z-10 flex flex-1 flex-col justify-between px-5 pt-7 pb-10 sm:px-10 sm:pt-12 sm:pb-12">
            <div className="my-auto">
              <p className="eyebrow light">Салон массажа и заботы о себе</p>
              <h1 className="mt-3 font-serif text-4xl leading-[0.95] sm:text-6xl lg:text-7xl">
                Тишина, в которой
                <br /> возвращается <em className="text-[#c5aa82]">радость</em>
              </h1>
              <p className="mt-4 max-w-lg text-sm leading-relaxed text-white/90 sm:mt-6 sm:text-lg">
                Бережные массажные практики для лёгкости в теле, спокойствия внутри и вашего красивого самочувствия.
              </p>
              <div className="hero-actions mt-5 sm:mt-8">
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
                  О салоне
                </button>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-white/15 pt-4 text-[11px] font-medium uppercase tracking-[0.14em] text-white/90 sm:text-xs">
              <span>г. Пермь, ул. Екатерининская, 165</span>
              <span>Пн–Пт 9:00–21:00 · Сб 9:00–15:00</span>
            </div>
          </div>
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
              style={{
                maskImage: "linear-gradient(to bottom, black 0%, black 86%, transparent 100%)",
                WebkitMaskImage: "linear-gradient(to bottom, black 0%, black 86%, transparent 100%)",
              }}
            />
          </div>
        </div>
      </section>

      <section className="offers section" id="offers" style={{ paddingTop: "64px" }}>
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
            Весь прайс-лист салона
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
          <span>— Гость салона «Радость»</span>
        </p>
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
