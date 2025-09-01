const SponsorsSection = () => {
  const sponsors = [
    { name: "NASA", logo: "🚀", tier: "Title Sponsor" },
    { name: "Space Foundation", logo: "🛰️", tier: "Platinum" },
    { name: "Microsoft", logo: "🔷", tier: "Gold" },
    { name: "Google Cloud", logo: "☁️", tier: "Gold" },
    { name: "Amazon Web Services", logo: "📡", tier: "Silver" },
    { name: "SpaceX", logo: "🌌", tier: "Silver" },
    { name: "Boeing", logo: "✈️", tier: "Bronze" },
    { name: "Lockheed Martin", logo: "🛸", tier: "Bronze" }
  ];

  const partners = [
    { name: "IEEE", logo: "⚡" },
    { name: "ACM", logo: "💻" },
    { name: "Local University", logo: "🎓" },
    { name: "Tech Hub", logo: "🏢" }
  ];

  const getTierColor = (tier: string) => {
    switch (tier) {
      case "Title Sponsor":
        return "text-accent-electric";
      case "Platinum":
        return "text-space-white";
      case "Gold":
        return "text-accent-electric";
      case "Silver":
        return "text-space-gray";
      case "Bronze":
        return "text-primary-electric";
      default:
        return "text-space-gray";
    }
  };

  return (
    <section className="py-24 px-4 relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-glow">
            Sponsors &{' '}
            <span className="text-primary-electric">Partners</span>
          </h2>
          <p className="text-xl md:text-2xl text-space-gray max-w-3xl mx-auto">
            Thank you to our amazing sponsors and partners who make this event possible
          </p>
        </div>

        {/* Main Sponsors */}
        <div className="mb-16">
          <h3 className="font-display text-2xl font-semibold text-center mb-12 text-accent-electric">
            Event Sponsors
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {sponsors.map((sponsor, index) => (
              <div 
                key={index}
                className="card-space p-8 text-center group hover:scale-105 transition-transform duration-300"
              >
                <div className="text-6xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {sponsor.logo}
                </div>
                <h4 className="font-display text-xl font-semibold text-space-white mb-2">
                  {sponsor.name}
                </h4>
                <p className={`text-sm font-medium ${getTierColor(sponsor.tier)}`}>
                  {sponsor.tier}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Partners */}
        <div className="mb-16">
          <h3 className="font-display text-2xl font-semibold text-center mb-12 text-primary-electric">
            Community Partners
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {partners.map((partner, index) => (
              <div 
                key={index}
                className="card-space p-6 text-center group hover:scale-105 transition-transform duration-300"
              >
                <div className="text-4xl mb-3 group-hover:scale-110 transition-transform duration-300">
                  {partner.logo}
                </div>
                <h4 className="font-semibold text-space-white">
                  {partner.name}
                </h4>
              </div>
            ))}
          </div>
        </div>

        {/* Sponsorship CTA */}
        <div className="card-space p-12 text-center bg-gradient-to-r from-primary-dark/20 to-accent-dark/20 border-primary-electric/30">
          <h3 className="font-display text-3xl font-bold text-primary-electric mb-6">
            Become a Sponsor
          </h3>
          <p className="text-xl text-space-gray mb-8 max-w-3xl mx-auto">
            Join us in supporting the next generation of space innovators. 
            Partner with NASA Space Apps Challenge to showcase your commitment to space exploration and innovation.
          </p>
          <button className="btn-electric">
            Learn About Sponsorship
          </button>
        </div>

        {/* Special Thanks */}
        <div className="mt-16 text-center">
          <p className="text-lg text-space-gray">
            Special thanks to all our volunteers, mentors, and judges who make this event extraordinary
          </p>
        </div>
      </div>
    </section>
  );
};

export default SponsorsSection;