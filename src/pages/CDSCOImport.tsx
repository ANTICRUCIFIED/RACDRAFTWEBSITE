import { CheckCircle, Globe, Shield, Zap } from 'lucide-react';
import { motion } from 'motion/react';
import SEO from '../components/SEO';

export default function CDSCOImport() {
  return (
    <div className="pt-24">
      <SEO 
        title="CDSCO Import License Consulting | MD-14, MD-15" 
        description="Expert guidance for obtaining CDSCO import licenses in India. We handle MD-14 and MD-15 applications for medical device importers."
        canonical="/services/cdsco-import-license"
      />
      <section className="bg-primary-900 text-white py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <span className="text-medical-300 font-bold tracking-widest uppercase text-xs">CDSCO India</span>
            <h1 className="text-4xl md:text-5xl font-extrabold mt-4 mb-6">Import License Consulting</h1>
            <p className="text-xl text-blue-100 leading-relaxed">
              Expert guidance for obtaining MD-14 and MD-15 licenses for importing medical devices into India.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Navigating the CDSCO Import Process</h2>
              <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                For foreign manufacturers looking to enter the Indian market, the regulatory landscape is governed by the Central Drugs Standard Control Organization (CDSCO). The primary requirement for importing medical devices is the appointment of an **Indian Authorized Agent (IAA)**. This agent must hold a valid wholesale license and is responsible for all regulatory interactions with the CDSCO on behalf of the foreign manufacturer.
              </p>
              <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                The import process is centered around the **Form MD-14** application and the subsequent **Form MD-15** license. This ensures that the devices being imported meet the same safety and quality standards as those manufactured domestically in India.
              </p>
              
              <div className="space-y-8 mb-12">
                <div className="p-8 bg-gray-50 rounded-[2rem] border border-gray-100">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
                      <Globe className="w-6 h-6 text-orange-600" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900">The Import Licensing Framework</h3>
                  </div>
                  <p className="text-gray-600 mb-6">The application process requires a comprehensive set of documents from the foreign manufacturing site, including proof of quality management and product safety.</p>
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-50">
                      <h4 className="font-bold text-primary-700 mb-2">Form MD-14 (Application)</h4>
                      <p className="text-sm text-gray-600">The formal application for an Import License. It must be accompanied by a Power of Attorney (PoA) authorizing the Indian Agent.</p>
                    </div>
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-50">
                      <h4 className="font-bold text-primary-700 mb-2">Form MD-15 (License)</h4>
                      <p className="text-sm text-gray-600">The actual Import License granted by the Central Licensing Authority, allowing the legal entry of devices into India.</p>
                    </div>
                  </div>
                </div>
              </div>

              <h3 className="text-2xl font-bold text-gray-900 mb-6">The Role of the Indian Authorized Agent (IAA)</h3>
              <p className="text-gray-600 mb-8 leading-relaxed">
                The IAA acts as the legal representative of the foreign manufacturer in India. Their responsibilities include submitting the MD-14 application, managing post-market surveillance (PMS), handling adverse event reporting, and ensuring that the imported products comply with the labeling requirements of the Medical Devices Rules, 2017. RAC Forge provides comprehensive support in identifying and coordinating with reliable IAAs or acting as a strategic consultant to your existing agent.
              </p>

              <h3 className="text-2xl font-bold text-gray-900 mb-6">Essential Documentation for MD-14</h3>
              <p className="text-gray-600 mb-6">A successful MD-14 application requires several critical documents from the global manufacturing site:</p>
              <ul className="space-y-4 mb-12">
                {[
                  "Power of Attorney (PoA) documentation for Indian Authorized Agent",
                  "Free Sale Certificate (FSC) from the country of origin",
                  "Device Master File (DMF) and Plant Master File (PMF) review",
                  "ISO 13485 Quality Management System certification review",
                  "Labeling and Instructions for Use (IFU) compliance with Indian rules",
                  "Post-Market Surveillance (PMS) reporting support"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-gray-700">
                    <CheckCircle className="w-5 h-5 text-medical-500 mt-0.5 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-gray-50 p-8 rounded-3xl border border-gray-200 h-fit sticky top-24">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Import Consultation</h3>
              <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); alert('Inquiry sent!'); }}>
                <input type="text" placeholder="Full Name" className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary-500 outline-none" required />
                <input type="email" placeholder="Email Address" className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary-500 outline-none" required />
                <input type="text" placeholder="Country of Origin" className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary-500 outline-none" required />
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
