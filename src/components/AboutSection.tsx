import { Satellite, Globe, Lightbulb, Trophy } from 'lucide-react';

const AboutSection = () => {
  const features = [
    {
      icon: <Satellite className="w-8 h-8" />,
      title: "Space Innovation",
      description: "Tackle real NASA challenges using space data and cutting-edge technology."
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: "Global Community",
      description: "Connect with innovators worldwide in the largest space-focused hackathon."
    },
    {
      icon: <Lightbulb className="w-8 h-8" />,
      title: "Creative Solutions",
      description: "Transform complex space problems into innovative, impactful solutions."
    },
    {
      icon: <Trophy className="w-8 h-8" />,
      title: "Win Amazing Prizes",
      description: "Compete for prizes and recognition from NASA and industry partners."
    }
  ];

  return (
    <section className="py-24 px-4 relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-glow">
            About the{' '}
            <span className="text-primary-electric">Event</span>
          </h2>
          <p className="text-xl md:text-2xl text-space-gray max-w-4xl mx-auto leading-relaxed">
            We're thrilled to invite you to the Kanjirappally edition of NASA Space Apps Challenge 2025! 
            Students, developers, designers, entrepreneurs, and space enthusiasts can collaborate to 
            solve real-world problems using NASA's open data.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="card-space text-center group"
            >
              <div className="text-primary-electric mb-6 flex justify-center group-hover:scale-110 transition-transform duration-300">
                {feature.icon}
              </div>
              <h3 className="font-display text-xl font-semibold mb-4 text-accent-electric">
                {feature.title}
              </h3>
              <p className="text-space-gray leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-20 card-space p-12 text-center">
          <h3 className="font-display text-3xl font-bold mb-6 text-primary-electric">
            Why Participate?
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-lg">
            <div>
              <div className="text-accent-electric font-semibold mb-2">Learn & Grow</div>
              <p className="text-space-gray">
                Enhance your skills while working on real space challenges
              </p>
            </div>
            <div>
              <div className="text-accent-electric font-semibold mb-2">Network</div>
              <p className="text-space-gray">
                Connect with like-minded innovators from around the world
              </p>
            </div>
            <div>
              <div className="text-accent-electric font-semibold mb-2">Impact</div>
              <p className="text-space-gray">
                Create solutions that could help humanity explore space
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;