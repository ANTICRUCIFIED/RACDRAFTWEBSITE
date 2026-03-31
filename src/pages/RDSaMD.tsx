import { CheckCircle, Shield, Zap, FileText, Code, Microscope } from 'lucide-react';
import { motion } from 'motion/react';
import SEO from '../components/SEO';

export default function RDSaMD() {
  return (
    <div className="pt-24">
      <SEO 
        title="R&D and SaMD Consulting | Software as a Medical Device" 
        description="Expert consulting for medical device R&D and Software as a Medical Device (SaMD). We guide manufacturers through IEC 62304 and IEC 62366-1 compliance."
        canonical="/services/rd-and-samd"
      />
      <section className="bg-primary-900 text-white py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <span className="text-medical-300 font-bold tracking-widest uppercase text-xs">Specialized Consulting</span>
            <h1 className="text-4xl md:text-5xl font-extrabold mt-4 mb-6">R&D and SaMD Consulting</h1>
            <p className="text-xl text-blue-100 leading-relaxed">
              Expert guidance for research and development of medical devices and software as a medical device (SaMD).
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Bridging Innovation and Compliance in R&D</h2>
              <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                Research and Development (R&D) is the heartbeat of the medical device industry. However, without a clear regulatory strategy from day one, even the most innovative products can face significant delays. We specialize in integrating regulatory requirements into the early stages of the R&D lifecycle, ensuring that your design inputs, verification, and validation are built on a compliant foundation.
              </p>
              <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                **Software as a Medical Device (SaMD)** is a rapidly growing sector that presents unique challenges. According to the IMDRF, SaMD is defined as "software intended to be used for one or more medical purposes that perform these purposes without being part of a hardware medical device." Unlike traditional hardware, SaMD requires specialized expertise in software lifecycle management, cybersecurity, and iterative development processes that still meet the rigorous standards of medical device regulations.
              </p>
              
              <div className="grid sm:grid-cols-2 gap-8 mb-12">
                <div className="p-6 bg-gray-50 rounded-2xl border border-gray-100">
                  <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
                    <Code className="w-6 h-6 text-blue-600" />
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2">IEC 62304 & ISO 14971</h3>
                  <p className="text-sm text-gray-600">The international standard for medical device software lifecycle processes (**IEC 62304**) and risk management (**ISO 14971**). We guide you through software development, maintenance, risk management, and configuration management.</p>
                </div>
                <div className="p-6 bg-gray-50 rounded-2xl border border-gray-100">
                  <div className="w-12 h-12 bg-medical-100 rounded-xl flex items-center justify-center mb-4">
                    <Microscope className="w-6 h-6 text-medical-700" />
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2">Usability (IEC 62366-1)</h3>
                  <p className="text-sm text-gray-600">Usability engineering is critical for both hardware and software. We help you implement a usability engineering process that minimizes use-errors and ensures patient safety according to **IEC 62366-1**.</p>
                </div>
              </div>

              <h3 className="text-2xl font-bold text-gray-900 mb-6">Cybersecurity & AI/ML in Medical Devices</h3>
              <p className="text-gray-600 mb-8 leading-relaxed">
                With the increasing connectivity of medical devices, cybersecurity has become a top priority for regulators like the USFDA and EU MDR. We provide comprehensive support in cybersecurity risk assessment, vulnerability management, and the preparation of a **"Cybersecurity Bill of Materials" (CBOM)**.
              </p>
              <p className="text-gray-600 mb-8 leading-relaxed">
                Furthermore, for devices incorporating **Artificial Intelligence (AI) and Machine Learning (ML)**, we help navigate the evolving landscape of "Change Control Plans" and "Algorithm Change Protocols" to ensure continuous compliance as the software learns and evolves.
              </p>

              <h3 className="text-2xl font-bold text-gray-900 mb-6">Our R&D and SaMD Consulting Services</h3>
              <ul className="space-y-4 mb-12">
                {[
                  "Regulatory strategy for early-stage R&D and novel technologies",
                  "Support for IEC 62304 software lifecycle management and documentation",
                  "Cybersecurity risk assessment and documentation (FDA and EU MDR)",
                  "Usability engineering and human factors testing (IEC 62366-1)",
                  "Preparation of software validation and verification reports",
                  "Guidance on AI/ML enabled medical device regulations",
                  "Assistance with clinical evaluation for novel SaMD products",
                  "Support for interoperability and data privacy compliance"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-gray-700">
                    <CheckCircle className="w-5 h-5 text-medical-500 mt-0.5 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-gray-50 p-8 rounded-3xl border border-gray-200 h-fit sticky top-24">
              <h3 className="text-xl font-bold text-gray-900 mb-6">R&D/SaMD Consultation</h3>
              <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); alert('Inquiry sent!'); }}>
                <input type="text" placeholder="Full Name" className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary-500 outline-none" required />
                <input type="email" placeholder="Email Address" className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary-500 outline-none" required />
                <input type="text" placeholder="Project Type (R&D or SaMD)" className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary-500 outline-none" required />
                <textarea placeholder="Unique Features & Challenges" rows={4} className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary-500 outline-none"></textarea>
                <button className="w-full bg-primary-700 text-white py-4 rounded-xl font-bold hover:bg-primary-800 transition">Send Inquiry</button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
