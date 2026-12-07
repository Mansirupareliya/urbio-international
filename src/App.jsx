import { useState } from 'react';
import Preloader from './components/Preloader';
import Header, { AnnouncementBar } from './components/Header';
import Hero from './components/Hero';
import { BestSellers } from './components/Shop';
import Film from './components/Film';
import { Process, Stats } from './components/Story';
import { Spotlight } from './components/Spotlight';
import { CustomerReviews } from './components/Reviews';
import { useReviews } from './hooks/useReviews';
import { useSiteMotion } from './hooks/useSiteMotion';
import { BackToTop, Badges, Footer, Gallery } from './components/Footer';
import { Contact } from './components/Contact';

export default function App() {
  const [filter, setFilter] = useState('All');
  const { reviews, addReview, lastId } = useReviews();
  useSiteMotion();

  return (
    <>
      <div className="scroll-progress" aria-hidden="true" />
      <Preloader />
      <AnnouncementBar />
      <Header />
      <main>
        <Hero />
        <BestSellers filter={filter} onFilter={setFilter} />
        <Film />
        <Process />
        <Spotlight />
        <Stats />
        <Gallery />
        <CustomerReviews reviews={reviews} lastId={lastId} onReview={addReview} />
        <Badges />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
