import { CheckCircle, Shield, Zap, FileText, Globe } from 'lucide-react';
import { motion } from 'motion/react';
import SEO from '../components/SEO';

export default function Anvisa() {
  return (
    <div className="pt-24">
      <SEO 
        title="Anvisa Brazil Approval Consulting | BGMP Compliance" 
        description="Expert consulting for Anvisa registration in Brazil. We provide local representation and BGMP compliance support for medical device manufacturers."
        canonical="/services/anvisa-brazil-approval"
      />
      <section className="bg-primary-900 text-white py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <span className="text-medical-300 font-bold tracking-widest uppercase text-xs">Brazil Regulatory</span>
            <h1 className="text-4xl md:text-5xl font-extrabold mt-4 mb-6">Anvisa Brazil Approval</h1>
            <p className="text-xl text-blue-100 leading-relaxed">
              Expert guidance for obtaining Anvisa registration and market access in Brazil through our local alliances.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Unlocking the Brazilian Medical Device Market</h2>
              <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                Brazil is one of the largest medical device markets in Latin America, but it is also one of the most complex from a regulatory perspective. The **Agência Nacional de Vigilância Sanitária (Anvisa)** is the governing body that oversees the registration and surveillance of medical devices.
              </p>
              <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                A critical requirement for foreign manufacturers is the appointment of a **Brazil Registration Holder (BRH)**. The BRH is a local company that holds the product registration and acts as the legal representative before Anvisa. Through our strategic local alliances, we provide expedited pathways for BRH services and registration.
              </p>
              
              <div className="grid sm:grid-cols-2 gap-8 mb-12">
                <div className="p-6 bg-gray-50 rounded-2xl border border-gray-100">
                  <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
                    <Globe className="w-6 h-6 text-blue-600" />
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2">BGMP (BPF) & MDSAP</h3>
                  <p className="text-sm text-gray-600">Brazilian Good Manufacturing Practices (**BGMP**) certification is mandatory for Class III and IV devices. We assist in preparing for Anvisa audits or leveraging the **Medical Device Single Audit Program (MDSAP)** to expedite this process.</p>
                </div>
                <div className="p-6 bg-gray-50 rounded-2xl border border-gray-100">
                  <div className="w-12 h-12 bg-medical-100 rounded-xl flex items-center justify-center mb-4">
                    <Shield className="w-6 h-6 text-medical-700" />
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2">INMETRO & ANATEL</h3>
                  <p className="text-sm text-gray-600">Many electrical medical devices require **INMETRO** certification for safety, and devices with wireless capabilities require **ANATEL** certification. We coordinate these third-party certifications as part of your overall Anvisa strategy.</p>
                </div>
              </div>

              <h3 className="text-2xl font-bold text-gray-900 mb-6">Registration Pathways: Notificação vs. Registro</h3>
              <p className="text-gray-600 mb-8 leading-relaxed">
                Anvisa uses two primary pathways for market access. **Notificação** is a simplified process for Class I and II (low-risk) devices, while **Registro** is a more rigorous process for Class III and IV (high-risk) devices, requiring a full technical dossier and BGMP certification. Our experts help you determine the correct classification and pathway to minimize time-to-market.
              </p>

              <h3 className="text-2xl font-bold text-gray-900 mb-6">Our Comprehensive Anvisa Services</h3>
              <ul className="space-y-4 mb-12">
                {[
                  "Strategic assessment of Anvisa registration pathways (Notificação vs. Registro)",
                  "Support for BGMP (Boas Práticas de Fabricação) certification and audits",
                  "Preparation of the registration dossier in Portuguese",
                  "Coordination of INMETRO and ANATEL certifications where required",
                  "Management of interactions with Anvisa and response to technical requirements",
                  "Support for Brazil Registration Holder (BRH) selection and management",
                  "Post-market surveillance and vigilance reporting in Brazil",
                  "Assistance with registration renewals and amendments"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-gray-700">
                    <CheckCircle className="w-5 h-5 text-medical-500 mt-0.5 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-gray-50 p-8 rounded-3xl border border-gray-200 h-fit sticky top-24">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Anvisa Consultation</h3>
              <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); alert('Inquiry sent!'); }}>
                <input type="text" placeholder="Full Name" className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary-500 outline-none" required />
                <input type="email" placeholder="Email Address" className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary-500 outline-none" required />
                <input type="text" placeholder="Device Classification (I, II, III, IV)" className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary-500 outline-none" required />
                <textarea placeholder="Current International Approvals" rows={4} className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary-500 outline-none"></textarea>
                <button className="w-full bg-primary-700 text-white py-4 rounded-xl font-bold hover:bg-primary-800 transition">Send Inquiry</button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
