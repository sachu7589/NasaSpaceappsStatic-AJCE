import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card } from '@/components/ui/card';

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
    // Reset form
    setFormData({
      name: '',
      email: '',
      message: ''
    });
  };

  return (
    <section className="py-24 px-4 relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-glow">
            Get In{' '}
            <span className="text-primary-electric">Touch</span>
          </h2>
          <p className="text-xl md:text-2xl text-space-gray max-w-3xl mx-auto">
            Have questions about the NASA Space Apps Challenge? We're here to help!
          </p>
        </div>

        {/* Top Section - Form and Contact Info Side by Side */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12">
          {/* Contact Form */}
          <Card className="card-space p-8">
            <h3 className="font-display text-2xl font-bold text-primary-electric mb-6">
              Send us a Message
            </h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-space-gray mb-2">
                    Full Name *
                  </label>
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    className="bg-space-dark border-space-border text-space-white placeholder-space-gray focus:border-primary-electric"
                    placeholder="Your full name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-space-gray mb-2">
                    Email Address *
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    className="bg-space-dark border-space-border text-space-white placeholder-space-gray focus:border-primary-electric"
                    placeholder="your.email@example.com"
                  />
                </div>
              </div>
              
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-space-gray mb-2">
                  Message *
                </label>
                <Textarea
                  id="message"
                  name="message"
                  required
                  rows={6}
                  value={formData.message}
                  onChange={handleInputChange}
                  className="bg-space-dark border-space-border text-space-white placeholder-space-gray focus:border-primary-electric resize-none"
                  placeholder="Tell us more about your question or inquiry..."
                />
              </div>
              
              <Button 
                type="submit" 
                className="w-full bg-gradient-to-r from-primary-electric to-accent-electric hover:from-primary-electric/90 hover:to-accent-electric/90 text-space-deep font-semibold py-3 px-6 rounded-lg transition-all duration-300 transform hover:scale-105"
              >
                Send Message
              </Button>
            </form>
          </Card>

          {/* Contact Information */}
          <Card className="card-space p-8">
            <h3 className="font-display text-2xl font-bold text-primary-electric mb-6">
              Contact Information
            </h3>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="text-accent-electric text-xl mt-1">📍</div>
                <div>
                  <h4 className="font-semibold text-space-white mb-1">Event Location</h4>
                  <p className="text-space-gray">
                    Amal Jyothi College of Engineering<br />
                    Kanjirappally, Kerala, India
                  </p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="text-accent-electric text-xl mt-1">📧</div>
                <div>
                  <h4 className="font-semibold text-space-white mb-1">Email</h4>
                  <p className="text-space-gray">nasaspaceapps@ajce.in</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="text-accent-electric text-xl mt-1">📅</div>
                <div>
                  <h4 className="font-semibold text-space-white mb-1">Event Dates</h4>
                  <p className="text-space-gray">October 4–5, 2025</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="text-accent-electric text-xl mt-1">⏰</div>
                <div>
                  <h4 className="font-semibold text-space-white mb-1">Duration</h4>
                  <p className="text-space-gray">48-hour hackathon</p>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Bottom Section - Map Centered */}
        <div className="max-w-4xl mx-auto">
          <Card className="card-space p-8">
            <h3 className="font-display text-2xl font-bold text-primary-electric mb-6 text-center">
              Event Location
            </h3>
            <div className="relative">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3934.7707398476377!2d76.82088187585286!3d9.528637080966297!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b063626ed32c771%3A0xff305e1affdbb4b4!2sAmal%20Jyothi%20College%20of%20Engineering%20Autonomous!5e0!3m2!1sen!2sin!4v1756921205555!5m2!1sen!2sin"
                width="100%"
                height="400"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="rounded-lg"
                title="Amal Jyothi College of Engineering Location"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-space-deep/20 to-transparent pointer-events-none rounded-lg" />
            </div>
            <div className="mt-4 text-center">
              <p className="text-space-gray text-sm">
                Click on the map to open in Google Maps for directions
              </p>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
