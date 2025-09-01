import event1 from '@/assets/event-1.jpg';
import event2 from '@/assets/event-2.jpg';
import event3 from '@/assets/event-3.jpg';

const GallerySection = () => {
  const galleryImages = [
    {
      src: event1,
      title: "Collaborative Innovation",
      description: "Teams working together to solve space challenges"
    },
    {
      src: event2,
      title: "Project Presentations",
      description: "Participants showcasing their space solutions"
    },
    {
      src: event3,
      title: "Celebrating Success",
      description: "Winners and participants celebrating achievements"
    }
  ];

  return (
    <section className="py-24 px-4 relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-glow">
            Previous{' '}
            <span className="text-primary-electric">Event</span>{' '}
            Highlights
          </h2>
          <p className="text-xl md:text-2xl text-space-gray max-w-3xl mx-auto">
            Relive the excitement and innovation from our previous NASA Space Apps Challenge events
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {galleryImages.map((image, index) => (
            <div 
              key={index}
              className="card-space group overflow-hidden hover:shadow-[0_0_40px_rgba(255,215,0,0.3)] transition-all duration-500"
            >
              <img 
                src={image.src}
                alt={image.title}
                className="w-full h-64 object-cover transition-all duration-700 group-hover:scale-125 group-hover:brightness-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-space-deep/95 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-end transform translate-y-4 group-hover:translate-y-0">
                <div className="p-6 w-full">
                  <h3 className="font-display text-xl font-bold text-accent-electric mb-2 drop-shadow-[0_0_10px_rgba(255,215,0,0.5)]">
                    {image.title}
                  </h3>
                  <p className="text-space-gray">
                    {image.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="text-center card-space p-6">
            <div className="text-4xl font-display font-bold text-accent-electric mb-2">500+</div>
            <div className="text-space-gray">Participants</div>
          </div>
          <div className="text-center card-space p-6">
            <div className="text-4xl font-display font-bold text-primary-electric mb-2">50+</div>
            <div className="text-space-gray">Teams</div>
          </div>
          <div className="text-center card-space p-6">
            <div className="text-4xl font-display font-bold text-accent-electric mb-2">25+</div>
            <div className="text-space-gray">Challenges</div>
          </div>
          <div className="text-center card-space p-6">
            <div className="text-4xl font-display font-bold text-primary-electric mb-2">48hrs</div>
            <div className="text-space-gray">Innovation</div>
          </div>
        </div>

        {/* Testimonial */}
        <div className="mt-16 card-space p-12 text-center">
          <blockquote className="text-2xl md:text-3xl font-light text-space-white mb-6 italic">
            "The NASA Space Apps Challenge was an incredible experience. 
            The energy, innovation, and collaboration were truly inspiring."
          </blockquote>
          <cite className="text-accent-electric font-semibold">
            - Sarah Chen, 2024 Participant
          </cite>
        </div>
      </div>
    </section>
  );
};

export default GallerySection;