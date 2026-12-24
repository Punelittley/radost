import { Link, useSearchParams } from "react-router";
import PageShell from "../components/PageShell";
import { oilsItems } from "../data/oils";
import productCupsImg from "../assets/product-cups.jpg";
import productPumpImg from "../assets/product-pump.jpg";
import productPumpSmallImg from "../assets/product-pump-small.jpg";
import productGuashaImg from "../assets/product-guasha.jpg";
import productCoconutImg from "../assets/product-coconut-oil.jpg";
import productMagneticCupsImg from "../assets/product-magnetic-cups.jpg";

type ProductCategory = "all" | "oils" | "cups" | "guasha" | "coconut";

const cupsPriceList = [
  {
    name: "Набор 6 шт",
    details: "Диаметр 60 мм",
    price: "600 ₽",
  },
  {
    name: "Набор 10 шт",
    details: "Диаметр 60 мм",
    price: "800 ₽",
  },
  {
    name: "Набор 20 шт",
    details: "Диаметр 60 мм",
    price: "1 600 ₽",
  },
  {
    name: "Полный комплект: 12 банок + насос",
    details: "35 мм — 2 шт, 46 мм — 2 шт, 52 мм — 2 шт, 60 мм — 2 шт, 62 мм — 2 шт",
    price: "950 ₽",
  },
];

const tabs: { id: ProductCategory; label: string }[] = [
  { id: "all", label: "Все товары" },
  { id: "oils", label: "Эфирные масла" },
  { id: "cups", label: "Вакуумные банки" },
  { id: "guasha", label: "Гуаша" },
  { id: "coconut", label: "Кокосовое масло" },
];

export default function OilsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const rawCategory = searchParams.get("category");
  const activeCategory: ProductCategory =
    rawCategory === "oils" ||
    rawCategory === "cups" ||
    rawCategory === "guasha" ||
    rawCategory === "coconut"
      ? rawCategory
      : "all";

  const handleSelectCategory = (id: ProductCategory) => {
    if (id === "all") {
      setSearchParams({});
    } else {
      setSearchParams({ category: id });
    }
  };

  const showCups = activeCategory === "all" || activeCategory === "cups";
  const showGuasha = activeCategory === "all" || activeCategory === "guasha";
  const showCoconut = activeCategory === "all" || activeCategory === "coconut";
  const showOils = activeCategory === "all" || activeCategory === "oils";

  return (
    <PageShell>
      <section className="page-title services-page-title">
        <p>Прайс-лист на товары салона «Радость»</p>
        <h1>
          Товары для
          <br />
          <em>дома и ухода</em>
        </h1>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => handleSelectCategory(tab.id)}
              className={`min-h-11 rounded-full px-5 py-2 text-sm font-medium transition-all ${
                activeCategory === tab.id
                  ? "bg-[#29251f] text-white shadow-sm"
                  : "border border-[#b9ab96] bg-[#fbf8f2] text-[#29251f] hover:border-[#29251f]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </section>

      <div className="bg-[#ede5d8] px-5 py-10 sm:px-10 sm:py-16 lg:px-[7vw] lg:py-20">
        {showCups && (
          <section id="cups" className={showOils ? "mb-16" : ""} aria-label="Прайс-лист на вакуумные банки">
            <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="font-serif text-3xl text-[#29251f] sm:text-4xl">
                Вакуумные массажные банки
              </h2>
              <span className="text-base font-semibold text-[#66543b] sm:text-lg">
                600 – 2 000 ₽
              </span>
            </div>

            <article className="grid overflow-hidden rounded-[24px] border border-[#cec1ad] bg-[#fbf8f2] text-[#2e2922] shadow-[0_4px_20px_rgba(46,41,35,0.06)] lg:grid-cols-12">
              <div className="p-4 sm:p-6 lg:col-span-5">
                <div className="overflow-hidden rounded-[18px] bg-[#e5dccf]">
                  <img
                    src={productCupsImg}
                    alt="Вакуумные массажные банки с усиленной стенкой"
                    className="aspect-square w-full object-cover"
                    loading="lazy"
                  />
                </div>
              </div>

              <div className="flex flex-col justify-between p-6 pt-2 lg:col-span-7 lg:p-8">
                <div>
                  <div className="flex flex-wrap gap-2">
                    <span className="rounded-full bg-[#f3efe7] px-3 py-1 text-xs font-medium text-[#594a35]">
                      Банки с усиленной стенкой
                    </span>
                    <span className="rounded-full bg-[#f3efe7] px-3 py-1 text-xs font-medium text-[#594a35]">
                      Широкая область применения
                    </span>
                    <span className="rounded-full bg-[#f3efe7] px-3 py-1 text-xs font-medium text-[#594a35]">
                      Большой ассортимент банок
                    </span>
                  </div>

                  <div className="mt-6 space-y-3 rounded-2xl bg-[#eee7da]/70 p-4 sm:p-5">
                    {cupsPriceList.map((item) => (
                      <div
                        key={item.name}
                        className="flex items-start justify-between gap-4 border-b border-[#dfd5c5] pb-3 last:border-b-0 last:pb-0"
                      >
                        <div>
                          <p className="text-sm font-semibold text-[#29251f] sm:text-base">
                            {item.name}
                          </p>
                          <p className="mt-0.5 text-xs leading-relaxed text-[#695d4d] sm:text-sm">
                            {item.details}
                          </p>
                        </div>
                        <strong className="shrink-0 text-sm font-semibold text-[#29251f] sm:text-base">
                          {item.price}
                        </strong>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6">
                  <a
                    href="https://lk.amango.ru"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-12 w-full items-center justify-center rounded-full bg-[#29251f] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#433c32]"
                  >
                    Узнать наличие
                  </a>
                </div>
              </div>
            </article>

            <article className="mt-6 grid overflow-hidden rounded-[24px] border border-[#cec1ad] bg-[#fbf8f2] text-[#2e2922] shadow-[0_4px_20px_rgba(46,41,35,0.06)] lg:grid-cols-12">
              <div className="p-4 sm:p-6 lg:col-span-5">
                <div className="overflow-hidden rounded-[18px] bg-white">
                  <img
                    src={productMagneticCupsImg}
                    alt="Полный комплект магнитные банки 12 шт"
                    className="aspect-square w-full object-contain p-2"
                    loading="lazy"
                  />
                </div>
              </div>

              <div className="flex flex-col justify-between p-6 pt-2 lg:col-span-7 lg:p-8">
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-3">
                    <h3 className="font-serif text-2xl text-[#29251f] sm:text-3xl">
                      Полный комплект: магнитные банки (12 шт)
                    </h3>
                    <strong className="shrink-0 text-xl font-semibold text-[#29251f]">
                      2 650 ₽
                    </strong>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[#5c5345] sm:text-base">
                    Набор из 12 магнитных акупунктурных вакуумных банок в удобной сумке на молнии для оздоровительного и точечного массажа.
                  </p>

                  <ul className="mt-4 space-y-2 text-sm text-[#5c5345]">
                    <li className="flex items-start gap-2.5">
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[#8f795c]" />
                      <span>12 магнитных банок в комплекте</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[#8f795c]" />
                      <span>Чехол для хранения, массажный крем и инструкция</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[#8f795c]" />
                      <span>Сочетание вакуумного и магнитного воздействия</span>
                    </li>
                  </ul>
                </div>

                <div className="mt-6">
                  <a
                    href="https://lk.amango.ru"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-12 w-full items-center justify-center rounded-full bg-[#29251f] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#433c32]"
                  >
                    Узнать наличие
                  </a>
                </div>
              </div>
            </article>

            <div className="mt-6 grid gap-6 md:grid-cols-2">
              <article className="flex flex-col justify-between overflow-hidden rounded-[24px] border border-[#cec1ad] bg-[#fbf8f2] text-[#2e2922] shadow-[0_4px_20px_rgba(46,41,35,0.06)]">
                <div>
                  <div className="p-4 sm:p-5">
                    <div className="overflow-hidden rounded-[18px] bg-[#e5dccf]">
                      <img
                        src={productPumpImg}
                        alt="Насос вакуумный для банок большой размер"
                        className="aspect-[3/4] w-full object-cover"
                        loading="lazy"
                      />
                    </div>
                  </div>

                  <div className="px-6 pb-4">
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="font-serif text-2xl text-[#29251f] sm:text-3xl">
                        Насос вакуумный для банок (большой размер)
                      </h3>
                      <strong className="shrink-0 text-lg font-semibold text-[#29251f]">
                        600 ₽
                      </strong>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-[#5c5345]">
                      Насос-пистолет большого размера обеспечивает комфортный и точный уровень присасывания вакуумных банок.
                    </p>
                  </div>
                </div>

                <div className="border-t border-[#dfd5c5] p-6 pt-4">
                  <a
                    href="https://lk.amango.ru"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-12 w-full items-center justify-center rounded-full bg-[#29251f] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#433c32]"
                  >
                    Узнать наличие
                  </a>
                </div>
              </article>

              <article className="flex flex-col justify-between overflow-hidden rounded-[24px] border border-[#cec1ad] bg-[#fbf8f2] text-[#2e2922] shadow-[0_4px_20px_rgba(46,41,35,0.06)]">
                <div>
                  <div className="p-4 sm:p-5">
                    <div className="overflow-hidden rounded-[18px] bg-[#e5dccf]">
                      <img
                        src={productPumpSmallImg}
                        alt="Насос вакуумный для банок маленький размер"
                        className="aspect-[3/4] w-full object-cover"
                        loading="lazy"
                      />
                    </div>
                  </div>

                  <div className="px-6 pb-4">
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="font-serif text-2xl text-[#29251f] sm:text-3xl">
                        Насос вакуумный для банок (маленький размер)
                      </h3>
                      <strong className="shrink-0 text-lg font-semibold text-[#29251f]">
                        400 ₽
                      </strong>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-[#5c5345]">
                      Компактный насос-пистолет обеспечивает комфортный уровень присасывания вакуумных банок.
                    </p>
                  </div>
                </div>

                <div className="border-t border-[#dfd5c5] p-6 pt-4">
                  <a
                    href="https://lk.amango.ru"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-12 w-full items-center justify-center rounded-full bg-[#29251f] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#433c32]"
                  >
                    Узнать наличие
                  </a>
                </div>
              </article>
            </div>
          </section>
        )}

        {showGuasha && (
          <section id="guasha" className={showOils ? "mb-16" : ""} aria-label="Гуаша из можжевельника">
            <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="font-serif text-3xl text-[#29251f] sm:text-4xl">
                Гуаша из можжевельника
              </h2>
              <span className="text-base font-semibold text-[#66543b] sm:text-lg">
                700 ₽
              </span>
            </div>

            <article className="grid overflow-hidden rounded-[24px] border border-[#cec1ad] bg-[#fbf8f2] text-[#2e2922] shadow-[0_4px_20px_rgba(46,41,35,0.06)] lg:grid-cols-12">
              <div className="p-4 sm:p-6 lg:col-span-5">
                <div className="overflow-hidden rounded-[18px] bg-[#e5dccf]">
                  <img
                    src={productGuashaImg}
                    alt="Гуаша из можжевельника"
                    className="aspect-[4/5] w-full object-cover"
                    loading="lazy"
                  />
                </div>
              </div>

              <div className="flex flex-col justify-between p-6 pt-2 lg:col-span-7 lg:p-8">
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-3">
                    <h3 className="font-serif text-2xl text-[#29251f] sm:text-3xl">
                      Скребок Гуаша из натурального можжевельника
                    </h3>
                    <strong className="shrink-0 text-xl font-semibold text-[#29251f]">
                      700 ₽
                    </strong>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[#5c5345] sm:text-base">
                    Натуральный деревянный скребок Гуаша из можжевельника для мягкого лимфодренажного и расслабляющего массажа лица, шеи и тела.
                  </p>

                  <ul className="mt-4 space-y-2 text-sm text-[#5c5345]">
                    <li className="flex items-start gap-2.5">
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[#8f795c]" />
                      <span>Натуральная древесина можжевельника с гладкой полировкой</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[#8f795c]" />
                      <span>Эргономичная форма повторяет контуры лица и тела</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[#8f795c]" />
                      <span>Подходит для регулярного домашнего ухода с маслами</span>
                    </li>
                  </ul>
                </div>

                <div className="mt-6">
                  <a
                    href="https://lk.amango.ru"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-12 w-full items-center justify-center rounded-full bg-[#29251f] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#433c32]"
                  >
                    Узнать наличие
                  </a>
                </div>
              </div>
            </article>
          </section>
        )}

        {showCoconut && (
          <section id="coconut" className={showOils ? "mb-16" : ""} aria-label="Кокосовое масло California Gold Nutrition">
            <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="font-serif text-3xl text-[#29251f] sm:text-4xl">
                Кокосовое масло California Gold Nutrition
              </h2>
              <span className="text-base font-semibold text-[#66543b] sm:text-lg">
                5 000 ₽
              </span>
            </div>

            <article className="grid overflow-hidden rounded-[24px] border border-[#cec1ad] bg-[#fbf8f2] text-[#2e2922] shadow-[0_4px_20px_rgba(46,41,35,0.06)] lg:grid-cols-12">
              <div className="p-4 sm:p-6 lg:col-span-5">
                <div className="overflow-hidden rounded-[18px] bg-white">
                  <img
                    src={productCoconutImg}
                    alt="Кокосовое масло California Gold Nutrition Coconut Oil 1,6 л"
                    className="aspect-square w-full object-contain p-2"
                    loading="lazy"
                  />
                </div>
              </div>

              <div className="flex flex-col justify-between p-6 pt-2 lg:col-span-7 lg:p-8">
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-3">
                    <h3 className="font-serif text-2xl text-[#29251f] sm:text-3xl">
                      California Gold Nutrition Organic Extra Virgin Coconut Oil (1,6 л)
                    </h3>
                    <strong className="shrink-0 text-xl font-semibold text-[#29251f]">
                      5 000 ₽
                    </strong>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[#5c5345] sm:text-base">
                    Органическое кокосовое масло первого холодного отжима. Подходит для массажа, глубокого питания кожи и волос, а также для ежедневного домашнего ухода.
                  </p>

                  <ul className="mt-4 space-y-2 text-sm text-[#5c5345]">
                    <li className="flex items-start gap-2.5">
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[#8f795c]" />
                      <span>Объём: 1,6 л (54 fl. oz.)</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[#8f795c]" />
                      <span>Органический продукт холодного отжима (USDA Organic)</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[#8f795c]" />
                      <span>Без ГМО, без гексана, без пестицидов</span>
                    </li>
                  </ul>
                </div>

                <div className="mt-6">
                  <a
                    href="https://lk.amango.ru"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-12 w-full items-center justify-center rounded-full bg-[#29251f] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#433c32]"
                  >
                    Узнать наличие
                  </a>
                </div>
              </div>
            </article>
          </section>
        )}

        {showOils && (
          <section id="oils" aria-label="Прайс-лист эфирных масел">
            <div className="mb-6">
              <h2 className="font-serif text-3xl text-[#29251f] sm:text-4xl">
                Эфирные масла dōTERRA
              </h2>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {oilsItems.map((oil) => (
                <article
                  key={oil.id}
                  className="flex flex-col justify-between overflow-hidden rounded-[24px] border border-[#cec1ad] bg-[#fbf8f2] text-[#2e2922] shadow-[0_4px_20px_rgba(46,41,35,0.06)]"
                >
                  <div>
                    <div className="relative overflow-hidden p-3 sm:p-4">
                      <div className="overflow-hidden rounded-[18px] bg-[#e5dccf]">
                        <img
                          src={oil.image}
                          alt={oil.title}
                          className="aspect-square w-full object-cover"
                          loading="lazy"
                        />
                      </div>
                      {oil.category && (
                        <span className="absolute top-6 left-6 rounded-full bg-[#fbf8f2]/95 px-3 py-1 text-xs font-medium text-[#594a35] backdrop-blur-sm">
                          {oil.category}
                        </span>
                      )}
                    </div>

                    <div className="px-6 pb-4">
                      <div className="flex items-baseline justify-between gap-2">
                        <h3 className="font-serif text-3xl leading-snug">{oil.title}</h3>
                        {oil.price && (
                          <strong className="shrink-0 text-lg font-semibold text-[#29251f]">
                            {oil.price}
                          </strong>
                        )}
                      </div>

                      {oil.features && oil.features.length > 0 && (
                        <ul className="mt-4 space-y-2 text-sm text-[#5c5345]">
                          {oil.features.map((feat, idx) => (
                            <li key={idx} className="flex items-start gap-2.5">
                              <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[#8f795c]" />
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>

                  <div className="border-t border-[#dfd5c5] p-6 pt-4">
                    <a
                      href="https://lk.amango.ru"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex min-h-12 w-full items-center justify-center rounded-full bg-[#29251f] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#433c32]"
                    >
                      Узнать наличие
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        <div className="mt-14 text-center">
          <Link
            to="/"
            className="inline-flex min-h-11 items-center rounded-full border border-[#8f7a5d] px-6 py-2 text-sm font-medium text-[#29251f] transition-colors hover:bg-[#29251f] hover:text-white"
          >
            Вернуться на главную
          </Link>
        </div>
      </div>
    </PageShell>
  );
}
