import React, { useEffect, useState } from 'react';
import { storage } from '../services/storage';
import { Program } from '../types';
import { BookOpen, Sprout, Hammer, Users } from 'lucide-react';

const Programs = () => {
  const [programs, setPrograms] = useState<Program[]>([]);

  useEffect(() => {
    setPrograms(storage.getPrograms());
  }, []);

  const getIcon = (category: string) => {
    switch (category.toLowerCase()) {
      case 'agriculture': return <Sprout />;
      case 'vocational': return <Hammer />;
      case 'leadership': return <Users />;
      default: return <BookOpen />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="bg-gray-900 text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-4">Our Core Programs</h1>
          <p className="text-gray-300">Comprehensive training designed for the future.</p>
        </div>
      </div>

      <div className="container mx-auto px-4 mt-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {programs.map((program) => (
            <div key={program.id} className="bg-white rounded-xl overflow-hidden shadow-lg flex flex-col h-full hover:shadow-xl transition-shadow duration-300">
              <div className="h-48 overflow-hidden bg-gray-200 relative">
                <img 
                  src={program.image} 
                  alt={program.title} 
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 left-4 bg-white/90 p-2 rounded-full text-blue-900 shadow-sm">
                  {getIcon(program.category)}
                </div>
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <div className="text-xs font-bold text-orange-500 uppercase tracking-wide mb-2">{program.category}</div>
                <h3 className="text-2xl font-bold text-gray-800 mb-3">{program.title}</h3>
                <p className="text-gray-600 mb-6 flex-1">{program.description}</p>
                <button className="w-full py-3 border-2 border-blue-900 text-blue-900 font-bold rounded-lg hover:bg-blue-900 hover:text-white transition-colors">
                  Learn More
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Programs;
