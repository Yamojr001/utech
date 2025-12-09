import React, { useEffect, useState } from 'react';
import { storage } from '../services/storage';
import { ProgressUpdate } from '../types';

const Progress = () => {
  const [progress, setProgress] = useState<ProgressUpdate[]>([]);

  useEffect(() => {
    setProgress(storage.getProgress());
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="bg-gray-900 text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-4">Our Progress Report</h1>
          <p className="text-gray-300">Tracking our impact and milestones in real-time.</p>
        </div>
      </div>

      <div className="container mx-auto px-4 mt-12">
        <div className="space-y-12">
          {progress.map((item, index) => (
            <div key={item.id} className={`flex flex-col md:flex-row gap-8 items-center bg-white p-6 md:p-10 rounded-2xl shadow-sm ${index % 2 === 1 ? 'md:flex-row-reverse' : ''}`}>
              <div className="w-full md:w-1/2 h-64 md:h-80 rounded-xl overflow-hidden relative group">
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute bottom-4 left-4 bg-black/70 text-white px-4 py-1 rounded-full text-sm font-bold">
                  {new Date(item.date).toLocaleDateString()}
                </div>
              </div>
              <div className="w-full md:w-1/2 space-y-4">
                <div className="inline-block bg-blue-100 text-blue-800 px-3 py-1 rounded text-sm font-bold mb-2">
                  {item.metric}
                </div>
                <h2 className="text-3xl font-bold text-gray-800">{item.title}</h2>
                <p className="text-lg text-gray-600 leading-relaxed">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Progress;
