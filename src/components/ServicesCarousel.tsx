import CardCarousel, { type CarouselCardItem } from "./CardCarousel";
import massageImg from "../assets/service-massage.jpg";
import manicureImg from "../assets/service-manicure.jpg";
import kinesioImg from "../assets/service-kinesio.jpg";

const carouselItems: CarouselCardItem[] = [
  {
    id: "massage",
    title: "Массажные практики",
    category: "Тело и восстановление",
    image: massageImg,
    imageAspect: "portrait",
    imagePosition: "top",
    features: [
      "Снятие мышечных зажимов, спазмов и усталости",
      "Индивидуальный подбор техник и интенсивности",
      "Классический, оздоровительный и лимфодренажный",
      "Сеансы 30, 60 и 90 минут",
    ],
    link: "/services?category=massage",
    linkLabel: "Прайс",
  },
  {
    id: "manicure",
    title: "Ногтевой сервис",
    category: "Эстетика и уход",
    image: manicureImg,
    imageAspect: "portrait",
    imagePosition: "center",
    features: [
      "Бережная аппаратная и комбинированная обработка",
      "Стойкое покрытие гель-лаком и укрепление",
      "Премиальные гипоаллергенные материалы",
      "Стерильный инструмент и чистота в каждом этапе",
    ],
    link: "/services?category=nails",
    linkLabel: "Прайс",
  },
  {
    id: "kinesio",
    title: "Кинезиотерапия",
    category: "Здоровая спина и суставы",
    image: kinesioImg,
    imageAspect: "portrait",
    imagePosition: "bottom",
    features: [
      "Занятия на специализированном тренажёре",
      "Персональная работа с сертифицированным инструктором",
      "Укрепление мышечного корсета и коррекция осанки",
      "Разовые тренировки и курсовые абонементы",
    ],
    link: "/services?category=bubnovsky",
    linkLabel: "Прайс",
  },
];

export default function ServicesCarousel() {
  return <CardCarousel items={carouselItems} />;
}
