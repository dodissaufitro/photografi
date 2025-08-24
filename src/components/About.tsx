import React from 'react';
import { Award, Camera, Users, Heart } from 'lucide-react';

const About = () => {
  const stats = [
    { icon: <Camera className="h-8 w-8" />, number: '500+', label: 'Projects Completed' },
    { icon: <Users className="h-8 w-8" />, number: '300+', label: 'Happy Clients' },
    { icon: <Award className="h-8 w-8" />, number: '5+', label: 'Years Experience' },
    { icon: <Heart className="h-8 w-8" />, number: '100%', label: 'Client Satisfaction' }
  ];

  return (
    <section id="about" className="py-20 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Text Content */}
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              About Me
            </h2>
            <p className="text-lg text-gray-300 mb-6 leading-relaxed">
              Hi, I'm Alex, a passionate photographer based in Jakarta with over 5 years of experience 
              capturing life's most precious moments. My journey began with a simple love for visual 
              storytelling and has evolved into a professional career dedicated to preserving memories 
              that last forever.
            </p>
            <p className="text-lg text-gray-300 mb-8 leading-relaxed">
              I specialize in wedding photography, portrait sessions, and commercial work. My approach 
              combines technical expertise with artistic vision to create images that not only look 
              beautiful but also tell meaningful stories. Every photo session is a collaboration, 
              and I believe in making my clients feel comfortable and confident.
            </p>
            
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
                <span className="text-gray-300">Wedding & Event Photography</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
                <span className="text-gray-300">Portrait & Family Sessions</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
                <span className="text-gray-300">Commercial & Product Photography</span>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <img
              src="https://images.pexels.com/photos/1212984/pexels-photo-1212984.jpeg"
              alt="Alex - Photographer"
              className="rounded-lg shadow-lg w-full"
            />
            <div className="absolute -bottom-6 -right-6 bg-yellow-400 text-black p-6 rounded-lg">
              <p className="font-bold text-lg">5+ Years</p>
              <p className="text-sm">Professional Experience</p>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="mt-20 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="flex justify-center mb-4 text-yellow-400">
                {stat.icon}
              </div>
              <h3 className="text-3xl font-bold text-white mb-2">{stat.number}</h3>
              <p className="text-gray-300">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;