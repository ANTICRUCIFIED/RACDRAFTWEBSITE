import { CheckCircle, Microscope, Shield, Zap, FileText } from 'lucide-react';
import { motion } from 'motion/react';
import SEO from '../components/SEO';

export default function CDSCOTest() {
  return (
    <div className="pt-24">
      <SEO 
        title="CDSCO Test License Consulting | MD-16, MD-17" 
        description="Expert guidance for obtaining CDSCO test licenses for medical device evaluation in India. We handle MD-16 and MD-17 applications."
        canonical="/services/cdsco-test-license"
      />
      <section className="bg-primary-900 text-white py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <span className="text-medical-300 font-bold tracking-widest uppercase text-xs">CDSCO India</span>
            <h1 className="text-4xl md:text-5xl font-extrabold mt-4 mb-6">Test License Consulting</h1>
            <p className="text-xl text-blue-100 leading-relaxed">
              Expert guidance for obtaining MD-16 and MD-17 licenses for testing, evaluation, and clinical investigation.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Facilitating Research and Development with Test Licenses</h2>
              <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                Before a medical device can be manufactured or imported for sale, it often requires testing, evaluation, or clinical investigation. A **Test License** allows for these activities under the Medical Devices Rules, 2017. This is a critical step for manufacturers to validate their designs, conduct performance testing, and gather the necessary data for a full manufacturing or import license.
              </p>
              <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                The test license is strictly for the purposes of clinical investigations, testing, evaluation, demonstration, or training. Devices imported or manufactured under this license **cannot be sold** or used for commercial purposes.
              </p>
              
              <div className="space-y-8 mb-12">
                <div className="p-8 bg-gray-50 rounded-[2rem] border border-gray-100">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
                      <FileText className="w-6 h-6 text-orange-600" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900">Manufacturing for Test & Evaluation</h3>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-50">
                      <h4 className="font-bold text-primary-700 mb-2">Form MD-12 & MD-13</h4>
                      <p className="text-sm text-gray-600">Application (MD-12) and Grant (MD-13) of a license to **manufacture** medical devices for the purposes of clinical investigations, test, evaluation, demonstration, or training.</p>
                    </div>
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-50">
                      <h4 className="font-bold text-primary-700 mb-2">Key Requirements</h4>
                      <p className="text-sm text-gray-600">Detailed protocols for the proposed testing and justification for the quantity of devices to be manufactured.</p>
                    </div>
                  </div>
                </div>

                <div className="p-8 bg-gray-50 rounded-[2rem] border border-gray-100">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                      <Shield className="w-6 h-6 text-blue-600" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900">Importing for Test & Evaluation</h3>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-50">
                      <h4 className="font-bold text-primary-700 mb-2">Form MD-16 & MD-17</h4>
                      <p className="text-sm text-gray-600">Application (MD-16) and Grant (MD-17) of a license to **import** medical devices for the purposes of clinical investigations, test, evaluation, demonstration, or training.</p>
                    </div>
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-50">
                      <h4 className="font-bold text-primary-700 mb-2">Customs Clearance</h4>
                      <p className="text-sm text-gray-600">The MD-17 license is essential for the smooth customs clearance of test samples arriving from international manufacturers.</p>
                    </div>
                  </div>
                </div>
              </div>

              <h3 className="text-2xl font-bold text-gray-900 mb-6">Our Test License Consulting Services</h3>
              <ul className="space-y-4 mb-12">
                {[
                  "Preparation of application for MD-16 and MD-17",
                  "Justification for the quantity of devices required for testing",
                  "Review of testing protocols and evaluation plans",
                  "Coordination with testing laboratories and clinical sites",
                  "Management of import/manufacture records as per CDSCO rules",
                  "Support for subsequent clinical investigation applications"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-gray-700">
                    <CheckCircle className="w-5 h-5 text-medical-500 mt-0.5 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-gray-50 p-8 rounded-3xl border border-gray-200 h-fit sticky top-24">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Test License Inquiry</h3>
              <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); alert('Inquiry sent!'); }}>
                <input type="text" placeholder="Full Name" className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary-500 outline-none" required />
                <input type="email" placeholder="Email Address" className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary-500 outline-none" required />
                <input type="text" placeholder="Purpose of Testing" className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary-500 outline-none" required />
                <textarea placeholder="Device Details" rows={4} className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary-500 outline-none"></textarea>
                <button className="w-full bg-primary-700 text-white py-4 rounded-xl font-bold hover:bg-primary-800 transition">Send Inquiry</button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
