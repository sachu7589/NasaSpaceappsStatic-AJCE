import { Button } from '@/components/ui/button';
import heroSpaceImage from '@/assets/hero-space.jpg';
import { Rocket, Calendar, Users } from 'lucide-react';
import CountdownTimer from './CountdownTimer';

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
        <div className="mb-8">
          <Button className="btn-hero text-2xl md:text-3xl px-16 py-6 h-auto">
            REGISTER NOW
          </Button>
        </div>

        {/* Event Info */}
        <div className="text-center mb-6">
          <h3 className="text-xl md:text-2xl font-display font-bold text-glow mb-2">
            Event Starts In
          </h3>
          <p className="text-space-gray text-lg">
            October 4, 2025 • 10:00 AM
          </p>
        </div>

        {/* Countdown Timer */}
        <div className="mb-16">
          <CountdownTimer />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;