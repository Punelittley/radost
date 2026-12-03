import PageShell from "../components/PageShell";
import ContactsBlock from "../components/ContactsBlock";

export default function ContactsPage() {
  return (
    <PageShell>
      <section className="page-title contact-page-title">
        <p>Контакты</p>
        <h1>
          Будем рады
          <br />
          <em>встрече с вами</em>
        </h1>
      </section>

      <section className="bg-[#ede5d8] px-6 py-16 sm:px-12 sm:py-24 lg:px-[7vw]">
        <ContactsBlock />
      </section>
    </PageShell>
  );
}
