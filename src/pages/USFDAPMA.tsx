import { CheckCircle, Shield, Zap, FileText } from 'lucide-react';
import { motion } from 'motion/react';
import SEO from '../components/SEO';

export default function USFDAPMA() {
  return (
    <div className="pt-24">
      <SEO 
        title="USFDA PMA Consulting | Premarket Approval for Class III Devices" 
        description="Expert consulting for USFDA Premarket Approval (PMA) applications. We guide manufacturers through the most stringent regulatory review for Class III medical devices."
        canonical="/services/usfda-pma-submission"
      />
      <section className="bg-primary-900 text-white py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <span className="text-medical-300 font-bold tracking-widest uppercase text-xs">USFDA Regulatory</span>
            <h1 className="text-4xl md:text-5xl font-extrabold mt-4 mb-6">Premarket Approval (PMA)</h1>
            <p className="text-xl text-blue-100 leading-relaxed">
              Expert guidance for Class III medical devices requiring the most stringent regulatory review by USFDA.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <h2 className="text-3xl font-bold text-gray-900 mb-8">The Gold Standard of USFDA Review: Premarket Approval (PMA)</h2>
              <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                **Premarket Approval (PMA)** is the most stringent type of device marketing application required by the USFDA. It is the process of scientific and regulatory review to evaluate the safety and effectiveness of **Class III medical devices**. These are devices that support or sustain human life, are of substantial importance in preventing impairment of human health, or present a potential, unreasonable risk of illness or injury.
              </p>
              <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                Unlike the 510(k) process, which relies on "substantial equivalence" to a predicate device, a PMA requires the manufacturer to provide **valid scientific evidence**—typically from well-controlled clinical trials—to demonstrate that the device is safe and effective for its intended use.
              </p>
              
              <div className="grid sm:grid-cols-2 gap-8 mb-12">
                <div className="p-6 bg-gray-50 rounded-2xl border border-gray-100">
                  <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
                    <FileText className="w-6 h-6 text-blue-600" />
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2">Modular vs. Traditional PMA</h3>
                  <p className="text-sm text-gray-600">The **Modular PMA** allows for the submission of individual sections (modules) as they are completed, facilitating earlier feedback from the FDA. The **Traditional PMA** is a single, complete submission.</p>
                </div>
                <div className="p-6 bg-gray-50 rounded-2xl border border-gray-100">
                  <div className="w-12 h-12 bg-medical-100 rounded-xl flex items-center justify-center mb-4">
                    <Shield className="w-6 h-6 text-medical-700" />
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2">Pre-Approval Inspection (PAI)</h3>
                  <p className="text-sm text-gray-600">The FDA will conduct a mandatory inspection of the manufacturing facility to ensure compliance with the **Quality System Regulation (21 CFR 820)** before a PMA can be approved.</p>
                </div>
              </div>

              <h3 className="text-2xl font-bold text-gray-900 mb-6">Our USFDA PMA Consulting Services</h3>
              <ul className="space-y-4 mb-12">
                {[
                  "Development of a comprehensive PMA strategy and timeline",
                  "Coordination of pre-submission meetings (Q-Sub) with FDA",
                  "Preparation of the PMA submission package (Modular or Traditional)",
                  "Scientific and clinical data analysis and presentation",
                  "Review of manufacturing processes and quality systems (21 CFR 820)",
                  "Management of FDA advisory committee meetings",
                  "Support for post-approval studies and annual reporting",
                  "Assistance with PMA supplements for device changes"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-gray-700">
                    <CheckCircle className="w-5 h-5 text-medical-500 mt-0.5 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-gray-50 p-8 rounded-3xl border border-gray-200 h-fit sticky top-24">
              <h3 className="text-xl font-bold text-gray-900 mb-6">PMA Consultation</h3>
              <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); alert('Inquiry sent!'); }}>
                <input type="text" placeholder="Full Name" className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary-500 outline-none" required />
                <input type="email" placeholder="Email Address" className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary-500 outline-none" required />
                <input type="text" placeholder="Device Class III Type" className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary-500 outline-none" required />
                <textarea placeholder="Clinical Trial Status" rows={4} className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary-500 outline-none"></textarea>
                <button className="w-full bg-primary-700 text-white py-4 rounded-xl font-bold hover:bg-primary-800 transition">Send Inquiry</button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
