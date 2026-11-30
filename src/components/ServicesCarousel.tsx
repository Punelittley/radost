import { useRef, useState, useEffect } from "react";
import { Link } from "react-router";
import massageImg from "../assets/service-massage.jpg";
import manicureImg from "../assets/service-manicure.jpg";
import kinesioImg from "../assets/service-kinesio.jpg";

interface CarouselCard {
  id: string;
  title: string;
  category: string;
  image: string;
  features: string[];
  price: string;
  link: string;
}

const carouselItems: CarouselCard[] = [
  {
    id: "massage",
    title: "Массажные практики",
    category: "Тело и восстановление",
    image: massageImg,
    features: [
      "Снятие мышечных зажимов, спазмов и усталости",
      "Индивидуальный подбор техник и интенсивности",
      "Классический, оздоровительный и лимфодренажный",
      "Сеансы 30, 60 и 90 минут",
    ],
    price: "от 750 ₽",
    link: "/services",
  },
  {
    id: "manicure",
    title: "Ногтевой сервис",
    category: "Эстетика и уход",
    image: manicureImg,
    features: [
      "Бережная аппаратная и комбинированная обработка",
      "Стойкое покрытие гель-лаком и укрепление",
      "Премиальные гипоаллергенные материалы",
      "Стерильный инструмент и чистота в каждом этапе",
    ],
    price: "от 900 ₽",
    link: "/services",
  },
  {
    id: "kinesio",
    title: "Кинезиотерапия",
    category: "Здоровая спина и суставы",
    image: kinesioImg,
    features: [
      "Занятия на специализированном тренажёре",
      "Персональная работа с сертифицированным инструктором",
      "Укрепление мышечного корсета и коррекция осанки",
      "Разовые тренировки и курсовые абонементы",
    ],
    price: "от 1 800 ₽",
    link: "/services",
  },
];

export default function ServicesCarousel() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const scrollToIndex = (index: number) => {
    if (!containerRef.current) return;
    const cards = containerRef.current.children;
    if (cards[index]) {
      (cards[index] as HTMLElement).scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "center",
      });
      setCurrentIndex(index);
    }
  };

  const handleScroll = () => {
    if (!containerRef.current) return;
    const container = containerRef.current;
    const cardWidth = container.children[0]?.clientWidth || 300;
    const scrollLeft = container.scrollLeft;
    const newIndex = Math.round(scrollLeft / (cardWidth + 20));
    if (newIndex >= 0 && newIndex < carouselItems.length) {
      setCurrentIndex(newIndex);
    }
  };

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    el.addEventListener("scroll", handleScroll, { passive: true });
    return () => el.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="relative w-full">
      {/* Кнопки навигации стрелками (для десктопа и планшета) */}
      <div className="mb-6 hidden items-center justify-end gap-3 sm:flex">
        <button
          onClick={() => scrollToIndex(Math.max(0, currentIndex - 1))}
          disabled={currentIndex === 0}
          aria-label="Предыдущая услуга"
          className="grid size-12 place-items-center rounded-full border border-[#bfae99] bg-[#fbf8f2] text-[#29251f] shadow-sm transition-all duration-300 hover:border-[#29251f] hover:bg-[#29251f] hover:text-white active:scale-95 disabled:pointer-events-none disabled:opacity-25"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M19 12H5" />
            <path d="M12 19l-7-7 7-7" />
          </svg>
        </button>
        <button
          onClick={() => scrollToIndex(Math.min(carouselItems.length - 1, currentIndex + 1))}
          disabled={currentIndex === carouselItems.length - 1}
          aria-label="Следующая услуга"
          className="grid size-12 place-items-center rounded-full border border-[#bfae99] bg-[#fbf8f2] text-[#29251f] shadow-sm transition-all duration-300 hover:border-[#29251f] hover:bg-[#29251f] hover:text-white active:scale-95 disabled:pointer-events-none disabled:opacity-25"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M5 12h14" />
            <path d="M12 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      {/* Горизонтальная лента карусели */}
      <div
        ref={containerRef}
        className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-6 pt-2 scrollbar-none sm:-mx-10 sm:gap-6 sm:px-10 lg:mx-0 lg:px-0"
        style={{
          scrollbarWidth: "none",
          msOverflowStyle: "none",
          WebkitOverflowScrolling: "touch",
        }}
      >
        {carouselItems.map((item, index) => (
          <article
            key={item.id}
            className="flex w-[82vw] shrink-0 snap-center flex-col justify-between overflow-hidden rounded-[28px] border border-[#d8cdbd] bg-[#fbf8f2] shadow-[0_10px_30px_rgba(46,41,35,0.06)] transition-all sm:w-[360px] md:w-[380px] lg:w-[calc(33.333%-16px)]"
          >
            <div>
              {/* Фотография направления */}
              <div className="relative overflow-hidden p-3 sm:p-4">
                <div className="overflow-hidden rounded-[20px] bg-[#d5c9b6]">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="aspect-[4/3] w-full object-cover transition-transform duration-500 hover:scale-[1.02]"
                    loading="lazy"
                  />
                </div>
                <span className="absolute top-6 left-6 rounded-full bg-[#fbf8f2]/95 px-3 py-1 text-xs font-medium text-[#5c4f3d] backdrop-blur-sm">
                  {item.category}
                </span>
              </div>

              {/* Текстовая информация */}
              <div className="px-5 pb-4 pt-1 sm:px-6">
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-serif text-2xl text-[#29251f] sm:text-3xl">
                    {item.title}
                  </h3>
                  <span className="shrink-0 text-sm font-semibold text-[#66543b]">
                    {item.price}
                  </span>
                </div>

                {/* Список особенностей */}
                <ul className="mt-4 space-y-2.5 text-xs text-[#594e3f] sm:text-sm">
                  {item.features.map((feat, i) => (
                    <li key={i} className="flex items-start gap-2.5 leading-relaxed">
                      <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-[#8f795c]" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Кнопки действий */}
            <div className="border-t border-[#e5dacb] p-5 pt-4 sm:px-6">
              <div className="flex items-center gap-3">
                <a
                  href="https://lk.amango.ru"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-11 flex-1 items-center justify-center rounded-full bg-[#29251f] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#453e34] sm:text-sm"
                >
                  Онлайн-запись
                </a>
                <Link
                  to={item.link}
                  className="inline-flex min-h-11 items-center justify-center rounded-full border border-[#8e7b62] px-4 text-xs font-medium text-[#29251f] transition-colors hover:bg-[#f0e7d8] sm:text-sm"
                >
                  Прайс
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Индикаторы-точки для мобильных */}
      <div className="mt-2 flex items-center justify-center gap-2 sm:hidden">
        {carouselItems.map((_, i) => (
          <button
            key={i}
            onClick={() => scrollToIndex(i)}
            aria-label={`Перейти к слайду ${i + 1}`}
            className={`h-2 rounded-full transition-all ${
              currentIndex === i ? "w-6 bg-[#29251f]" : "w-2 bg-[#bdae9c]"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
