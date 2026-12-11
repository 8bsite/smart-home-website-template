import A from '@/components/sections/A';
import Navigation from '@/components/sections/Navigation';
import Opening from '@/components/sections/Opening';
import Systems from '@/components/sections/Systems';
import Houses from '@/components/sections/Houses';
import Scenes from '@/components/sections/Scenes';
import Process from '@/components/sections/Process';
import Care from '@/components/sections/Care';
import Plans from '@/components/sections/Plans';
import Stories from '@/components/sections/Stories';
import Faq from '@/components/sections/Faq';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/sections/Footer';
import Motion from '@/components/Motion';

export default function Page() {
  return (
    <>
      <A />
      <Navigation />
      <main id="main">
        <Opening />
        <Systems />
        <Houses />
        <Scenes />
        <Process />
        <Care />
        <Plans />
        <Stories />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
