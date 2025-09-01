import { Button } from '@/components/ui/button';
import { ArrowRight, Mail, Users, Clock } from 'lucide-react';

const CTASection = () => {
  return (
    <section className="py-24 px-4 relative">
      <div className="max-w-6xl mx-auto">
        {/* Main CTA */}
        <div className="card-space p-16 text-center mb-16 bg-gradient-to-br from-primary-dark/30 to-accent-dark/30 border-primary-electric/50">
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-8 text-glow">
            Ready to{' '}
            <span className="text-accent-electric text-glow-accent">Launch</span>{' '}
            Your Ideas?
          </h2>
          
          <p className="text-xl md:text-2xl text-space-gray mb-12 max-w-4xl mx-auto leading-relaxed">
            Join thousands of innovators worldwide in solving space challenges. 
            Register now and be part of the future of space exploration.
          </p>

          <div className="space-y-6 md:space-y-0 md:space-x-6 md:flex md:justify-center md:items-center">
            <Button className="btn-hero text-2xl md:text-3xl px-16 py-6 h-auto animate-pulse hover:animate-none">
              REGISTER NOW
              <ArrowRight className="ml-4 w-8 h-8" />
            </Button>
            
            <Button className="btn-electric text-lg px-8 py-4 h-auto">
              Learn More
            </Button>
          </div>
        </div>

        {/* Contact Information */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="card-space p-8 text-center">
            <Mail className="w-8 h-8 text-primary-electric mx-auto mb-4" />
            <h3 className="font-display text-xl font-semibold mb-3 text-accent-electric">
              Contact Us
            </h3>
            <p className="text-space-gray mb-3">
              Have questions about the event?
            </p>
            <a 
              href="mailto:spaceapps2025@example.com" 
              className="text-primary-electric hover:text-primary-glow transition-colors"
            >
              spaceapps2025@example.com
            </a>
          </div>
          
          <div className="card-space p-8 text-center">
            <Users className="w-8 h-8 text-primary-electric mx-auto mb-4" />
            <h3 className="font-display text-xl font-semibold mb-3 text-accent-electric">
              Team Formation
            </h3>
            <p className="text-space-gray mb-3">
              Find teammates or form a team
            </p>
            <a 
              href="#" 
              className="text-primary-electric hover:text-primary-glow transition-colors"
            >
              Join Team Matching
            </a>
          </div>
          
          <div className="card-space p-8 text-center">
            <Clock className="w-8 h-8 text-primary-electric mx-auto mb-4" />
            <h3 className="font-display text-xl font-semibold mb-3 text-accent-electric">
              Stay Updated
            </h3>
            <p className="text-space-gray mb-3">
              Get event updates and announcements
            </p>
            <a 
              href="#" 
              className="text-primary-electric hover:text-primary-glow transition-colors"
            >
              Follow Our Updates
            </a>
          </div>
        </div>

        {/* Final Message */}
        <div className="text-center">
          <p className="text-lg text-space-gray mb-6">
            Registration closes on <span className="text-accent-electric font-semibold">September 30, 2025</span>
          </p>
          <p className="text-2xl font-display font-semibold text-primary-electric">
            Don't miss your chance to be part of space innovation!
          </p>
        </div>
      </div>
    </section>
  );
};

export default CTASection;