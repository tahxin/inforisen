import { Header } from "@/components/layout/Header";
import { Hero } from "@/components/sections/Hero";
import { GrowthIntro } from "@/components/sections/GrowthIntro";
import { Stats } from "@/components/sections/Stats";
import { Services } from "@/components/sections/Services";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { PaymentMethods } from "@/components/sections/PaymentMethods";
import { FeatureGrid } from "@/components/sections/FeatureGrid";
import { Story } from "@/components/sections/Story";
import { Advantages } from "@/components/sections/Advantages";
import { Audience } from "@/components/sections/Audience";
import { Affiliate } from "@/components/sections/Affiliate";
import { Reviews } from "@/components/sections/Reviews";
import { Testimonials } from "@/components/sections/Testimonials";
import { Countries } from "@/components/sections/Countries";
import { Faq } from "@/components/sections/Faq";
import { Blogs } from "@/components/sections/Blogs";
import { PaymentStrip } from "@/components/sections/PaymentStrip";
import { Footer } from "@/components/layout/Footer";
import { SignupDialog } from "@/components/ui/SignupDialog";

export default function Home() {
  return (
    <div className="page-root">
      <Header />
      <main id="home">
        <div className="hero-block">
          <Hero />
          <GrowthIntro />
          <Stats />
        </div>
        <div className="section-stack">
          <Services />
          <HowItWorks />
          <PaymentMethods />
          <div className="advantages-group">
            <FeatureGrid variant="key-features-1" />
            <Story />
            <Advantages />
            <Audience />
            <Affiliate />
            <Reviews />
            <FeatureGrid variant="key-features-2" />
          </div>
          <Testimonials />
          <Countries />
          <Faq />
          <Blogs />
          <PaymentStrip />
          <Footer />
        </div>
      </main>
      <SignupDialog />
    </div>
  );
}
