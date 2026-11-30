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
      {/* Список акций без рамок и блоков — в точной стилистике референса */}
      <div className="mx-auto max-w-3xl space-y-9 sm:space-y-12">
        {offersList.map((item) => (
          <div
            key={item.number}
            className="flex items-center gap-4 sm:gap-8"
          >
            {/* Огромная цифра санс-сериф в нежно-сиреневом пастельном цвете */}
            <span
              className="font-sans text-[92px] font-bold leading-[0.8] tracking-tighter text-[#e8d7ef] select-none shrink-0 w-28 sm:w-40 sm:text-[130px] md:text-[150px]"
              aria-hidden="true"
            >
              {item.number}
            </span>

            {/* Текст: жирный заголовок и описание */}
            <div className="flex flex-col justify-center">
              <h3 className="font-sans text-xl font-bold tracking-tight text-[#1c1815] sm:text-2xl md:text-3xl">
                {item.title}
              </h3>
              <p className="mt-2 font-sans text-base font-normal text-[#362f27] sm:text-lg md:text-xl">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Кнопка онлайн-записи */}
      <div className="mt-14 flex flex-wrap items-center justify-center gap-4">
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
