import React from 'react';
import { ShieldCheck, Target, Globe, Award, Star } from 'lucide-react';

const About = () => {
  return (
    <div className="min-h-screen bg-gray-50 pb-16">
      {/* Header */}
      <div className="bg-green-900 text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">About UTech</h1>
          <p className="text-green-200 text-lg max-w-2xl">
            From a school club to a registered NGO, we are redefining youth empowerment in Nigeria.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 -mt-10">
        <div className="bg-white rounded-xl shadow-lg p-8 md:p-12">
          
          {/* Who We Are */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h2 className="text-3xl font-bold text-gray-800 mb-6">Who We Are</h2>
              <div className="prose text-gray-600 space-y-4">
                <p>
                  UTech Skills Concept Hub is a game-changing youth empowerment initiative originally founded as a school club on <strong>28 November 2024</strong>. It began with one mission: prepare young children aged 10–17 to compete nationally, thrive globally, and survive in a world shaped by emerging technologies.
                </p>
                <p>
                  After achieving national recognition, UTech expanded and became an independent, registered initiative on <strong>27 October 2025</strong>, now reaching children from all backgrounds—including orphans, Almajiri, girls, boys, and children with disabilities.
                </p>
              </div>
            </div>
            <div className="relative h-64 md:h-96 rounded-lg overflow-hidden shadow-md">
               <img src="https://axonreach.com/utech/010.jpeg" alt="Students learning" className="w-full h-full object-cover" />
            </div>
          </div>

          {/* Impact Story */}
          <div className="bg-gray-50 p-8 rounded-xl mb-16 border-l-4 border-yellow-500">
            <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <Star className="text-yellow-500" fill="currentColor" /> Our Story of Impact
            </h3>
            <p className="text-gray-700 text-lg leading-relaxed mb-4">
              UTech has transformed young learners into national champions. Our students have demonstrated excellence on the national stage:
            </p>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <li className="flex items-center gap-3 bg-white p-3 rounded shadow-sm">
                <div className="bg-green-100 p-2 rounded-full text-green-700 font-bold">₦1M</div>
                <span className="text-gray-700">Winner of Cervical Cancer Awareness Competition</span>
              </li>
              <li className="flex items-center gap-3 bg-white p-3 rounded shadow-sm">
                <div className="bg-green-100 p-2 rounded-full text-green-700 font-bold">₦300K</div>
                <span className="text-gray-700">2nd Position, National Digital Literacy Award</span>
              </li>
              <li className="flex items-center gap-3 bg-white p-3 rounded shadow-sm">
                <div className="bg-orange-100 p-2 rounded-full text-orange-700 font-bold">₦200K</div>
                <span className="text-gray-700">Educate to Empower Grant Winners</span>
              </li>
              <li className="flex items-center gap-3 bg-white p-3 rounded shadow-sm">
                <div className="bg-purple-100 p-2 rounded-full text-purple-700 font-bold">Tech</div>
                <span className="text-gray-700">Leading innovation in mosquito-repellent production</span>
              </li>
            </ul>
          </div>

          {/* Mission & Vision */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            <div className="bg-green-50 p-8 rounded-xl border border-green-100">
              <div className="bg-green-100 w-12 h-12 rounded-full flex items-center justify-center mb-4 text-green-700">
                <Globe size={24} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Our Vision</h3>
              <p className="text-gray-700">
                To build a world where every child—regardless of background, gender, or ability—has the skills, confidence, and opportunities to create solutions, lead innovations, and build successful enterprises before the age of 18.
              </p>
            </div>
            <div className="bg-orange-50 p-8 rounded-xl border border-orange-100">
              <div className="bg-orange-100 w-12 h-12 rounded-full flex items-center justify-center mb-4 text-orange-700">
                <Target size={24} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Our Mission</h3>
              <ul className="space-y-2 text-gray-700 list-disc list-inside">
                <li>Equip children with digital, agricultural, and vocational skills.</li>
                <li>Unlock creativity and innovation among underserved young minds.</li>
                <li>Reduce insecurity by empowering youth to become job creators.</li>
                <li>Nurture globally competitive children.</li>
              </ul>
            </div>
          </div>

          {/* Why UTech */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-center text-gray-800 mb-10">What Makes UTech Different?</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { title: 'Talent Discovery', desc: 'We discover talent where society rarely looks.', icon: <ShieldCheck /> },
                { title: 'Innovation', desc: 'We train children to become creators and future employers.', icon: <Award /> },
                { title: 'Holistic Skills', desc: 'Merging tech, agriculture, innovation, and vocational skills.', icon: <Globe /> },
                { title: 'Early Starts', desc: 'Preparing children to launch registered companies by age 18.', icon: <Target /> },
              ].map((item, idx) => (
                <div key={idx} className="text-center p-6 border rounded-lg hover:shadow-md transition-shadow">
                  <div className="text-green-600 mb-4 flex justify-center">{item.icon}</div>
                  <h4 className="font-bold text-lg mb-2">{item.title}</h4>
                  <p className="text-gray-600 text-sm">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;