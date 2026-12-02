import { useScrollReveal } from '../hooks/useScrollReveal';
import Hero from '../sections/Hero';
import Problem from '../sections/Problem';
import Quiz from '../sections/Quiz';
import AboutSahayak from '../sections/AboutSahayak';
import ServicesOverview from '../sections/ServicesOverview';
import Comparison from '../sections/Comparison';
import ComingSoonTeaser from '../sections/ComingSoonTeaser';

export default function Home() {
  const ref = useScrollReveal();
  return (
    <div ref={ref}>
      <Hero />
      <Problem />
      <Quiz />
      <AboutSahayak />
      <ServicesOverview />
      <Comparison />
      <ComingSoonTeaser />
    </div>
  );
}
