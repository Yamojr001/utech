import React from 'react';
import { Heart, CreditCard, CheckCircle } from 'lucide-react';

const Donate = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-orange-500 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Support A Child Today</h1>
          <p className="text-xl max-w-2xl mx-auto opacity-90">
            Your contribution helps us equip orphans, Almajiri, and children with disabilities with skills for life.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12 -mt-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Donation Form Card */}
          <div className="bg-white p-8 rounded-xl shadow-lg">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
              <CreditCard className="text-orange-500" /> Make a Donation
            </h2>
            <div className="space-y-4">
              <div>
                <label className="block text-gray-700 font-bold mb-2">Amount (NGN)</label>
                <div className="grid grid-cols-3 gap-2 mb-2">
                  <button className="border-2 border-orange-500 text-orange-500 py-2 rounded font-bold hover:bg-orange-50">5,000</button>
                  <button className="bg-orange-500 text-white py-2 rounded font-bold">10,000</button>
                  <button className="border-2 border-orange-500 text-orange-500 py-2 rounded font-bold hover:bg-orange-50">20,000</button>
                </div>
                <input type="number" placeholder="Other Amount" className="w-full border border-gray-300 p-3 rounded focus:outline-none focus:border-orange-500" />
              </div>
              <div>
                <label className="block text-gray-700 font-bold mb-2">Full Name</label>
                <input type="text" className="w-full border border-gray-300 p-3 rounded focus:outline-none focus:border-orange-500" />
              </div>
              <div>
                <label className="block text-gray-700 font-bold mb-2">Email Address</label>
                <input type="email" className="w-full border border-gray-300 p-3 rounded focus:outline-none focus:border-orange-500" />
              </div>
              <button className="w-full bg-blue-900 text-white font-bold py-4 rounded text-lg hover:bg-blue-800 transition-colors">
                Proceed to Pay
              </button>
              <p className="text-xs text-gray-500 text-center mt-4">Secure payment processed via Paystack/Flutterwave</p>
            </div>
          </div>

          {/* Info Card */}
          <div className="bg-white p-8 rounded-xl shadow-lg flex flex-col justify-center">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Why Donate?</h2>
            <div className="space-y-6">
              {[
                "Sponsor a child's digital literacy training.",
                "Provide tools for vocational innovation labs.",
                "Support the Climate-Smart Agriculture project.",
                "Empower children with disabilities with adaptive learning tools."
              ].map((text, i) => (
                <div key={i} className="flex items-start gap-3">
                  <CheckCircle className="text-green-500 flex-shrink-0 mt-1" size={20} />
                  <p className="text-gray-700">{text}</p>
                </div>
              ))}
            </div>
            <div className="mt-8 bg-blue-50 p-6 rounded-lg border border-blue-100 text-center">
               <Heart className="mx-auto text-red-500 mb-2" size={32} fill="currentColor" />
               <p className="font-bold text-gray-800">Bank Transfer</p>
               <p className="text-sm text-gray-600">Bank: Zenith Bank</p>
               <p className="text-sm text-gray-600">Account: UTech Skills Concept Hub</p>
               <p className="text-xl font-mono font-bold text-blue-900 mt-1">1234567890</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Donate;
