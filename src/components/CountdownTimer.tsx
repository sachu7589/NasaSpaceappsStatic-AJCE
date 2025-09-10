import { useState, useEffect } from 'react';
import { Clock, Calendar, Rocket } from 'lucide-react';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

const CountdownTimer = () => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Target date: October 4, 2025 at 10:00 AM
    const targetDate = new Date('2025-10-04T10:00:00').getTime();

    const calculateTimeLeft = () => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);

        setTimeLeft({ days, hours, minutes, seconds });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
      setIsLoaded(true);
    };

    // Initial calculation
    calculateTimeLeft();

    // Update every second
    const timer = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, []);

  const timeUnits = [
    { value: timeLeft.days, label: 'Days', icon: <Calendar className="w-6 h-6" /> },
    { value: timeLeft.hours, label: 'Hours', icon: <Clock className="w-6 h-6" /> },
    { value: timeLeft.minutes, label: 'Minutes', icon: <Clock className="w-6 h-6" /> },
    { value: timeLeft.seconds, label: 'Seconds', icon: <Rocket className="w-6 h-6" /> },
  ];

  if (!isLoaded) {
    return (
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="card-space p-4 animate-pulse">
            <div className="h-8 bg-space-medium rounded mb-2"></div>
            <div className="h-3 bg-space-medium rounded"></div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto">
      {timeUnits.map((unit, index) => (
        <div 
          key={unit.label}
          className="card-space countdown-card p-4 text-center group hover:scale-105 transition-all duration-300"
          style={{ animationDelay: `${index * 0.1}s` }}
        >
          <div className="flex justify-center mb-2 text-primary-electric group-hover:text-accent-electric transition-colors duration-300">
            {unit.icon}
          </div>
          <div className="text-2xl md:text-3xl font-display font-bold text-glow mb-1 tabular-nums countdown-number">
            {unit.value.toString().padStart(2, '0')}
          </div>
          <div className="text-space-gray text-xs font-medium uppercase tracking-wider">
            {unit.label}
          </div>
        </div>
      ))}
    </div>
  );
};

export default CountdownTimer;
