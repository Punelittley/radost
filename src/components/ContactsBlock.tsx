export default function ContactsBlock({ dark = false }: { dark?: boolean }) {
  const cardBg = dark
    ? "border-white/15 bg-white/5 text-white"
    : "border-[#d3c5b2] bg-[#fbf8f2] text-[#29251f]";
  const labelClass = dark ? "text-[#c9b79c]" : "text-[#7a6952]";
  const subTextClass = dark ? "text-white/75" : "text-[#5c5345]";
  const linkHover = dark ? "hover:text-[#eedcc3]" : "hover:text-[#79603b]";
  const socialBtn = dark
    ? "border-white/25 bg-white/10 text-white hover:bg-white/20"
    : "border-[#bfae95] bg-[#f5ede0] text-[#29251f] hover:bg-[#ebe0ce]";

  return (
    <div className="mx-auto max-w-6xl">
      <div className="grid gap-8 lg:grid-cols-12 lg:items-stretch">
        {/* Левая колонка: адрес, телефоны, график и соцсети */}
        <div
          className={`flex flex-col justify-between rounded-[28px] border p-7 shadow-[0_8px_30px_rgba(0,0,0,0.06)] sm:p-10 lg:col-span-5 ${cardBg}`}
        >
          <div className="space-y-6">
            <div>
              <span className={`block text-xs uppercase tracking-widest ${labelClass}`}>
                Адрес
              </span>
              <p className="mt-1.5 font-serif text-2xl sm:text-3xl">
                г. Пермь, ул. Екатерининская, 165
              </p>
            </div>

            <div>
              <span className={`block text-xs uppercase tracking-widest ${labelClass}`}>
                Телефоны
              </span>
              <div className="mt-1.5 flex flex-col gap-1.5 text-lg font-medium sm:text-xl">
                <a href="tel:+79082409827" className={`transition-colors ${linkHover}`}>
                  8 (908) 240-98-27
                </a>
                <a href="tel:+79223042206" className={`transition-colors ${linkHover}`}>
                  +7 (922) 304-22-06
                </a>
              </div>
            </div>

            <div>
              <span className={`block text-xs uppercase tracking-widest ${labelClass}`}>
                График работы
              </span>
              <div className={`mt-1.5 space-y-1 text-base ${subTextClass}`}>
                <p>Пн–Пт: 9:00 – 21:00</p>
                <p>Сб: 9:00 – 15:00</p>
              </div>
            </div>

            <div>
              <span className={`block text-xs uppercase tracking-widest ${labelClass}`}>
                Социальные сети
              </span>
              <div className="mt-3 flex flex-wrap gap-3">
                <a
                  href="https://vk.ru/bs.massage_perm"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex min-h-10 items-center gap-2 rounded-full border px-5 py-2 text-sm font-medium transition-colors ${socialBtn}`}
                >
                  ВКонтакте
                </a>
                <a
                  href="https://www.instagram.com/bioslim_perm?gwpx=MWU4aTBva3BuaWw5OA=="
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex min-h-10 items-center gap-2 rounded-full border px-5 py-2 text-sm font-medium transition-colors ${socialBtn}`}
                >
                  Instagram
                </a>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-current/10">
            <a
              href="https://lk.amango.ru"
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex min-h-12 w-full items-center justify-center rounded-full px-6 text-sm font-semibold transition-all ${
                dark
                  ? "bg-[#eee4d2] text-[#29251f] hover:bg-white"
                  : "bg-[#29251f] text-white hover:bg-[#433c32]"
              }`}
            >
              Онлайн-запись
            </a>
          </div>
        </div>

        {/* Правая колонка: карта с геолокацией */}
        <div className="relative min-h-[340px] overflow-hidden rounded-[28px] border border-[#d3c5b2]/40 bg-[#e8dfd1] shadow-[0_8px_30px_rgba(0,0,0,0.08)] sm:min-h-[420px] lg:col-span-7">
          <iframe
            title="Карта проезда — ул. Екатерининская, 165, Пермь"
            src="https://yandex.ru/map-widget/v1/?text=%D0%9F%D0%B5%D1%80%D0%BC%D1%8C%2C%20%D1%83%D0%BB%D0%B8%D1%86%D0%B0%20%D0%95%D0%BA%D0%B0%D1%82%D0%B5%D1%80%D0%B8%D0%BD%D0%B8%D0%BD%D1%81%D0%BA%D0%B0%D1%8F%2C%20165&z=16"
            className="h-full min-h-[340px] w-full border-0 sm:min-h-[420px]"
            loading="lazy"
            allowFullScreen
          />
        </div>
      </div>
    </div>
  );
}
