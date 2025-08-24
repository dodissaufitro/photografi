import React from 'react';
import { Check, Star } from 'lucide-react';

const Services = () => {
  const services = [
    {
      name: 'Wedding Package',
      price: '$1,200',
      description: 'Complete wedding day coverage',
      features: [
        '8 hours of coverage',
        '2 photographers',
        '500+ edited photos',
        'Online gallery',
        'Print release',
        'Engagement session'
      ],
      popular: true
    },
    {
      name: 'Portrait Session',
      price: '$300',
      description: 'Professional portrait photography',
      features: [
        '1 hour session',
        '1 photographer',
        '50+ edited photos',
        'Online gallery',
        'Print release',
        '3 outfit changes'
      ],
      popular: false
    },
    {
      name: 'Commercial Shoot',
      price: '$500',
      description: 'Business and product photography',
      features: [
        '2 hour session',
        '1 photographer',
        '100+ edited photos',
        'Commercial license',
        'Rush delivery available',
        'Multiple locations'
      ],
      popular: false
    }
  ];

  return (
    <section id="services" className="py-20 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Services & Pricing
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Professional photography services tailored to your needs and budget
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className={`relative bg-white rounded-lg shadow-lg p-8 ${
                service.popular ? 'ring-2 ring-yellow-400 scale-105' : ''
              }`}
            >
              {service.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-yellow-400 text-black px-4 py-1 rounded-full text-sm font-semibold flex items-center">
                    <Star className="h-4 w-4 mr-1 fill-current" />
                    Most Popular
                  </span>
                </div>
              )}

              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{service.name}</h3>
                <p className="text-gray-600 mb-4">{service.description}</p>
                <div className="text-4xl font-bold text-yellow-400">{service.price}</div>
              </div>

              <ul className="space-y-4 mb-8">
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center">
                    <Check className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>

              <button className={`w-full py-3 rounded-lg font-semibold transition-colors duration-300 ${
                service.popular
                  ? 'bg-yellow-400 text-black hover:bg-yellow-300'
                  : 'bg-gray-900 text-white hover:bg-gray-800'
              }`}>
                Choose This Package
              </button>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-gray-300 mb-4">
            Need a custom package? Let's discuss your specific requirements.
          </p>
          <button className="bg-yellow-400 text-black px-8 py-3 rounded-full font-semibold hover:bg-yellow-300 transition-colors duration-300">
            Get Custom Quote
          </button>
        </div>
      </div>
    </section>
  );
};

export default Services;