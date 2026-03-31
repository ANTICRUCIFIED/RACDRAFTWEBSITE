import { CheckCircle, Shield, Zap, FileText } from 'lucide-react';
import { motion } from 'motion/react';
import SEO from '../components/SEO';

export default function USFDA510k() {
  return (
    <div className="pt-24">
      <SEO 
        title="USFDA 510(k) Submission Consulting | Premarket Notification" 
        description="Expert consulting for USFDA 510(k) premarket notifications. We help medical device manufacturers demonstrate substantial equivalence for US market clearance."
        canonical="/services/usfda-510k-submission"
      />
      <section className="bg-primary-900 text-white py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <span className="text-medical-300 font-bold tracking-widest uppercase text-xs">USFDA Regulatory</span>
            <h1 className="text-4xl md:text-5xl font-extrabold mt-4 mb-6">510(k) Premarket Notification</h1>
            <p className="text-xl text-blue-100 leading-relaxed">
              Expert guidance for demonstrating substantial equivalence and obtaining US market clearance for medical devices.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Understanding the 510(k) Premarket Notification</h2>
              <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                A 510(k) is a premarket submission made to the FDA to demonstrate that a medical device is **substantially equivalent (SE)** to a legally marketed device (known as a **predicate device**) that is not subject to Premarket Approval (PMA). Demonstrating substantial equivalence means the new device is as safe and effective as the predicate.
              </p>
              <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                The 510(k) pathway is the most common route for Class II medical devices to enter the U.S. market. It requires a detailed comparison of the new device's intended use and technological characteristics with those of the predicate device.
              </p>

              <div className="grid sm:grid-cols-2 gap-8 mb-12">
                <div className="p-6 bg-gray-50 rounded-2xl border border-gray-100">
                  <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
                    <FileText className="w-6 h-6 text-blue-600" />
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2">Types of 510(k) Submissions</h3>
                  <ul className="text-sm text-gray-600 space-y-2">
                    <li><strong>Traditional:</strong> The standard submission for any new device.</li>
                    <li><strong>Abbreviated:</strong> Relies on FDA guidance documents or special controls.</li>
                    <li><strong>Special:</strong> For modifications to the manufacturer's own cleared device.</li>
                  </ul>
                </div>
                <div className="p-6 bg-gray-50 rounded-2xl border border-gray-100">
                  <div className="w-12 h-12 bg-medical-100 rounded-xl flex items-center justify-center mb-4">
                    <Shield className="w-6 h-6 text-medical-700" />
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2">The eSTAR Requirement</h3>
                  <p className="text-sm text-gray-600">As of October 1, 2023, all 510(k) submissions must be submitted electronically using the eSTAR (electronic Submission Template And Resource) PDF. Our team is fully proficient in this mandatory format.</p>
                </div>
              </div>

              <h3 className="text-2xl font-bold text-gray-900 mb-6">Key Components of a 510(k) Submission</h3>
              <p className="text-gray-600 mb-8 leading-relaxed">
                A successful 510(k) requires more than just a comparison. It must include performance testing (bench testing), biocompatibility data, software validation (if applicable), and clear labeling. We provide a comprehensive gap analysis to ensure your data meets FDA's rigorous standards before submission, minimizing the risk of "Refuse to Accept" (RTA) or "Additional Information" (AI) requests.
              </p>

              <h3 className="text-2xl font-bold text-gray-900 mb-6">Our 510(k) Consulting Services</h3>
              <ul className="space-y-4 mb-12">
                {[
                  "Identification of appropriate predicate device(s)",
                  "Preparation of the 510(k) submission package using eSTAR",
                  "Performance testing data review and gap analysis",
                  "Biocompatibility and sterilization validation review",
                  "Software validation and cybersecurity documentation",
                  "Labeling and Instructions for Use (IFU) review",
                  "Management of FDA interactions and RTA (Refuse to Accept) responses",
                  "Support for AI/ML enabled medical devices"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-gray-700">
                    <CheckCircle className="w-5 h-5 text-medical-500 mt-0.5 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-gray-50 p-8 rounded-3xl border border-gray-200 h-fit sticky top-24">
              <h3 className="text-xl font-bold text-gray-900 mb-6">510(k) Consultation</h3>
              <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); alert('Inquiry sent!'); }}>
                <input type="text" placeholder="Full Name" className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary-500 outline-none" required />
                <input type="email" placeholder="Email Address" className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary-500 outline-none" required />
                <input type="text" placeholder="Device Classification" className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary-500 outline-none" required />
                <textarea placeholder="Predicate Device Info (if any)" rows={4} className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary-500 outline-none"></textarea>
                <button className="w-full bg-primary-700 text-white py-4 rounded-xl font-bold hover:bg-primary-800 transition">Send Inquiry</button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
