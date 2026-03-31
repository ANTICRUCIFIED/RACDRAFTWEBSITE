import { CheckCircle, Shield, Zap, FileText, Globe } from 'lucide-react';
import { motion } from 'motion/react';
import SEO from '../components/SEO';

export default function EUMDR() {
  return (
    <div className="pt-24">
      <SEO 
        title="EU MDR 2017/745 Compliance Consulting | Technical Documentation" 
        description="Expert consulting for EU MDR compliance. We help manufacturers transition to the European Medical Device Regulation with technical documentation and clinical evaluations."
        canonical="/services/eu-mdr-compliance"
      />
      <section className="bg-primary-900 text-white py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <span className="text-medical-300 font-bold tracking-widest uppercase text-xs">European Union Regulatory</span>
            <h1 className="text-4xl md:text-5xl font-extrabold mt-4 mb-6">EU MDR 2017/745 Compliance</h1>
            <p className="text-xl text-blue-100 leading-relaxed">
              Expert guidance for navigating the complex transition to the European Medical Device Regulation (EU MDR).
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Navigating the EU MDR 2017/745 Transition</h2>
              <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                The European Medical Device Regulation (EU MDR) 2017/745 replaced the previous Medical Device Directive (MDD) and Active Implantable Medical Device Directive (AIMDD). This shift has introduced more stringent requirements for clinical evidence, post-market surveillance, and transparency across the European Union.
              </p>
              <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                One of the most significant changes is the reclassification of many devices and the increased scrutiny from **Notified Bodies**. Manufacturers must now provide more robust **Clinical Evaluation Reports (CER)** and implement a comprehensive **Post-Market Clinical Follow-up (PMCF)** system.
              </p>
              
              <div className="grid sm:grid-cols-2 gap-8 mb-12">
                <div className="p-6 bg-gray-50 rounded-2xl border border-gray-100">
                  <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
                    <FileText className="w-6 h-6 text-blue-600" />
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2">Technical Documentation (Annex II & III)</h3>
                  <p className="text-sm text-gray-600">The MDR requires a more detailed Technical File (Annex II) and a Technical File for Post-Market Surveillance (Annex III). We specialize in assembling these complex dossiers to ensure compliance with the latest standards.</p>
                </div>
                <div className="p-6 bg-gray-50 rounded-2xl border border-gray-100">
                  <div className="w-12 h-12 bg-medical-100 rounded-xl flex items-center justify-center mb-4">
                    <Shield className="w-6 h-6 text-medical-700" />
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2">EUDAMED & UDI Implementation</h3>
                  <p className="text-sm text-gray-600">The European Database on Medical Devices (EUDAMED) and the Unique Device Identification (UDI) system are central to MDR transparency. We assist in registration and data management for these critical systems.</p>
                </div>
              </div>

              <h3 className="text-2xl font-bold text-gray-900 mb-6">The Role of the PRRC</h3>
              <p className="text-gray-600 mb-8 leading-relaxed">
                Under Article 15 of the MDR, every manufacturer must have at least one **Person Responsible for Regulatory Compliance (PRRC)**. This individual is responsible for ensuring that the conformity of the devices is appropriately checked, that technical documentation is kept up-to-date, and that post-market surveillance obligations are met. We provide strategic consulting to help your PRRC navigate these responsibilities.
              </p>

              <h3 className="text-2xl font-bold text-gray-900 mb-6">Our EU MDR Compliance Services</h3>
              <ul className="space-y-4 mb-12">
                {[
                  "Gap analysis of existing MDD/AIMDD technical files",
                  "Preparation of MDR-compliant Technical Documentation (Annex II & III)",
                  "Clinical Evaluation Report (CER) updates and gap analysis",
                  "Post-Market Surveillance (PMS) and PMCF plan development",
                  "Periodic Safety Update Report (PSUR) preparation",
                  "UDI implementation and EUDAMED registration support",
                  "Quality Management System (QMS) updates for ISO 13485:2016",
                  "Person Responsible for Regulatory Compliance (PRRC) support",
                  "Coordination with Notified Bodies for conformity assessment"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-gray-700">
                    <CheckCircle className="w-5 h-5 text-medical-500 mt-0.5 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-gray-50 p-8 rounded-3xl border border-gray-200 h-fit sticky top-24">
              <h3 className="text-xl font-bold text-gray-900 mb-6">EU MDR Consultation</h3>
              <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); alert('Inquiry sent!'); }}>
                <input type="text" placeholder="Full Name" className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary-500 outline-none" required />
                <input type="email" placeholder="Email Address" className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary-500 outline-none" required />
                <input type="text" placeholder="Device Classification (I, IIa, IIb, III)" className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary-500 outline-none" required />
                <textarea placeholder="Current Certification Status" rows={4} className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary-500 outline-none"></textarea>
                <button className="w-full bg-primary-700 text-white py-4 rounded-xl font-bold hover:bg-primary-800 transition">Send Inquiry</button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
