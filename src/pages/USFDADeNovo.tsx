import { CheckCircle, Shield, Zap, FileText } from 'lucide-react';
import { motion } from 'motion/react';
import SEO from '../components/SEO';

export default function USFDADeNovo() {
  return (
    <div className="pt-24">
      <SEO 
        title="USFDA De Novo Classification Consulting | Novel Devices" 
        description="Expert consulting for USFDA De Novo classification requests. We help manufacturers of novel medical devices without predicates obtain US market clearance."
        canonical="/services/usfda-deno-classification"
      />
      <section className="bg-primary-900 text-white py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <span className="text-medical-300 font-bold tracking-widest uppercase text-xs">USFDA Regulatory</span>
            <h1 className="text-4xl md:text-5xl font-extrabold mt-4 mb-6">De Novo Classification</h1>
            <p className="text-xl text-blue-100 leading-relaxed">
              Expert guidance for novel medical devices with low to moderate risk that lack a legally marketed predicate device.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Pioneering Novel Device Clearance: The De Novo Pathway</h2>
              <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                The **De Novo classification process** provides a pathway to classify novel medical devices that are low to moderate risk but for which there is no legally marketed predicate device. Traditionally, such devices would be automatically classified as Class III (high risk), requiring a PMA. The De Novo process allows them to be reclassified as Class I or Class II.
              </p>
              <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                This pathway is essential for innovative technologies that don't fit into existing product codes. It requires a robust **risk-benefit analysis** to demonstrate that general controls, or general and **special controls**, provide reasonable assurance of safety and effectiveness.
              </p>
              
              <div className="grid sm:grid-cols-2 gap-8 mb-12">
                <div className="p-6 bg-gray-50 rounded-2xl border border-gray-100">
                  <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
                    <FileText className="w-6 h-6 text-blue-600" />
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2">Risk-Based Classification</h3>
                  <p className="text-sm text-gray-600">The De Novo request must include a detailed identification of all risks and the specific controls (e.g., performance testing, labeling) used to mitigate them.</p>
                </div>
                <div className="p-6 bg-gray-50 rounded-2xl border border-gray-100">
                  <div className="w-12 h-12 bg-medical-100 rounded-xl flex items-center justify-center mb-4">
                    <Shield className="w-6 h-6 text-medical-700" />
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2">Establishing a New Predicate</h3>
                  <p className="text-sm text-gray-600">Once a De Novo request is granted, the device can serve as a predicate for future 510(k) submissions, creating a new product classification.</p>
                </div>
              </div>

              <h3 className="text-2xl font-bold text-gray-900 mb-6">Our USFDA De Novo Consulting Services</h3>
              <ul className="space-y-4 mb-12">
                {[
                  "Strategic assessment of De Novo eligibility and risk profile",
                  "Preparation of the De Novo request submission package",
                  "Development of a comprehensive risk-benefit analysis",
                  "Support for pre-submission (Q-Sub) meetings with FDA",
                  "Assistance in proposing special controls for the new classification",
                  "Review of performance testing and clinical data",
                  "Management of FDA interactions and additional information requests",
                  "Support for subsequent 510(k) submissions for similar devices"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-gray-700">
                    <CheckCircle className="w-5 h-5 text-medical-500 mt-0.5 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-gray-50 p-8 rounded-3xl border border-gray-200 h-fit sticky top-24">
              <h3 className="text-xl font-bold text-gray-900 mb-6">De Novo Consultation</h3>
              <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); alert('Inquiry sent!'); }}>
                <input type="text" placeholder="Full Name" className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary-500 outline-none" required />
                <input type="email" placeholder="Email Address" className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary-500 outline-none" required />
                <input type="text" placeholder="Novel Device Type" className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary-500 outline-none" required />
                <textarea placeholder="Unique Features & Risks" rows={4} className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary-500 outline-none"></textarea>
                <button className="w-full bg-primary-700 text-white py-4 rounded-xl font-bold hover:bg-primary-800 transition">Send Inquiry</button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
