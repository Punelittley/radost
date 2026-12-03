interface OfferItem {
  number: string;
  title: string;
  description: string;
}

const offersList: OfferItem[] = [
  {
    number: "01",
    title: "Знакомство с мастером",
    description: "−10% на первое посещение",
  },
  {
    number: "02",
    title: "Приведи друга",
    description: "−10% каждому",
  },
  {
    number: "03",
    title: "Фото-Отзыв",
    description: "−5% на следующую процедуру",
  },
  {
    number: "04",
    title: "День рождения",
    description: "−15% за три дня до и после",
  },
];

export default function SpecialOffers() {
  return (
    <div className="w-full">
      {/* Список акций с точным наложением текста на огромные цифры, как на фото */}
      <div className="mx-auto max-w-2xl space-y-12 sm:space-y-16 md:space-y-20">
        {offersList.map((item) => (
          <div
            key={item.number}
            className="relative flex items-center"
          >
            {/* Огромные полупрозрачные цифры санс-сериф в мягком коричневом оттенке */}
            <span
              className="font-sans text-[125px] font-black leading-none tracking-tighter text-[#d9c7b2] select-none shrink-0 pointer-events-none sm:text-[170px] md:text-[195px]"
              aria-hidden="true"
            >
              {item.number}
            </span>

            {/* Текст, начинающийся поверх правой части цифры */}
            <div className="relative z-10 -ml-12 sm:-ml-20 md:-ml-24 flex-1">
              <h3 className="font-sans text-xl font-bold tracking-tight text-[#1c1815] sm:text-2xl md:text-3xl">
                {item.title}
              </h3>
              <p className="mt-2 font-sans text-base font-normal text-[#3b332b] sm:text-lg md:text-xl leading-snug">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Кнопка онлайн-записи */}
      <div className="mt-16 flex flex-wrap items-center justify-center gap-4">
        <a
          href="https://lk.amango.ru"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#29251f] px-9 text-sm font-semibold text-white shadow-md transition-all hover:bg-[#453e34] hover:scale-[1.02]"
        >
          Записаться по акции онлайн
        </a>
      </div>
    </div>
  );
}
