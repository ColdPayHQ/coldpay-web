import Nav from '@/components/sections/Nav';
import Hero from '@/components/sections/Hero';
import Problem from '@/components/sections/Problem';
import DLC from '@/components/sections/DLC';
import Coordinator from '@/components/sections/Coordinator';
import Fix from '@/components/sections/Fix';
import Steps from '@/components/sections/Steps';
import PayoutCharts from '@/components/sections/PayoutCharts';
import Integration from '@/components/sections/Integration';
import Trust from '@/components/sections/Trust';
import WhyNow from '@/components/sections/WhyNow';
import WinWin from '@/components/sections/WinWin';
import Status from '@/components/sections/Status';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/sections/Footer';

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Problem />
        <DLC />
        <Coordinator />
        <Fix />
        <Steps />
        <PayoutCharts />
        <Integration />
        <Trust />
        <WhyNow />
        <WinWin />
        <Status />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
