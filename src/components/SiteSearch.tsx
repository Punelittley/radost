import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router";
import { servicesData } from "../data/services";
import { oilsItems } from "../data/oils";

type SearchResult = {
  id: string;
  title: string;
  subtitle: string;
  group: "Услуги" | "Курсы" | "Эфирные масла" | "Разделы";
  price?: string;
  to: string;
  scrollToId?: string;
  keywords: string;
};

const coursesSearchItems: SearchResult[] = [
  {
    id: "course-massage",
    title: "Курс «Массажное дело»",
    subtitle: "15 занятий по 3 часа · основы анатомии и практика на моделях",
    group: "Курсы",
    price: "75 000 ₽",
    to: "/",
    scrollToId: "courses",
    keywords: "обучение курсы массажное дело преподаватель модели анатомия",
  },
  {
    id: "course-classic",
    title: "Курс «Классический массаж»",
    subtitle: "10 занятий по 3 часа · 3 раза в неделю",
    group: "Курсы",
    price: "50 000 ₽",
    to: "/",
    scrollToId: "courses",
    keywords: "обучение курсы классический массаж постановка рук",
  },
  {
    id: "course-face",
    title: "Курс «Массаж лица»",
    subtitle: "6 занятий по 3 часа · схема массажных линий и анатомия лица",
    group: "Курсы",
    price: "30 000 ₽",
    to: "/",
    scrollToId: "courses",
    keywords: "обучение курсы массаж лица анатомия линии",
  },
  {
    id: "course-cupping",
    title: "Курс «Баночный массаж»",
    subtitle: "5 дней по 3 часа · вакуумная техника",
    group: "Курсы",
    price: "15 000 ₽",
    to: "/",
    scrollToId: "courses",
    keywords: "обучение курсы баночный вакуумный массаж",
  },
  {
    id: "course-honey",
    title: "Курс «Медовый массаж»",
    subtitle: "2 дня по 3 часа · бережная работа с мёдом",
    group: "Курсы",
    price: "10 000 ₽",
    to: "/",
    scrollToId: "courses",
    keywords: "обучение курсы медовый массаж мед мёд",
  },
  {
    id: "course-guasha",
    title: "Курс «Гуаша»",
    subtitle: "1 день · 3 часа · работа скребком Гуаша",
    group: "Курсы",
    price: "5 000 ₽",
    to: "/",
    scrollToId: "courses",
    keywords: "обучение курсы гуаша скребок лицо",
  },
];

const sectionsSearchItems: SearchResult[] = [
  {
    id: "sec-about",
    title: "О салоне «Радость»",
    subtitle: "Атмосфера, подход и забота о каждом госте",
    group: "Разделы",
    to: "/about",
    keywords: "о нас о салоне радость пермь",
  },
  {
    id: "sec-services",
    title: "Все услуги и прайс",
    subtitle: "Массаж тела, уход за лицом, кинезиотерапия, маникюр",
    group: "Разделы",
    to: "/services",
    keywords: "услуги прайс цены каталог процедуры",
  },
  {
    id: "sec-oils",
    title: "Товары: эфирные масла dōTERRA и вакуумные банки",
    subtitle: "Прайс на натуральные эфирные масла и массажные банки",
    group: "Разделы",
    to: "/oils",
    keywords: "товары эфирные масла дотерра doterra прайс ароматерапия банки вакуумные насос",
  },
  {
    id: "product-cups",
    title: "Вакуумные массажные банки",
    subtitle: "6 шт — 600 ₽ · 10 шт — 800 ₽ · 20 шт — 1 600 ₽ · Комплект 12 банок + насос — 950 ₽",
    group: "Разделы",
    price: "600 – 2 000 ₽",
    to: "/oils?category=cups",
    keywords: "товары банки вакуумные массажные насос 60мм 35мм 46мм 52мм 62мм комплект",
  },
  {
    id: "product-magnetic-cups",
    title: "Полный комплект: магнитные банки (12 шт)",
    subtitle: "12 магнитных акупунктурных банок в чехле с кремом и инструкцией",
    group: "Разделы",
    price: "2 650 ₽",
    to: "/oils?category=cups",
    keywords: "товары магнитные банки 12 шт комплект haci акупунктурные 2650",
  },
  {
    id: "product-pump",
    title: "Насос вакуумный для банок (большой размер)",
    subtitle: "Насос-пистолет обеспечивает комфортный уровень присасывания банок",
    group: "Разделы",
    price: "600 ₽",
    to: "/oils?category=cups",
    keywords: "товары насос пистолет вакуумный для банок большой размер 600",
  },
  {
    id: "product-pump-small",
    title: "Насос вакуумный для банок (маленький размер)",
    subtitle: "Компактный насос-пистолет для вакуумных банок",
    group: "Разделы",
    price: "400 ₽",
    to: "/oils?category=cups",
    keywords: "товары насос пистолет вакуумный для банок маленький размер 400",
  },
  {
    id: "product-guasha",
    title: "Гуаша из можжевельника",
    subtitle: "Натуральный деревянный скребок Гуаша для массажа лица и тела",
    group: "Разделы",
    price: "700 ₽",
    to: "/oils?category=guasha",
    keywords: "товары гуаша скребок можжевельник можжевельника дерево 700",
  },
  {
    id: "product-coconut-oil",
    title: "Кокосовое масло California Gold Nutrition (1,6 л)",
    subtitle: "Organic Extra Virgin Coconut Oil, холодный отжим",
    group: "Разделы",
    price: "5 000 ₽",
    to: "/oils?category=coconut",
    keywords: "товары кокосовое масло california gold nutrition coconut oil 1.6 1,6 5000",
  },
  {
    id: "sec-offers",
    title: "Акции и скидки",
    subtitle: "Знакомство с мастером -10%, Приведи друга, День рождения -15%",
    group: "Разделы",
    to: "/offers",
    keywords: "акции скидки предложения день рождения приведи друга фото отзыв",
  },
  {
    id: "sec-contacts",
    title: "Контакты и карта проезда",
    subtitle: "г. Пермь, ул. Екатерининская, 165 · Пн–Пт 9:00–21:00, Сб 9:00–15:00",
    group: "Разделы",
    to: "/contacts",
    keywords: "контакты адрес телефон екатерининская 165 график работы карта вк инстаграм",
  },
];

const quickSuggestions = [
  "Классический массаж",
  "Массаж лица",
  "Маникюр",
  "Бубновского",
  "Эфирные масла",
  "Обучение",
];

export default function SiteSearch({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  const allItems = useMemo<SearchResult[]>(() => {
    const serviceResults: SearchResult[] = servicesData.map((s) => ({
      id: `service-${s.slug}`,
      title: s.title,
      subtitle: `${s.categoryName} · ${s.shortDescription}`,
      group: "Услуги",
      price: s.primaryPrice,
      to: `/services/${s.slug}`,
      keywords: [
        s.title,
        s.categoryName,
        s.shortDescription,
        s.fullDescription,
        s.primaryPrice,
        ...s.durations.map((d) => `${d.duration} ${d.price}`),
      ]
        .join(" ")
        .toLowerCase(),
    }));

    const oilResults: SearchResult[] = oilsItems.map((oil) => ({
      id: oil.id,
      title: oil.title,
      subtitle: oil.features.slice(0, 2).join(" · "),
      group: "Эфирные масла",
      price: oil.price,
      to: "/oils",
      keywords: [oil.title, oil.category, oil.price ?? "", ...oil.features, "эфирные масла doterra дотерра"]
        .join(" ")
        .toLowerCase(),
    }));

    return [...serviceResults, ...coursesSearchItems, ...oilResults, ...sectionsSearchItems];
  }, []);

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return [];
    const tokens = normalized.split(/\s+/).filter(Boolean);
    return allItems.filter((item) => {
      const haystack = `${item.title} ${item.subtitle} ${item.keywords}`.toLowerCase();
      return tokens.every((token) => haystack.includes(token));
    });
  }, [allItems, query]);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 40);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    document.addEventListener("keydown", onKeyDown);

    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const handleSelect = (item: SearchResult) => {
    onClose();
    setQuery("");
    navigate(item.to);
    if (item.scrollToId) {
      window.setTimeout(() => {
        document.getElementById(item.scrollToId!)?.scrollIntoView({ behavior: "smooth" });
      }, 120);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Поиск по сайту"
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#24201a]/65 px-4 pt-16 backdrop-blur-sm sm:pt-24"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-[24px] border border-[#e5ddd0] bg-[#faf7f2] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Поле ввода */}
        <div className="flex items-center gap-3 border-b border-[#e5ddd0] bg-white px-4 py-3.5 sm:px-5 sm:py-4">
          <svg
            className="h-5 w-5 shrink-0 text-[#9b7433]"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="7" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>

          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Поиск услуг, курсов, эфирных масел..."
            className="w-full bg-transparent text-sm text-[#29251f] placeholder:text-[#29251f]/45 focus:outline-none sm:text-base"
          />

          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                inputRef.current?.focus();
              }}
              aria-label="Очистить поиск"
              className="rounded-full px-2 py-1 text-xs text-[#29251f]/55 transition-colors hover:bg-[#f3efe7] hover:text-[#29251f]"
            >
              Очистить
            </button>
          )}

          <button
            type="button"
            onClick={onClose}
            aria-label="Закрыть поиск"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#e5ddd0] text-sm text-[#29251f]/75 transition-colors hover:bg-[#f3efe7] hover:text-[#29251f]"
          >
            ✕
          </button>
        </div>

        {/* Результаты или подсказки */}
        <div className="max-h-[65vh] overflow-y-auto p-4 sm:p-5">
          {!query.trim() ? (
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#9b7433]">
                Популярные запросы
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {quickSuggestions.map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => setQuery(tag)}
                    className="rounded-full border border-[#dfd5c5] bg-white px-3.5 py-1.5 text-xs text-[#29251f] transition-colors hover:border-[#9b7433] hover:bg-[#f7f2e9] sm:text-sm"
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          ) : filtered.length === 0 ? (
            <div className="py-8 text-center">
              <p className="text-sm font-medium text-[#29251f]">
                По запросу «{query.trim()}» ничего не найдено
              </p>
              <p className="mt-1.5 text-xs text-[#29251f]/60">
                Попробуйте ввести: массаж, маникюр, Бубновского, курс или название масла
              </p>
            </div>
          ) : (
            <div className="flex flex-col gap-2">
              <p className="mb-1 text-[11px] font-medium uppercase tracking-[0.14em] text-[#29251f]/50">
                Найдено: {filtered.length}
              </p>
              {filtered.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item)}
                  className="flex w-full items-start justify-between gap-3 rounded-2xl border border-transparent bg-white p-3.5 text-left transition-all hover:border-[#dfd5c5] hover:bg-[#fcfaf6]"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-[#f3efe7] px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-[0.1em] text-[#8d6b34]">
                        {item.group}
                      </span>
                      <span className="font-serif text-base font-medium text-[#29251f] sm:text-lg">
                        {item.title}
                      </span>
                    </div>
                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#29251f]/65 sm:text-sm">
                      {item.subtitle}
                    </p>
                  </div>
                  {item.price && (
                    <span className="shrink-0 text-xs font-semibold text-[#9b7433] sm:text-sm">
                      {item.price}
                    </span>
                  )}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
