import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Trophy, Users, Lightbulb, TrendingUp } from 'lucide-react';
import { storage } from '../services/storage';

const Home = () => {
  const progress = storage.getProgress().slice(0, 3); // Get top 3 impacts

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-green-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-50 z-0"></div>
        {/* <div 
          className="absolute inset-0 bg-cover bg-center z-[-1]" 
          style={{ backgroundImage: 'url("https://picsum.photos/seed/techkid/1920/1080")' }}
        ></div> */}
        
        <div className="container mx-auto px-4 py-24 md:py-32 relative z-10 text-center max-w-4xl">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            Empowering the Next Generation for a Future That Has Already Begun
          </h1>
          <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-2xl mx-auto">
            We unlock the hidden talents of children and teenagers by equipping them with digital skills, smart agriculture, and innovation to thrive in a rapidly changing world.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/get-involved" 
              className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-lg font-bold text-lg transition-transform hover:scale-105"
            >
              Join UTech Today
            </Link>
            <Link 
              to="/donate" 
              className="bg-transparent border-2 border-white hover:bg-white hover:text-blue-900 text-white px-8 py-3 rounded-lg font-bold text-lg transition-colors"
            >
              Support a Child
            </Link>
          </div>
        </div>
      </section>

      {/* Impact Stats / Highlights */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">Impact Highlights</h2>
            <p className="text-gray-600 mt-2">Real results from real children.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-md border-b-4 border-yellow-400">
              <Trophy className="text-yellow-500 w-12 h-12 mb-4" />
              <h3 className="text-2xl font-bold text-gray-800">₦1,000,000</h3>
              <p className="text-gray-600 text-sm mt-2">National Prize Winner (Cervical Cancer Awareness)</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-md border-b-4 border-blue-400">
              <TrendingUp className="text-blue-500 w-12 h-12 mb-4" />
              <h3 className="text-2xl font-bold text-gray-800">₦300,000</h3>
              <p className="text-gray-600 text-sm mt-2">National Digital Literacy Award (2nd Position out of 36 States)</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-md border-b-4 border-green-400">
              <Users className="text-green-500 w-12 h-12 mb-4" />
              <h3 className="text-2xl font-bold text-gray-800">62+ Trained</h3>
              <p className="text-gray-600 text-sm mt-2">In Vaseline Production (Including 41 with disabilities)</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-md border-b-4 border-purple-400">
              <Lightbulb className="text-purple-500 w-12 h-12 mb-4" />
              <h3 className="text-2xl font-bold text-gray-800">4 Winners</h3>
              <p className="text-gray-600 text-sm mt-2">Educate to Empower Competition (₦200,000 Grant)</p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Belief */}
      <section className="py-20 bg-green-900 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Our Core Belief</h2>
          <p className="text-xl md:text-2xl italic max-w-3xl mx-auto font-light">
            "Every child is talented. We discover talent where society rarely looks."
          </p>
        </div>
      </section>

      {/* Recent Success (Dynamic) */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-end mb-10">
            <div>
              <h2 className="text-3xl font-bold text-gray-900">Recent Progress</h2>
              <p className="text-gray-600 mt-2">See how our students are changing the narrative.</p>
            </div>
            <Link to="/progress" className="hidden md:flex items-center text-green-700 font-semibold hover:underline">
              View All <ArrowRight size={18} className="ml-1" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {progress.map((item) => (
              <div key={item.id} className="group cursor-pointer">
                <div className="relative overflow-hidden rounded-xl h-64 mb-4">
                  <img 
                    src={item.image || `https://picsum.photos/seed/${item.id}/600/400`} 
                    alt={item.title} 
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4 bg-white/90 px-3 py-1 rounded-full text-xs font-bold text-green-900 shadow-sm">
                    {item.metric}
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-800 group-hover:text-green-700 transition-colors">{item.title}</h3>
                <p className="text-gray-600 mt-2 line-clamp-2">{item.description}</p>
                <div className="mt-3 text-sm text-gray-400">{new Date(item.date).toLocaleDateString()}</div>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center md:hidden">
            <Link to="/progress" className="inline-flex items-center text-blue-700 font-bold">
              View All Progress <ArrowRight size={18} className="ml-1" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;