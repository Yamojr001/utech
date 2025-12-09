import React from 'react';
import { Mail, Phone } from 'lucide-react';

const GetInvolved = () => {
  return (
    <div className="min-h-screen bg-white">
      <div className="bg-green-600 text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-4">Get Involved</h1>
          <p className="text-lg opacity-90">Partner with us, volunteer, or enroll your school.</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          
          <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Join the Movement</h2>
            <p className="text-gray-600 mb-8">
              Whether you are a school looking to integrate digital skills, an organization seeking partnership, or an individual wanting to volunteer, there is a place for you at UTech.
            </p>

            <div className="space-y-6">
              <div className="border-l-4 border-blue-500 pl-4">
                <h3 className="font-bold text-lg">Partner With Us</h3>
                <p className="text-sm text-gray-500">Corporate sponsorships, CSR initiatives, and strategic alliances.</p>
              </div>
              <div className="border-l-4 border-green-500 pl-4">
                <h3 className="font-bold text-lg">Volunteer</h3>
                <p className="text-sm text-gray-500">Mentor students in coding, agriculture, or leadership.</p>
              </div>
              <div className="border-l-4 border-orange-500 pl-4">
                <h3 className="font-bold text-lg">Schools</h3>
                <p className="text-sm text-gray-500">Establish a UTech Club in your institution.</p>
              </div>
            </div>
          </div>

          <div className="bg-gray-50 p-8 rounded-xl border border-gray-200">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Contact Us</h2>
            <form className="space-y-4">
              <input type="text" placeholder="Your Name" className="w-full p-3 border rounded" />
              <input type="email" placeholder="Email Address" className="w-full p-3 border rounded" />
              <select className="w-full p-3 border rounded text-gray-600">
                <option>I want to Volunteer</option>
                <option>I want to Partner</option>
                <option>Register a Student</option>
                <option>General Inquiry</option>
              </select>
              <textarea placeholder="Message" rows={4} className="w-full p-3 border rounded"></textarea>
              <button className="bg-green-600 text-white font-bold py-3 px-6 rounded w-full hover:bg-green-700">
                Send Message
              </button>
            </form>
            
            <div className="mt-8 pt-6 border-t border-gray-200 flex flex-col gap-3">
               <div className="flex items-center gap-3 text-gray-600">
                 <Mail size={18} /> info@utechhub.org
               </div>
               <div className="flex items-center gap-3 text-gray-600">
                 <Phone size={18} /> +234 123 456 7890
               </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default GetInvolved;
