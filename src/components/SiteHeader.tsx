import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router";
import logoImage from "../assets/radost-logo.png";
import SiteSearch from "./SiteSearch";

const links = [
  ["/about", "О нас"],
  ["/services", "Услуги"],
  ["/works", "Наши работы"],
  ["/offers", "Акции"],
  ["/contacts", "Контакты"],
];

export default function SiteHeader({ overlay = false }: { overlay?: boolean }) {
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const location = useLocation();

  // Закрывать меню при смене страницы
  useEffect(() => {
    setOpen(false);
    setSearchOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  // Блокировать скролл страницы, когда открыто мобильное меню
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Закрытие по Escape
  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    document.addEventListener("keydown", close);
    return () => document.removeEventListener("keydown", close);
  }, [open]);

  return (
    <>
      <div className="sticky top-0 z-40 border-b border-[#e5ddd0] bg-white/95 backdrop-blur-md">
      <header className="mx-auto flex min-h-20 w-full items-center justify-between px-5 text-[#29251f] sm:px-10 lg:min-h-24 lg:px-[5vw]">
        {/* Логотип (золотой) */}
        <Link
          to="/"
          className="shrink-0 rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9b7433]"
          aria-label="Радость — главная"
        >
          <span
            role="img"
            aria-label="Радость"
            className="block h-16 w-20 sm:h-20 sm:w-24 lg:w-28"
            style={{
              background: "linear-gradient(135deg, #c8a258 0%, #9b7433 100%)",
              maskImage: `url(${logoImage})`,
              WebkitMaskImage: `url(${logoImage})`,
              maskSize: "contain",
              WebkitMaskSize: "contain",
              maskRepeat: "no-repeat",
              WebkitMaskRepeat: "no-repeat",
              maskPosition: "center",
              WebkitMaskPosition: "center",
            }}
          />
        </Link>

        {/* Десктопная навигация */}
        <nav
          id="site-navigation"
          aria-label="Основная навигация"
          className="hidden items-center lg:flex lg:gap-8"
        >
          {links.map(([path, label]) => (
            <NavLink
              key={path}
              to={path}
              className={({ isActive }) =>
                `border-b-2 py-1 text-base transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9b7433] ${
                  isActive
                    ? "border-[#9b7433] text-[#29251f] font-medium"
                    : "border-transparent text-[#29251f]/80 hover:border-[#9b7433]/60 hover:text-[#29251f]"
                }`
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>

        {/* Правый блок: Поиск, Онлайн-запись и Меню */}
        <div className="flex items-center gap-1.5 sm:gap-3">
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            aria-label="Поиск по сайту"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#29251f]/20 bg-[#f7f2e9] text-[#29251f] transition-colors hover:bg-[#ede4d6] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9b7433] sm:h-11 sm:w-auto sm:gap-2 sm:px-4"
          >
            <svg
              className="h-4 w-4 shrink-0"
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
            <span className="hidden text-sm sm:inline">Поиск</span>
          </button>

          <a
            href="https://lk.amango.ru"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-10 items-center justify-center whitespace-nowrap rounded-full bg-[#29251f] px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition-all hover:bg-[#433c32] hover:scale-[1.02] sm:min-h-11 sm:px-5 sm:text-sm"
          >
            Онлайн-запись
          </a>

          {/* Кнопка бургер-меню (мобильные) */}
          <button
            ref={toggle}
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            aria-label={open ? "Закрыть меню" : "Открыть меню"}
            className="inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-full border border-[#29251f]/25 bg-[#f7f2e9] px-3 py-2 text-xs text-[#29251f] transition-colors hover:bg-[#ede4d6] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9b7433] sm:min-h-11 sm:gap-2 sm:px-4 sm:text-sm lg:hidden"
          >
            <span>Меню</span>
            <span className="relative flex h-3.5 w-3.5 flex-col justify-center gap-1" aria-hidden="true">
              <span className="block h-0.5 w-3.5 bg-[#29251f]" />
              <span className="block h-0.5 w-3.5 bg-[#29251f]" />
            </span>
          </button>
        </div>
      </header>
      </div>

      {/* Мобильное меню */}
      {open && (
        <div
          id="mobile-navigation"
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-[#24201a] text-white lg:hidden"
        >
          {/* Верхняя панель меню — точная копия хедера, чтобы ничего не прыгало */}
          <div className="border-b border-white/10">
            <div className="mx-auto flex min-h-20 w-full items-center justify-between px-5 sm:px-10">
              <Link
                to="/"
                onClick={() => setOpen(false)}
                className="shrink-0 rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                aria-label="Радость — главная"
              >
                <img
                  src={logoImage}
                  alt="Радость"
                  className="h-16 w-20 object-contain brightness-0 invert sm:h-20 sm:w-24"
                />
              </Link>

              <div className="flex items-center gap-2.5 sm:gap-3">
                <a
                  href="https://lk.amango.ru"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  className="inline-flex min-h-10 items-center justify-center rounded-full bg-[#f4ece1] px-4 py-2 text-xs font-semibold text-[#29251f] shadow-sm transition-all hover:bg-white sm:min-h-11 sm:px-5 sm:text-sm"
                >
                  Онлайн-запись
                </a>
                <button
                  onClick={() => setOpen(false)}
                  className="inline-flex min-h-10 shrink-0 items-center gap-2 rounded-full border border-white/40 bg-white/10 px-3.5 py-2 text-xs text-white transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:min-h-11 sm:px-4 sm:text-sm"
                  aria-label="Закрыть меню"
                >
                  <span>Закрыть</span>
                  <span className="text-sm leading-none" aria-hidden="true">✕</span>
                </button>
              </div>
            </div>
          </div>

          <div className="flex flex-1 flex-col justify-between p-5 sm:p-8">

          {/* Список ссылок */}
          <nav className="my-auto flex flex-col divide-y divide-white/10 py-2">
            {links.map(([path, label]) => (
              <NavLink
                key={path}
                to={path}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `flex py-3 text-lg font-medium tracking-wide transition-colors ${
                    isActive ? "text-[#e9d2af]" : "text-white/90 hover:text-white"
                  }`
                }
              >
                {label}
              </NavLink>
            ))}
          </nav>

          {/* Нижняя часть меню */}
          <div className="border-t border-white/15 pt-4">
            <a
              href="https://lk.amango.ru"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="flex min-h-12 w-full items-center justify-center rounded-full bg-[#eee4d2] px-6 text-sm font-semibold text-[#29251f] shadow-lg transition-transform hover:scale-[1.02]"
            >
              Онлайн-запись
            </a>

            <div className="mt-4 flex flex-col gap-1 text-center text-xs text-white/60">
              <span>г. Пермь, ул. Екатерининская, 165 · Пн–Пт 9–21, Сб 9–15</span>
              <div className="flex items-center justify-center gap-3 text-white/80">
                <a href="tel:+79082409827" className="hover:text-white">8 (908) 240-98-27</a>
                <span>·</span>
                <a href="tel:+79223042206" className="hover:text-white">+7 (922) 304-22-06</a>
              </div>
            </div>
          </div>
          </div>
        </div>
      )}

      <SiteSearch open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
