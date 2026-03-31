import { CheckCircle, ArrowRight, FileText, Shield, Zap } from 'lucide-react';
import { motion } from 'motion/react';
import SEO from '../components/SEO';

export default function CDSCOManufacturing() {
  return (
    <div className="pt-24">
      <SEO 
        title="CDSCO Manufacturing License Consulting | MD-3, MD-5, MD-7, MD-9" 
        description="Expert guidance for obtaining CDSCO manufacturing licenses in India. We handle MD-3, MD-5, MD-7, and MD-9 applications for all device classes."
        canonical="/services/cdsco-manufacturing-license"
      />
      <section className="bg-primary-900 text-white py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <span className="text-medical-300 font-bold tracking-widest uppercase text-xs">CDSCO India</span>
            <h1 className="text-4xl md:text-5xl font-extrabold mt-4 mb-6">Manufacturing License Consulting</h1>
            <p className="text-xl text-blue-100 leading-relaxed">
              Expert guidance for obtaining MD-3, MD-5, MD-7, and MD-9 licenses under the Medical Devices Rules 2017.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Understanding CDSCO Manufacturing Licenses</h2>
              <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                In India, the Central Drugs Standard Control Organization (CDSCO) is the national regulatory body for pharmaceuticals and medical devices. Under the Medical Devices Rules (MDR) 2017, all medical devices are classified based on risk into four categories: Class A (Low Risk), Class B (Low-Moderate Risk), Class C (Moderate-High Risk), and Class D (High Risk).
              </p>
              <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                Obtaining a manufacturing license is a multi-step process that involves rigorous documentation, facility audits, and technical file reviews. For Class A and B devices, the State Licensing Authority (SLA) is primarily responsible, while Class C and D devices fall under the Central Licensing Authority (CLA).
              </p>
              
              <div className="space-y-8 mb-12">
                <div className="p-8 bg-gray-50 rounded-[2rem] border border-gray-100">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
                      <FileText className="w-6 h-6 text-orange-600" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900">Class A & B Devices (SLA)</h3>
                  </div>
                  <p className="text-gray-600 mb-6">Class A includes non-invasive devices like surgical dressings and Class B includes moderately invasive devices like hypodermic needles. These require an audit by a Notified Body before the SLA grants the license.</p>
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-50">
                      <h4 className="font-bold text-primary-700 mb-2">Form MD-3 (Application)</h4>
                      <p className="text-sm text-gray-600">The initial application submitted via the SUGAM portal for Class A or B devices.</p>
                    </div>
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-50">
                      <h4 className="font-bold text-primary-700 mb-2">Form MD-5 (License)</h4>
                      <p className="text-sm text-gray-600">The final manufacturing license issued by the State Licensing Authority after successful audit and review.</p>
                    </div>
                  </div>
                </div>

                <div className="p-8 bg-gray-50 rounded-[2rem] border border-gray-100">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                      <Shield className="w-6 h-6 text-blue-600" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900">Class C & D Devices (CLA)</h3>
                  </div>
                  <p className="text-gray-600 mb-6">Class C includes high-risk devices like hemodialyzers and Class D includes critical devices like cardiac stents. These require a direct audit by CDSCO officials (CLA).</p>
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-50">
                      <h4 className="font-bold text-primary-700 mb-2">Form MD-7 (Application)</h4>
                      <p className="text-sm text-gray-600">The application for Class C or D devices, requiring extensive clinical evidence and performance data.</p>
                    </div>
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-50">
                      <h4 className="font-bold text-primary-700 mb-2">Form MD-9 (License)</h4>
                      <p className="text-sm text-gray-600">The manufacturing license issued by the Central Licensing Authority (DCGI) for high-risk devices.</p>
                    </div>
                  </div>
                </div>
              </div>

              <h3 className="text-2xl font-bold text-gray-900 mb-6">The SUGAM Portal & Application Process</h3>
              <p className="text-gray-600 mb-8">
                All applications are processed through the SUGAM online portal. This digital interface facilitates the submission, tracking, and approval of licenses. Our team manages the entire portal interaction, ensuring that all technical files, site master files, and plant master files are uploaded correctly to avoid queries and delays.
              </p>

              <h3 className="text-2xl font-bold text-gray-900 mb-6">Our Deliverables</h3>
              <ul className="space-y-4 mb-12">
                {[
                  "Preparation of Site Master File (SMF) and Plant Master File (PMF)",
                  "Technical File assembly including Device Description and Specification",
                  "Risk Management Report as per ISO 14971",
                  "Performance Evaluation Report (PER) and Clinical Evidence",
                  "QMS Documentation and Internal Audit Support",
                  "Online Application Management on SUGAM Portal"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-gray-700">
                    <CheckCircle className="w-5 h-5 text-medical-500 mt-0.5 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-gray-50 p-8 rounded-3xl border border-gray-200 h-fit sticky top-24">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Request a Quote</h3>
              <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); alert('Inquiry sent!'); }}>
                <input type="text" placeholder="Full Name" className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary-500 outline-none" required />
                <input type="email" placeholder="Email Address" className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary-500 outline-none" required />
                <input type="text" placeholder="Device Name" className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary-500 outline-none" required />
                <textarea placeholder="Specific Requirements" rows={4} className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary-500 outline-none"></textarea>
                <button className="w-full bg-primary-700 text-white py-4 rounded-xl font-bold hover:bg-primary-800 transition">Send Inquiry</button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
