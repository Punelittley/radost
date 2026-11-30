interface OfferItem {
  number: string;
  title: string;
  highlight: string;
  description: string;
}

const offersList: OfferItem[] = [
  {
    number: "01",
    title: "Знакомство с мастером",
    highlight: "−10%",
    description: "на первое посещение",
  },
  {
    number: "02",
    title: "Приведи друга",
    highlight: "−10%",
    description: "каждому",
  },
  {
    number: "03",
    title: "Фото-Отзыв",
    highlight: "−5%",
    description: "на следующую процедуру",
  },
  {
    number: "04",
    title: "День рождения",
    highlight: "−15%",
    description: "за три дня до и после",
  },
];

export default function SpecialOffers() {
  return (
    <div className="w-full">
      {/* Сетка акций с крупными цифрами в стиле референса */}
      <div className="grid gap-6 sm:grid-cols-2 lg:gap-8">
        {offersList.map((item) => (
          <div
            key={item.number}
            className="group relative flex items-center overflow-hidden rounded-[28px] border border-[#dcd1c2] bg-[#fbf8f2] p-6 shadow-[0_8px_24px_rgba(46,41,35,0.04)] transition-all hover:shadow-[0_12px_32px_rgba(46,41,35,0.08)] sm:p-8"
          >
            {/* Большая цифра на фоне/слева в нежном пастельном оттенке */}
            <span
              className="font-serif text-[84px] font-bold leading-none tracking-tight text-[#decde5] select-none shrink-0 w-24 sm:w-28 sm:text-[100px]"
              aria-hidden="true"
            >
              {item.number}
            </span>

            {/* Заголовок и описание скидки */}
            <div className="relative z-10 pl-2 sm:pl-4">
              <h3 className="font-sans text-xl font-bold tracking-tight text-[#29251f] sm:text-2xl">
                {item.title}
              </h3>
              <p className="mt-2 text-base font-medium text-[#4f4437] sm:text-lg">
                <span className="font-bold text-[#86517e]">{item.highlight}</span>{" "}
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Кнопка онлайн-записи с применением акции */}
      <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
        <a
          href="https://lk.amango.ru"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#29251f] px-8 text-sm font-semibold text-white shadow-md transition-all hover:bg-[#453e34] hover:scale-[1.02]"
        >
          Записаться по акции онлайн
        </a>
      </div>
    </div>
  );
}
