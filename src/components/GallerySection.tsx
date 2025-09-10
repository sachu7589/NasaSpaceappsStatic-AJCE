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

        {/* Main Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {galleryImages.map((image, index) => (
            <div 
              key={index}
              className="gallery-item group cursor-pointer"
            >
              <div className="relative overflow-hidden rounded-lg">
                <img 
                  src={image.src}
                  alt={image.title}
                  className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-space-deep/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <h3 className="font-display text-xl font-bold text-space-white mb-2">
                    {image.title}
                  </h3>
                  <p className="text-space-gray text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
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
            <div className="text-4xl font-display font-bold text-accent-electric mb-2">1500+</div>
            <div className="text-space-gray">Participants</div>
          </div>
          <div className="text-center card-space p-6">
            <div className="text-4xl font-display font-bold text-primary-electric mb-2">300+</div>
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