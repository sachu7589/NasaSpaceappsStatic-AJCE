import { Button } from '@/components/ui/button';
import heroSpaceImage from '@/assets/hero-space.jpg';
import { Rocket, Calendar, Users } from 'lucide-react';

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroSpaceImage})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-space-deep/80 via-space-deep/60 to-space-deep/90" />
      
      {/* Floating Elements */}
      <div className="absolute top-20 left-10 float">
        <Rocket className="w-8 h-8 text-primary-electric opacity-60" />
      </div>
      <div className="absolute top-40 right-20 float-delayed">
        <Calendar className="w-6 h-6 text-accent-electric opacity-50" />
      </div>
      <div className="absolute bottom-40 left-20 float">
        <Users className="w-10 h-10 text-primary-glow opacity-40" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold mb-6 text-glow leading-tight">
            Welcome to{' '}
            <span className="text-accent-electric text-glow-accent">NASA Space Apps Challenge 2025</span>{' '}
            <span className="text-primary-electric">– Kanjirappally</span>
          </h1>
          
          <p className="text-xl md:text-2xl lg:text-3xl text-space-gray mb-12 max-w-4xl mx-auto leading-relaxed">
            Join the{' '}
            <span className="text-primary-electric font-semibold">world's largest space and science hackathon</span>{' '}
            on{' '}
            <span className="text-accent-electric font-semibold">October 4–5</span>{' '}
            at{' '}
            <span className="text-primary-electric font-semibold">Amal Jyothi College of Engineering</span>
          </p>
        </div>

        {/* CTA Button */}
        <div className="mb-16">
          <Button className="btn-hero text-2xl md:text-3xl px-16 py-6 h-auto">
            REGISTER NOW
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <div className="card-space p-6 pulse-glow">
            <div className="text-3xl md:text-4xl font-display font-bold text-accent-electric mb-2">
              48hrs
            </div>
            <div className="text-space-gray">Of Innovation</div>
          </div>
          <div className="card-space p-6 pulse-glow">
            <div className="text-3xl md:text-4xl font-display font-bold text-primary-electric mb-2">
              Global
            </div>
            <div className="text-space-gray">Collaboration</div>
          </div>
          <div className="card-space p-6 pulse-glow">
            <div className="text-3xl md:text-4xl font-display font-bold text-accent-electric mb-2">
              Space
            </div>
            <div className="text-space-gray">Solutions</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;