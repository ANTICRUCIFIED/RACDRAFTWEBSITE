import { CheckCircle, Shield, Zap, FileText } from 'lucide-react';
import { motion } from 'motion/react';
import SEO from '../components/SEO';

export default function CDSCOLoan() {
  return (
    <div className="pt-24">
      <SEO 
        title="CDSCO Loan License Consulting | MD-4, MD-6, MD-8, MD-10" 
        description="Expert guidance for obtaining CDSCO loan licenses for medical device manufacturing in India. We handle MD-4, MD-6, MD-8, and MD-10 applications."
        canonical="/services/cdsco-loan-license"
      />
      <section className="bg-primary-900 text-white py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <span className="text-medical-300 font-bold tracking-widest uppercase text-xs">CDSCO India</span>
            <h1 className="text-4xl md:text-5xl font-extrabold mt-4 mb-6">Loan License Consulting</h1>
            <p className="text-xl text-blue-100 leading-relaxed">
              Expert guidance for obtaining MD-4, MD-6, MD-8, and MD-10 loan licenses for medical device manufacturing.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Leveraging Existing Infrastructure with Loan Licensing</h2>
              <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                A **Loan License** is a strategic regulatory mechanism under the Medical Devices Rules, 2017, that allows a company (the "Loan Licensee") to manufacture medical devices using the licensed manufacturing facilities of another company (the "Host Manufacturer"). This model is particularly beneficial for startups, R&D-focused firms, and international companies looking to manufacture locally in India without the immediate capital expenditure of building their own facility.
              </p>
              <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                The Loan Licensee remains responsible for the quality, safety, and performance of the devices, while the Host Manufacturer provides the infrastructure, equipment, and sometimes the personnel. A robust **Quality Agreement** and a **Tripartite Agreement** are essential to clearly define the roles and responsibilities of each party.
              </p>
              
              <div className="space-y-8 mb-12">
                <div className="p-8 bg-gray-50 rounded-[2rem] border border-gray-100">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
                      <FileText className="w-6 h-6 text-orange-600" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900">Class A & B Loan Licenses</h3>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-50">
                      <h4 className="font-bold text-primary-700 mb-2">Form MD-4 & MD-6</h4>
                      <p className="text-sm text-gray-600">Application (MD-4) and Grant (MD-6) of a loan license for Class A or Class B medical devices. These are typically managed by the State Licensing Authority (SLA).</p>
                    </div>
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-50">
                      <h4 className="font-bold text-primary-700 mb-2">Key Requirements</h4>
                      <p className="text-sm text-gray-600">Verification of the host's valid manufacturing license (MD-5) and adequacy of their facility for the proposed devices.</p>
                    </div>
                  </div>
                </div>

                <div className="p-8 bg-gray-50 rounded-[2rem] border border-gray-100">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                      <Shield className="w-6 h-6 text-blue-600" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900">Class C & D Loan Licenses</h3>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-50">
                      <h4 className="font-bold text-primary-700 mb-2">Form MD-8 & MD-10</h4>
                      <p className="text-sm text-gray-600">Application (MD-8) and Grant (MD-10) of a loan license for Class C or Class D medical devices. These are managed by the Central Licensing Authority (CLA).</p>
                    </div>
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-50">
                      <h4 className="font-bold text-primary-700 mb-2">Audit & Inspection</h4>
                      <p className="text-sm text-gray-600">Rigorous inspection of the host facility by CDSCO officials to ensure compliance with Quality Management System (QMS) requirements.</p>
                    </div>
                  </div>
                </div>
              </div>

              <h3 className="text-2xl font-bold text-gray-900 mb-6">Our Loan License Consulting Services</h3>
              <ul className="space-y-4 mb-12">
                {[
                  "Identification and audit of potential contract manufacturing sites",
                  "Preparation of tripartite agreements and quality agreements",
                  "Technical File and Site Master File review for the loan site",
                  "Verification of existing manufacturing license of the host site",
                  "Application submission and follow-up on SUGAM portal",
                  "Compliance monitoring and audit support"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-gray-700">
                    <CheckCircle className="w-5 h-5 text-medical-500 mt-0.5 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-gray-50 p-8 rounded-3xl border border-gray-200 h-fit sticky top-24">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Loan License Inquiry</h3>
              <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); alert('Inquiry sent!'); }}>
                <input type="text" placeholder="Full Name" className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary-500 outline-none" required />
                <input type="email" placeholder="Email Address" className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary-500 outline-none" required />
                <input type="text" placeholder="Host Facility Details" className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary-500 outline-none" required />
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
