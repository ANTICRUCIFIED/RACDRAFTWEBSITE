import { CheckCircle, Microscope, Shield, Zap, FileText } from 'lucide-react';
import { motion } from 'motion/react';
import SEO from '../components/SEO';

export default function CDSCOClinical() {
  return (
    <div className="pt-24">
      <SEO 
        title="CDSCO Clinical Investigation Consulting | MD-22, MD-23, MD-24, MD-25" 
        description="Expert guidance for CDSCO clinical investigation permissions in India. We handle MD-22, MD-23, MD-24, and MD-25 applications for medical devices and IVDs."
        canonical="/services/cdsco-clinical-investigation"
      />
      <section className="bg-primary-900 text-white py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <span className="text-medical-300 font-bold tracking-widest uppercase text-xs">CDSCO India</span>
            <h1 className="text-4xl md:text-5xl font-extrabold mt-4 mb-6">Clinical Investigation Consulting</h1>
            <p className="text-xl text-blue-100 leading-relaxed">
              Expert guidance for obtaining MD-22, MD-23, MD-24, and MD-25 permissions for clinical investigation of medical devices.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Navigating Clinical Investigations in India</h2>
              <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                Clinical investigation is the cornerstone of demonstrating the safety and performance of high-risk medical devices (Class C and D) and novel technologies. Under the Medical Devices Rules, 2017, the CDSCO requires a rigorous and ethically sound process for conducting these studies. This involves not only the Central Licensing Authority (CLA) but also registered **Ethics Committees (EC)** and qualified investigators.
              </p>
              <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                The process begins with the development of a comprehensive **Clinical Investigation Plan (CIP)** and an **Investigator's Brochure (IB)**. These documents must be reviewed and approved by both the Ethics Committee and the CDSCO before any subjects can be enrolled.
              </p>
              
              <div className="space-y-8 mb-12">
                <div className="p-8 bg-gray-50 rounded-[2rem] border border-gray-100">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
                      <FileText className="w-6 h-6 text-orange-600" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900">Investigational Medical Devices</h3>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-50">
                      <h4 className="font-bold text-primary-700 mb-2">Form MD-22 & MD-23</h4>
                      <p className="text-sm text-gray-600">Application (MD-22) and Grant (MD-23) of permission to conduct a clinical investigation of an investigational medical device. This is mandatory for devices that do not have a predicate in the Indian market.</p>
                    </div>
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-50">
                      <h4 className="font-bold text-primary-700 mb-2">Ethics Committee Approval</h4>
                      <p className="text-sm text-gray-600">All clinical investigations must be approved by an Ethics Committee registered with the CDSCO to ensure the protection of human subjects.</p>
                    </div>
                  </div>
                </div>

                <div className="p-8 bg-gray-50 rounded-[2rem] border border-gray-100">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                      <Shield className="w-6 h-6 text-blue-600" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900">New In Vitro Diagnostics (IVDs)</h3>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-50">
                      <h4 className="font-bold text-primary-700 mb-2">Form MD-24 & MD-25</h4>
                      <p className="text-sm text-gray-600">Application (MD-24) and Grant (MD-25) of permission to conduct a performance evaluation of a new IVD. This focuses on analytical and clinical performance characteristics.</p>
                    </div>
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-50">
                      <h4 className="font-bold text-primary-700 mb-2">GCP Compliance</h4>
                      <p className="text-sm text-gray-600">All studies must be conducted in accordance with Good Clinical Practice (GCP) guidelines to ensure data integrity and subject safety.</p>
                    </div>
                  </div>
                </div>
              </div>

              <h3 className="text-2xl font-bold text-gray-900 mb-6">Our Clinical Investigation Consulting Services</h3>
              <ul className="space-y-4 mb-12">
                {[
                  "Preparation of Clinical Investigation Plan (CIP) and Investigator's Brochure (IB)",
                  "Support for Ethics Committee (EC) approval and registration",
                  "Preparation of Case Report Forms (CRFs) and Informed Consent Documents (ICDs)",
                  "Management of application for MD-22/23/24/25 on SUGAM portal",
                  "Coordination with Clinical Research Organizations (CROs) and trial sites",
                  "Support for clinical investigation reports and data analysis",
                  "Compliance with Good Clinical Practice (GCP) guidelines"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-gray-700">
                    <CheckCircle className="w-5 h-5 text-medical-500 mt-0.5 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-gray-50 p-8 rounded-3xl border border-gray-200 h-fit sticky top-24">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Clinical Inquiry</h3>
              <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); alert('Inquiry sent!'); }}>
                <input type="text" placeholder="Full Name" className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary-500 outline-none" required />
                <input type="email" placeholder="Email Address" className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary-500 outline-none" required />
                <input type="text" placeholder="Device Class" className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary-500 outline-none" required />
                <textarea placeholder="Clinical Study Details" rows={4} className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary-500 outline-none"></textarea>
                <button className="w-full bg-primary-700 text-white py-4 rounded-xl font-bold hover:bg-primary-800 transition">Send Inquiry</button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
