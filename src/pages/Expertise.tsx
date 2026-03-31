import { motion } from 'motion/react';
import { Rocket, Code2, CheckCircle, ArrowRight, Microscope, ClipboardCheck, Route } from 'lucide-react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';

export default function Expertise() {
  return (
    <div className="pt-24">
      <SEO 
        title="Regulatory Expertise | EU MDR, SaMD, Global Compliance" 
        description="Explore our specialized expertise in EU MDR, SaMD, and global medical device regulatory compliance. Strategic consulting for complex classifications."
        canonical="/expertise"
      />
      {/* Hero Section */}
      <section className="py-20 bg-primary-900 text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-6xl font-extrabold mb-6">Our Expertise</h1>
            <p className="text-xl text-blue-100 leading-relaxed font-light">
              Specialized regulatory knowledge for the most complex medical device classifications and software.
            </p>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-1/3 h-full bg-white/5 skew-x-12 translate-x-1/2"></div>
      </section>

      {/* Main Content */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-gray-50 rounded-3xl p-10 border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-500"
            >
              <div className="flex items-center gap-5 mb-8">
                <div className="w-16 h-16 bg-blue-900 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg">
                  <Rocket className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-extrabold text-gray-900">Expedited EU MDR Approvals</h3>
                  <p className="text-medical-600 font-bold text-sm uppercase tracking-widest">Fast-Track Certification</p>
                </div>
              </div>
              <p className="text-gray-600 mb-8 leading-relaxed text-lg">
                The transition from the Medical Device Directive (MDD) to the Medical Device Regulation (EU MDR) 2017/745 has been one of the most significant shifts in the European regulatory landscape. Our knowledge transfer collaboration with Notified Bodies ensures your technical files are built precisely to their requirements, significantly expediting the approval process.
              </p>
              <p className="text-gray-600 mb-8 leading-relaxed text-lg">
                We provide end-to-end support for EU MDR compliance, including the preparation of Annex II and Annex III technical documentation, Clinical Evaluation Reports (CER), and Post-Market Surveillance (PMS) plans. Our expertise helps you navigate the increased scrutiny of Notified Bodies and ensures a smooth path to CE marking.
              </p>
              <ul className="space-y-4 mb-10">
                {["Pre-submission Notified Body meetings", "Technical file gap analysis", "Clinical evaluation consulting", "PRRC support (Article 15)", "EUDAMED & UDI implementation"].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-gray-700 font-medium">
                    <CheckCircle className="w-5 h-5 text-medical-500" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Link to="/services/eu-mdr-compliance" className="inline-flex items-center gap-2 text-primary-700 font-bold hover:gap-4 transition-all">
                Get EU MDR Support <ArrowRight className="w-5 h-5" />
              </Link>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-gray-50 rounded-3xl p-10 border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-500"
            >
              <div className="flex items-center gap-5 mb-8">
                <div className="w-16 h-16 bg-purple-600 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg">
                  <Code2 className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-extrabold text-gray-900">Technical R&D & SaMD</h3>
                  <p className="text-purple-600 font-bold text-sm uppercase tracking-widest">Software as Medical Device</p>
                </div>
              </div>
              <p className="text-gray-600 mb-8 leading-relaxed text-lg">
                Software as a Medical Device (SaMD) requires a specialized approach that combines software engineering excellence with rigorous regulatory compliance. Benefit from our in-house R&D team with over 10 years of experience in medical device development.
              </p>
              <p className="text-gray-600 mb-8 leading-relaxed text-lg">
                Our dedicated SaMD team has a proven track record with high-end software company projects, ensuring compliance with IEC 62304 (Software Lifecycle), IEC 62366-1 (Usability Engineering), and the latest FDA and EU MDR requirements for cybersecurity and AI/ML.
              </p>
              <ul className="space-y-4 mb-10">
                {["IEC 62304 Software Lifecycle", "IEC 62366 Usability Engineering", "Cybersecurity & AI/ML compliance", "Verification & Validation (V&V)", "Cloud-based SaMD architecture"].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-gray-700 font-medium">
                    <CheckCircle className="w-5 h-5 text-purple-500" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Link to="/services/rd-and-samd" className="inline-flex items-center gap-2 text-purple-700 font-bold hover:gap-4 transition-all">
                Explore SaMD Services <ArrowRight className="w-5 h-5" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Differentiation Section */}
      <section className="py-24 bg-primary-900 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-white/5 skew-x-12 translate-x-1/2"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <span className="text-medical-300 font-bold tracking-widest uppercase text-xs">What Makes Us Different</span>
            <h2 className="text-3xl md:text-5xl font-extrabold mt-4 mb-8">Strategic Global Regulatory Consulting</h2>
            <p className="text-xl text-blue-100 leading-relaxed font-light mb-8">
              We specialize in strategic regulatory consulting and creating documentation packages to meet every <strong>Essential Requirement</strong>. We coordinate with top international test facilities to manage outsourced testing services for our clients, ensuring a seamless path to compliance.
            </p>
            <p className="text-lg text-blue-100 leading-relaxed font-light">
              Our expertise extends beyond simple filing. We provide end-to-end support, from the initial classification of your device to post-market surveillance (PMS) and clinical follow-up (PMCF). We understand that regulatory compliance is a continuous journey, and we are here to ensure your products remain compliant throughout their entire lifecycle.
            </p>
            
            <div className="mt-16 grid sm:grid-cols-3 gap-8 text-left">
              {[
                { icon: <Microscope className="w-8 h-8" />, title: "Testing Coordination", desc: "We manage relationships with global ISO 17025 accredited laboratories for biocompatibility, sterilization, and electrical safety validation." },
                { icon: <ClipboardCheck className="w-8 h-8" />, title: "Technical File Assembly", desc: "Meticulous documentation packages including GSPR checklists, Risk Management (ISO 14971), and Clinical Evaluation Reports (CER)." },
                { icon: <Route className="w-8 h-8" />, title: "Global Market Entry", desc: "Optimized strategies for US, EU, India, and Brazil market entry through established local alliances and deep regulatory knowledge." }
              ].map((item, idx) => (
                <div key={idx} className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20 hover:bg-white/20 transition">
                  <div className="text-medical-300 mb-5">{item.icon}</div>
                  <h4 className="font-bold text-xl mb-3">{item.title}</h4>
                  <p className="text-sm text-blue-100 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
