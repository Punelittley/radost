import { type ReactNode } from "react";
import { Link } from "react-router";
import logoImage from "../assets/radost-logo.png";
import SiteHeader from "./SiteHeader";

export default function PageShell({ children }: { children: ReactNode }) {

  return (
    <main className="inner-page">
      <SiteHeader />
      {children}
      <footer className="page-footer">
        <img src={logoImage} alt="Радость" />
        <p>Массаж, который возвращает к себе</p>
        <div>
          <a href="tel:+79082409827">8 (908) 240-98-27</a>
          <a href="https://lk.amango.ru" target="_blank" rel="noopener noreferrer">
            Онлайн-запись
          </a>
          <Link to="/contacts">Контакты</Link>
        </div>
      </footer>
    </main>
  );
}
