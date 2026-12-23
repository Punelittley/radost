import { Link } from "react-router";
import PageShell from "../components/PageShell";
import { oilsItems } from "../data/oils";

export default function OilsPage() {
  return (
    <PageShell>
      <section className="page-title services-page-title">
        <p>Прайс-лист на эфирные масла dōTERRA</p>
        <h1>
          Эфирные масла
          <br />для <em>дома и ухода</em>
        </h1>
      </section>

      <section
        className="grid gap-6 bg-[#ede5d8] px-5 py-10 sm:grid-cols-2 sm:px-10 sm:py-16 lg:grid-cols-3 lg:px-[7vw] lg:py-20"
        aria-label="Прайс-лист эфирных масел"
      >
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
                  <h2 className="font-serif text-3xl leading-snug">{oil.title}</h2>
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
      </section>

      <section className="bg-[#ede5d8] px-5 pb-16 text-center sm:px-10">
        <Link
          to="/"
          className="inline-flex min-h-11 items-center rounded-full border border-[#8f7a5d] px-6 py-2 text-sm font-medium text-[#29251f] transition-colors hover:bg-[#29251f] hover:text-white"
        >
          Вернуться на главную
        </Link>
      </section>
    </PageShell>
  );
}
