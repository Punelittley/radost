import PageShell from "../components/PageShell";
import SpecialOffers from "../components/SpecialOffers";

export default function OffersPage() {
  return (
    <PageShell>
      <section className="page-title">
        <p>Акции и скидки студии «Радость»</p>
        <h1>
          Больше поводов
          <br />
          <em>позаботиться о себе</em>
        </h1>
      </section>

      {/* Сетка акций со стилизованными крупными цифрами */}
      <section className="bg-[#ede4d6] px-6 py-16 sm:px-12 lg:px-[7vw] lg:py-24">
        <div className="mx-auto max-w-5xl">
          <div className="mb-12 text-center">
            <span className="text-xs uppercase tracking-widest text-[#725c3d]">Специальные предложения</span>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-5xl">
              Скидки <em>для наших гостей</em>
            </h2>
          </div>
          <SpecialOffers />
        </div>
      </section>

      {/* Подарочный сертификат */}
      <section className="bg-[#2a241e] px-6 py-20 text-white sm:px-12 lg:px-[7vw] lg:py-28">
        <div className="mx-auto max-w-4xl rounded-3xl border border-white/20 bg-gradient-to-br from-white/10 to-transparent p-8 sm:p-14 text-center">
          <span className="text-xs uppercase tracking-widest text-[#d8c5a4]">Особенный подарок</span>
          <h2 className="mt-4 font-serif text-4xl sm:text-5xl lg:text-6xl">
            Подарочный сертификат<br />
            <em>в студию «Радость»</em>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-[#c7bdae]">
            Дарите не просто вещи — дарите лёгкость, заботу и часы настоящего спокойствия. Сертификат можно оформить на любую сумму, сеанс массажа, абонемент или маникюр.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3 text-sm text-[#e6d6be]">
            <span className="rounded-full border border-white/20 px-4 py-1.5">Электронный или в крафтовом конверте</span>
            <span className="rounded-full border border-white/20 px-4 py-1.5">Срок действия — 6 месяцев</span>
            <span className="rounded-full border border-white/20 px-4 py-1.5">На любую услугу или сумму</span>
          </div>

          <div className="mt-10">
            <a
              href="https://lk.amango.ru"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center rounded-full bg-[#eee4d2] px-9 py-3.5 text-base font-semibold text-[#29251f] transition-transform hover:scale-105"
            >
              Заказать сертификат онлайн
            </a>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
