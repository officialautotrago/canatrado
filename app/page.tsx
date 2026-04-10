import Nav from '@/components/Nav';
import Hero from '@/components/Hero';
import Ticker from '@/components/Ticker';
import HowItWorks from '@/components/HowItWorks';
import Audience from '@/components/Audience';
import Categories from '@/components/Categories';
import WhyCanada from '@/components/WhyCanada';
import RegisterForms from '@/components/RegisterForms';
import PartnerSection from '@/components/PartnerSection';
import TrustSignals from '@/components/TrustSignals';
import FAQ from '@/components/FAQ';
import CTABanner from '@/components/CTABanner';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';

export default function Home() {
  return (
    <>
      <Nav />
      <Hero />
      <Ticker />
      <HowItWorks />
      <Audience />
      <Categories />
      <WhyCanada />
      <RegisterForms />
      <PartnerSection />
      <TrustSignals />
      <FAQ />
      <CTABanner />
      <Footer />
      <WhatsAppButton />
    </>
  );
}
