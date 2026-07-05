import { Navbar, Footer } from './components/layout';
import {
  Hero,
  Partners,
  About,
  Services,
  WhyChooseUs,
  VisionMission,
  ShipmentProcess,
  Statistics,
  Testimonials,
  CTA,
  Products,
  Gallery,
  VideoGallery,
} from './components/sections';

function App() {
  return (
    <div className="min-h-screen bg-brand-background font-sans antialiased">
      <Navbar />
      <main>
        <Hero />
        <Partners />
        <About />
        <Statistics />
        <Services />
        <WhyChooseUs />
        <VisionMission />
        <Products />
        <Gallery />
        <VideoGallery />
        <ShipmentProcess />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}

export default App;
