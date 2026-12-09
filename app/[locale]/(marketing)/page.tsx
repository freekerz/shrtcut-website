import { setRequestLocale } from "next-intl/server";

import Consultant from "@/components/home/Consultant";
import ContactForm from "@/components/home/ContactForm";
import Footer from "@/components/home/Footer";
import Header from "@/components/home/Header";
import Hero from "@/components/home/Hero";
import JsonLd from "@/components/home/JsonLd";
import Methode from "@/components/home/Methode";
import Offres from "@/components/home/Offres";
import References from "@/components/home/References";
import Securite from "@/components/home/Securite";
import { routing } from "@/i18n/routing";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <div className="min-h-screen bg-paper text-ink">
      <JsonLd locale={locale} />
      <Header />
      <main>
      <Hero />
      <Consultant />
      <References />
      <Offres />
      <Methode />
      <Securite />
      <ContactForm />
      </main>
      <Footer />
    </div>
  );
}
