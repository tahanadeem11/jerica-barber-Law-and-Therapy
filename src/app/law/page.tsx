import type { Metadata } from "next";
import About from "@/components/About";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import HeroSlideshow from "@/components/HeroSlideshow";
import ScheduleReview from "@/components/ScheduleReview";
import Services from "@/components/Services";
import WhyChooseUs from "@/components/WhyChooseUs";
import SwitchBar from "@/components/umbrella/SwitchBar";

export const metadata: Metadata = {
  title: "The Law Office of Jerica Barber | New York & California Attorney",
  description:
    "Personalized legal services in immigration, family, estate planning, traffic, personal injury, business and criminal defense matters in New York and California.",
};

export default function LawPage() {
  return (
    <>
      <SwitchBar current="law" />
      <Header />
      <main>
        <HeroSlideshow />
        <About />
        <Services />
        <WhyChooseUs />
        <Faq />
        <ScheduleReview />
      </main>
      <Footer />
    </>
  );
}
