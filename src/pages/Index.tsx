import StarField from '@/components/StarField';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import TimelineSection from '@/components/TimelineSection';
import GallerySection from '@/components/GallerySection';
import SponsorsSection from '@/components/SponsorsSection';
import CTASection from '@/components/CTASection';

const Index = () => {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      {/* Animated Star Field Background */}
      <StarField />
      
      {/* Main Content */}
      <main className="relative z-10">
        <HeroSection />
        <AboutSection />
        <TimelineSection />
        <GallerySection />
        <SponsorsSection />
        <CTASection />
      </main>
      
      {/* Footer */}
      <footer className="relative z-10 py-12 px-4 border-t border-space-border">
        <div className="max-w-7xl mx-auto text-center">
          <div className="mb-8">
            <h3 className="font-display text-2xl font-bold text-primary-electric mb-4">
              NASA Space Apps Challenge 2025 – Kanjirappally
            </h3>
            <p className="text-space-gray max-w-2xl mx-auto">
              Join the world's largest space and science hackathon at Amal Jyothi College of Engineering. 
              Collaborate to solve real-world problems using NASA's open data.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <h4 className="font-semibold text-accent-electric mb-3">Event</h4>
              <p className="text-space-gray">October 4–5, 2025</p>
              <p className="text-space-gray">Amal Jyothi College of Engineering</p>
              <p className="text-space-gray">Kanjirappally, Kerala</p>
            </div>
            <div>
              <h4 className="font-semibold text-accent-electric mb-3">Connect</h4>
              <p className="text-space-gray">spaceapps.kanjirappally@example.com</p>
              <p className="text-space-gray">@SpaceAppsKanjirappally</p>
              <p className="text-space-gray">#SpaceAppsKanjirappally</p>
            </div>
            <div>
              <h4 className="font-semibold text-accent-electric mb-3">Partners</h4>
              <p className="text-space-gray">NASA</p>
              <p className="text-space-gray">Amal Jyothi College of Engineering</p>
              <p className="text-space-gray">Local Tech Community</p>
            </div>
          </div>
          
          <div className="pt-8 border-t border-space-border">
            <p className="text-space-gray">
              © 2025 NASA Space Apps Challenge – Kanjirappally. All rights reserved. 
              Made with ❤️ for space innovation at Amal Jyothi College of Engineering.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;