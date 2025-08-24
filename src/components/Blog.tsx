import React from 'react';
import { Calendar, User, ArrowRight, Camera, Lightbulb, Heart } from 'lucide-react';

const Blog = () => {
  const blogPosts = [
    {
      id: 1,
      title: '10 Tips for Perfect Wedding Photography',
      excerpt: 'Discover the essential techniques and mindset needed to capture unforgettable wedding moments that couples will treasure forever.',
      image: 'https://images.pexels.com/photos/1024993/pexels-photo-1024993.jpeg',
      author: 'Alex Photography',
      date: 'March 15, 2024',
      category: 'Wedding',
      readTime: '5 min read',
      icon: <Heart className="h-5 w-5" />
    },
    {
      id: 2,
      title: 'Mastering Natural Light in Portrait Photography',
      excerpt: 'Learn how to work with natural light to create stunning portraits that highlight your subject\'s best features and personality.',
      image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg',
      author: 'Alex Photography',
      date: 'March 10, 2024',
      category: 'Portrait',
      readTime: '7 min read',
      icon: <Lightbulb className="h-5 w-5" />
    },
    {
      id: 3,
      title: 'Essential Camera Gear for Professional Photography',
      excerpt: 'A comprehensive guide to the must-have equipment every professional photographer should consider for their toolkit.',
      image: 'https://images.pexels.com/photos/90946/pexels-photo-90946.jpeg',
      author: 'Alex Photography',
      date: 'March 5, 2024',
      category: 'Equipment',
      readTime: '6 min read',
      icon: <Camera className="h-5 w-5" />
    },
    {
      id: 4,
      title: 'Creating Emotional Connection in Family Portraits',
      excerpt: 'Techniques for capturing genuine emotions and authentic moments that tell the unique story of each family.',
      image: 'https://images.pexels.com/photos/1212406/pexels-photo-1212406.jpeg',
      author: 'Alex Photography',
      date: 'February 28, 2024',
      category: 'Family',
      readTime: '4 min read',
      icon: <Heart className="h-5 w-5" />
    },
    {
      id: 5,
      title: 'Behind the Scenes: Commercial Product Shoot',
      excerpt: 'Take a look behind the camera as we break down the process of creating compelling product photography for brands.',
      image: 'https://images.pexels.com/photos/1231265/pexels-photo-1231265.jpeg',
      author: 'Alex Photography',
      date: 'February 20, 2024',
      category: 'Commercial',
      readTime: '8 min read',
      icon: <Camera className="h-5 w-5" />
    },
    {
      id: 6,
      title: 'Post-Processing Workflow for Stunning Results',
      excerpt: 'Step-by-step guide to developing a consistent editing workflow that enhances your photos while maintaining your unique style.',
      image: 'https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg',
      author: 'Alex Photography',
      date: 'February 15, 2024',
      category: 'Editing',
      readTime: '10 min read',
      icon: <Lightbulb className="h-5 w-5" />
    }
  ];

  const featuredPost = blogPosts[0];
  const regularPosts = blogPosts.slice(1);

  return (
    <section id="blog" className="py-20 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Photography Blog
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Tips, insights, and behind-the-scenes stories from my photography journey
          </p>
        </div>

        {/* Featured Post */}
        <div className="mb-16">
          <div className="bg-white rounded-lg shadow-lg overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="relative h-64 lg:h-auto">
                <img
                  src={featuredPost.image}
                  alt={featuredPost.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-yellow-400 text-black px-3 py-1 rounded-full text-sm font-semibold">
                    Featured
                  </span>
                </div>
              </div>
              <div className="p-8 lg:p-12 flex flex-col justify-center">
                <div className="flex items-center space-x-4 mb-4">
                  <span className="flex items-center text-yellow-400">
                    {featuredPost.icon}
                    <span className="ml-2 text-sm font-medium text-gray-300">
                      {featuredPost.category}
                    </span>
                  </span>
                  <span className="text-gray-400">•</span>
                  <span className="text-sm text-gray-300">{featuredPost.readTime}</span>
                </div>
                <h3 className="text-2xl lg:text-3xl font-bold text-white mb-4">
                  {featuredPost.title}
                </h3>
                <p className="text-gray-300 mb-6 leading-relaxed">
                  {featuredPost.excerpt}
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <User className="h-5 w-5 text-gray-400" />
                    <span className="text-sm text-gray-300">{featuredPost.author}</span>
                    <Calendar className="h-5 w-5 text-gray-400 ml-4" />
                    <span className="text-sm text-gray-300">{featuredPost.date}</span>
                  </div>
                  <button className="flex items-center text-yellow-400 hover:text-yellow-300 font-semibold transition-colors">
                    Read More
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Regular Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {regularPosts.map((post) => (
            <article key={post.id} className="bg-white rounded-lg shadow-lg overflow-hidden group hover:shadow-xl transition-shadow duration-300">
              <div className="relative h-48 overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-black/70 text-white px-3 py-1 rounded-full text-xs font-medium">
                    {post.category}
                  </span>
                </div>
              </div>
              
              <div className="p-6">
                <div className="flex items-center space-x-4 mb-3">
                  <span className="flex items-center text-yellow-400">
                    {post.icon}
                  </span>
                  <span className="text-sm text-gray-300">{post.readTime}</span>
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-yellow-400 transition-colors">
                  {post.title}
                </h3>
                
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {post.excerpt}
                </p>
                
                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <div className="flex items-center space-x-2">
                    <Calendar className="h-4 w-4 text-gray-400" />
                    <span className="text-sm text-gray-300">{post.date}</span>
                  </div>
                  <button className="flex items-center text-yellow-400 hover:text-yellow-300 font-semibold transition-colors text-sm">
                    Read More
                    <ArrowRight className="h-3 w-3 ml-1" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Load More Button */}
        <div className="text-center mt-12">
          <button className="bg-yellow-400 text-black px-8 py-3 rounded-full font-semibold hover:bg-yellow-300 transition-colors duration-300">
            Load More Articles
          </button>
        </div>
      </div>
    </section>
  );
};

export default Blog;