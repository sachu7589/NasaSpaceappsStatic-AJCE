import { Clock, Coffee, Code, Trophy, Zap } from 'lucide-react';

const TimelineSection = () => {
  const timelineEvents = [
    {
      day: "Day 1 - October 4",
      events: [
        {
          time: "9:00 AM",
          title: "Registration & Check-in",
          description: "Welcome coffee and team formation",
          icon: <Coffee className="w-5 h-5" />
        },
        {
          time: "10:00 AM",
          title: "Opening Ceremony",
          description: "Challenge presentation and keynote speakers",
          icon: <Zap className="w-5 h-5" />
        },
        {
          time: "11:00 AM",
          title: "Hacking Begins",
          description: "Start working on your space solutions",
          icon: <Code className="w-5 h-5" />
        },
        {
          time: "1:00 PM",
          title: "Lunch Break",
          description: "Networking lunch and mentorship",
          icon: <Coffee className="w-5 h-5" />
        },
        {
          time: "2:00 PM - 11:59 PM",
          title: "Continuous Hacking",
          description: "Build, iterate, and innovate",
          icon: <Code className="w-5 h-5" />
        }
      ]
    },
    {
      day: "Day 2 - October 5",
      events: [
        {
          time: "9:00 AM",
          title: "Final Sprint",
          description: "Last push to complete your projects",
          icon: <Code className="w-5 h-5" />
        },
        {
          time: "12:00 PM",
          title: "Submission Deadline",
          description: "Submit your final solutions",
          icon: <Clock className="w-5 h-5" />
        },
        {
          time: "1:00 PM",
          title: "Project Presentations",
          description: "Pitch your solutions to judges",
          icon: <Zap className="w-5 h-5" />
        },
        {
          time: "4:00 PM",
          title: "Awards Ceremony",
          description: "Celebrate winners and achievements",
          icon: <Trophy className="w-5 h-5" />
        },
        {
          time: "5:00 PM",
          title: "Closing & Networking",
          description: "Final thoughts and future connections",
          icon: <Coffee className="w-5 h-5" />
        }
      ]
    }
  ];

  return (
    <section className="py-24 px-4 relative">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-glow">
            Event{' '}
            <span className="text-accent-electric">Overview</span>
          </h2>
          <p className="text-xl md:text-2xl text-space-gray max-w-3xl mx-auto">
            48 hours of intensive innovation, collaboration, and space exploration
          </p>
        </div>

        {/* Event Details Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="card-space p-8 text-center group hover:shadow-[0_0_30px_rgba(59,130,246,0.3)] transition-all duration-500 hover:-translate-y-2">
            <div className="text-3xl md:text-4xl font-display font-bold text-primary-electric mb-4 drop-shadow-[0_0_15px_rgba(59,130,246,0.5)]">
              Dates
            </div>
            <p className="text-space-gray text-lg">October 4–5, 2025</p>
          </div>
          <div className="card-space p-8 text-center group hover:shadow-[0_0_30px_rgba(255,215,0,0.3)] transition-all duration-500 hover:-translate-y-2">
            <div className="text-3xl md:text-4xl font-display font-bold text-accent-electric mb-4 drop-shadow-[0_0_15px_rgba(255,215,0,0.5)]">
              Venue
            </div>
            <p className="text-space-gray text-lg">Amal Jyothi College of Engineering</p>
            <p className="text-space-gray">Autonomous, Kanjirappally, Kerala</p>
          </div>
          <div className="card-space p-8 text-center group hover:shadow-[0_0_30px_rgba(59,130,246,0.3)] transition-all duration-500 hover:-translate-y-2">
            <div className="text-3xl md:text-4xl font-display font-bold text-primary-electric mb-4 drop-shadow-[0_0_15px_rgba(59,130,246,0.5)]">
              Format
            </div>
            <p className="text-space-gray text-lg">Virtual + In-person Hybrid</p>
          </div>
        </div>

        <div className="space-y-16">
          {timelineEvents.map((day, dayIndex) => (
            <div key={dayIndex} className="card-space p-8">
              <h3 className="font-display text-3xl font-bold text-primary-electric mb-8 text-center">
                {day.day}
              </h3>
              
              <div className="space-y-6">
                {day.events.map((event, eventIndex) => (
                  <div 
                    key={eventIndex}
                    className="flex items-start gap-6 p-6 rounded-lg bg-space-dark/50 border border-space-border hover:border-primary-electric/30 transition-colors duration-300"
                  >
                    <div className="flex-shrink-0 w-24 text-accent-electric font-bold text-lg">
                      {event.time}
                    </div>
                    
                    <div className="flex-shrink-0 text-primary-electric mt-1">
                      {event.icon}
                    </div>
                    
                    <div className="flex-1">
                      <h4 className="font-semibold text-xl text-space-white mb-2">
                        {event.title}
                      </h4>
                      <p className="text-space-gray">
                        {event.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Registration Details */}
        <div className="mt-16 card-space p-8 text-center bg-gradient-to-r from-primary-dark/20 to-accent-dark/20 border-primary-electric/30">
          <h3 className="font-display text-2xl font-bold text-primary-electric mb-6">
            Registration Details
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-lg">
            <div>
              <div className="text-accent-electric font-semibold mb-2">Participation</div>
              <p className="text-space-gray">Free to participate</p>
            </div>
            <div>
              <div className="text-accent-electric font-semibold mb-2">Team Size</div>
              <p className="text-space-gray">1–6 members</p>
            </div>
            <div>
              <div className="text-accent-electric font-semibold mb-2">Open to All</div>
              <p className="text-space-gray">Students, professionals, hobbyists, creators, thinkers</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TimelineSection;