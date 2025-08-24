import React, { useState } from 'react';
import { X } from 'lucide-react';

const Portfolio = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const categories = [
    { id: 'all', name: 'All Work' },
    { id: 'wedding', name: 'Wedding' },
    { id: 'portrait', name: 'Portrait' },
    { id: 'landscape', name: 'Landscape' },
    { id: 'commercial', name: 'Commercial' }
  ];

  const portfolioItems = [
    {
      id: 1,
      image: 'https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg',
      category: 'wedding',
      title: 'Beach Wedding Ceremony',
      description: 'Intimate beachside wedding with golden hour lighting'
    },
    {
      id: 2,
      image: 'https://images.pexels.com/photos/1024960/pexels-photo-1024960.jpeg',
      category: 'portrait',
      title: 'Professional Headshots',
      description: 'Corporate portrait session in natural lighting'
    },
    {
      id: 3,
      image: 'https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg',
      category: 'landscape',
      title: 'Mountain Sunrise',
      description: 'Early morning landscape photography in the mountains'
    },
    {
      id: 4,
      image: 'https://images.pexels.com/photos/1231265/pexels-photo-1231265.jpeg',
      category: 'commercial',
      title: 'Product Photography',
      description: 'Commercial product shoot for fashion brand'
    },
    {
      id: 5,
      image: 'https://images.pexels.com/photos/1024993/pexels-photo-1024993.jpeg',
      category: 'wedding',
      title: 'Garden Wedding Reception',
      description: 'Elegant garden party reception with ambient lighting'
    },
    {
      id: 6,
      image: 'https://images.pexels.com/photos/1212406/pexels-photo-1212406.jpeg',
      category: 'portrait',
      title: 'Family Portrait',
      description: 'Warm family portrait session in outdoor setting'
    }
  ];

  const filteredItems = selectedCategory === 'all' 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === selectedCategory);

  return (
    <section id="portfolio" className="py-20 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            My Portfolio
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            A collection of my finest work spanning weddings, portraits, landscapes, and commercial photography
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex justify-center mb-12">
          <div className="flex flex-wrap gap-4">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                  selectedCategory === category.id
                    ? 'bg-yellow-400 text-black'
                    : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="group cursor-pointer"
              onClick={() => setSelectedImage(item.image)}
            >
              <div className="relative overflow-hidden rounded-lg">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-center justify-center">
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-center text-white p-4">
                    <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                    <p className="text-sm">{item.description}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Image Modal */}
        {selectedImage && (
          <div
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <div className="relative max-w-4xl max-h-full">
              <img
                src={selectedImage}
                alt="Portfolio item"
                className="max-w-full max-h-full object-contain"
              />
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 text-white hover:text-amber-400 transition-colors"
              >
                <X className="h-8 w-8" />
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Portfolio;