import { 
  Globe, 
  Award, 
  FileCheck, 
  Users, 
  Microscope, 
  Globe2, 
  Flag, 
  Shield, 
  CircleDollarSign, 
  CheckCircle, 
  Rocket, 
  Code2, 
  BadgeCheck, 
  Star, 
  ArrowRight, 
  ArrowDown, 
  Calendar,
  MapPin,
  Building2,
  Mail,
  Send,
  Clock,
  ClipboardCheck,
  Route,
  ShieldCheck
} from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';

export default function Home() {
  return (
    <>
      <SEO 
        title="Global Medical Device Regulatory Consulting Experts" 
        description="Expert regulatory consulting for medical devices. Specializing in CDSCO India, USFDA, EU MDR, and Anvisa Brazil compliance. 10+ years of R&D and regulatory experience."
        canonical="/"
      />
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 gradient-hero overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px' }}></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm border border-white/30 rounded-full px-4 py-2 mb-8"
            >
              <Globe className="w-4 h-4 text-white" />
              <span className="text-white font-medium text-sm">Expedited Anvisa Approvals through our Local Alliances in Brazil</span>
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-7xl font-extrabold text-white leading-tight mb-8"
            >
              Medical Device Regulatory Consulting Experts
              <span className="block text-3xl md:text-4xl lg:text-5xl mt-4 font-bold text-blue-200">
                Navigating CDSCO, USFDA, Anvisa and EUMDR Compliance with Precision and Expertise.
              </span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-xl text-blue-100 mb-12 max-w-2xl mx-auto leading-relaxed"
            >
              Your Global Medical Device Regulatory Partner. Strategic guidance and thorough documentation services for successful market entry in India, USA, EU, and Brazil.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-5 justify-center items-center"
            >
              <Link 
                to="/contact" 
                aria-label="Schedule a regulatory consultation"
                className="bg-white text-primary-800 px-10 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition shadow-xl hover:shadow-2xl flex items-center gap-2 group"
              >
                <Calendar className="w-5 h-5" />
                Schedule Consultation
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition" />
              </Link>
              <Link 
                to="/expertise" 
                aria-label="Explore our regulatory expertise"
                className="border-2 border-white text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-white/10 transition flex items-center gap-2"
              >
                <ArrowDown className="w-5 h-5" />
                Explore Expertise
              </Link>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-16 pt-10 border-t border-white/20 flex flex-wrap justify-center gap-10 text-white/80 text-sm font-medium"
            >
              <div className="flex items-center gap-2">
                <Award className="w-5 h-5" />
                <span>10+ Years R&D Experience</span>
              </div>
              <div className="flex items-center gap-2">
                <FileCheck className="w-5 h-5" />
                <span>500+ Successful Submissions</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5" />
                <span>AiMeD Associate Member</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-medical-600 font-bold tracking-widest uppercase text-xs">Experience & Expertise</span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mt-3 mb-8 leading-tight">
                10+ Years of Excellence in Medical Device R&D and Regulatory Affairs
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                RAC Forge Pvt. Ltd. is a premier global regulatory consultancy dedicated to the medical device industry. With over a decade of specialized experience in Research & Development (R&D) and Regulatory Affairs, we bridge the gap between complex engineering and stringent compliance. Our mission is to streamline the path to market for innovative medical technologies, ensuring they meet the highest safety and efficacy standards across diverse jurisdictions.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                We don't just provide documentation; we offer strategic partnership. Our deep understanding of the lifecycle of a medical device—from initial concept and prototyping to clinical validation and post-market surveillance—allows us to anticipate regulatory hurdles before they arise. Whether you are a startup seeking your first CDSCO license or a multinational navigating EU MDR transitions, our expertise ensures precision at every step.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed mb-8 font-medium">
                Our R&D-first approach means we understand the "why" behind the regulations. We help manufacturers build quality into their products from the start, rather than treating compliance as an afterthought. This proactive strategy reduces the risk of non-compliance, minimizes time-to-market, and enhances the overall quality of the medical devices.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                By integrating regulatory requirements into the early stages of product design and development, we help our clients avoid costly redesigns and delays. This approach is particularly beneficial for complex devices, such as those incorporating software (SaMD), artificial intelligence (AI), or novel materials. Our team works closely with your R&D engineers to ensure that every design decision is supported by the necessary regulatory evidence.
              </p>
              <Link to="/about" className="inline-flex items-center gap-2 text-primary-700 font-bold hover:gap-4 transition-all mb-8">
                Learn More About Our Story <ArrowRight className="w-5 h-5" />
              </Link>
              <div className="space-y-6">
                <div className="flex items-start gap-4 p-5 bg-gray-50 rounded-2xl border border-gray-100">
                  <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Microscope className="w-6 h-6 text-primary-700" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">In-house R&D Excellence</h4>
                    <p className="text-gray-600 text-sm">Our team brings over a decade of hands-on experience in medical device development, ensuring your technical files are built on a solid scientific foundation.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 p-5 bg-gray-50 rounded-2xl border border-gray-100">
                  <div className="w-12 h-12 bg-medical-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Globe2 className="w-6 h-6 text-medical-700" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">Global Market Access</h4>
                    <p className="text-gray-600 text-sm">From Himachal Pradesh to New Delhi, and across the globe to Brazil and the EU, we bridge the gap between innovation and compliance.</p>
                  </div>
                </div>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="absolute -inset-4 bg-gradient-to-r from-primary-200 to-medical-200 rounded-3xl blur-3xl opacity-20"></div>
              <img 
                src="https://picsum.photos/seed/medical-lab/800/600" 
                alt="Medical Device Regulatory Consulting for CDSCO USFDA Anvisa and EUMDR" 
                referrerPolicy="no-referrer"
                className="relative rounded-3xl shadow-2xl w-full object-cover aspect-[4/3]"
              />
              <div className="absolute -bottom-10 -left-10 bg-white rounded-2xl shadow-2xl p-8 border border-gray-100 hidden sm:block">
                <div className="flex items-center gap-5">
                  <div className="w-16 h-16 bg-medical-500 rounded-full flex items-center justify-center text-white">
                    <Clock className="w-8 h-8" />
                  </div>
                  <div>
                    <p className="text-4xl font-black text-gray-900">10+</p>
                    <p className="text-sm font-bold text-gray-500 uppercase tracking-widest">Years Expertise</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Compliance Matters Section */}
      <section className="py-24 bg-primary-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold mb-6">Why Regulatory Compliance is Critical</h2>
            <p className="text-blue-100 text-lg">
              In the medical device industry, compliance is not just a legal requirement—it's a commitment to patient safety and market integrity.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-10">
            <div className="bg-white/10 backdrop-blur-sm p-8 rounded-3xl border border-white/10">
              <ShieldCheck className="w-12 h-12 text-medical-400 mb-6" />
              <h3 className="text-xl font-bold mb-4">Patient Safety First</h3>
              <p className="text-blue-100/80 text-sm leading-relaxed">
                Regulatory frameworks like EU MDR and USFDA 21 CFR Part 820 are designed to ensure that every device is safe for its intended use, minimizing risks to patients and healthcare providers.
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm p-8 rounded-3xl border border-white/10">
              <Globe className="w-12 h-12 text-medical-400 mb-6" />
              <h3 className="text-xl font-bold mb-4">Global Market Access</h3>
              <p className="text-blue-100/80 text-sm leading-relaxed">
                Compliance opens doors to international markets. Obtaining a CE Mark or USFDA clearance is often a prerequisite for global distribution and commercial success.
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm p-8 rounded-3xl border border-white/10">
              <Award className="w-12 h-12 text-medical-400 mb-6" />
              <h3 className="text-xl font-bold mb-4">Brand Reputation</h3>
              <p className="text-blue-100/80 text-sm leading-relaxed">
                Adhering to high regulatory standards builds trust with clinicians, hospitals, and end-users, establishing your brand as a reliable leader in medical technology.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <span className="text-medical-600 font-bold tracking-widest uppercase text-xs">Global Solutions</span>
              <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 mt-3">Core Regulatory Services</h2>
            </div>
            <Link to="/services" className="flex items-center gap-2 text-primary-700 font-bold hover:gap-4 transition-all">
              View All Services <ArrowRight className="w-5 h-5" />
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* CDSCO India */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-3xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-2xl transition-all duration-300 group"
            >
              <div className="h-48 overflow-hidden relative">
                <img src="https://picsum.photos/seed/india-medical/400/300" alt="CDSCO India" referrerPolicy="no-referrer" className="w-full h-full object-cover group-hover:scale-110 transition duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute bottom-4 left-4 text-white font-bold text-xl">CDSCO India</div>
              </div>
              <div className="p-6 text-left">
                <div className="w-12 h-12 bg-orange-50 rounded-2xl flex items-center justify-center mb-6">
                  <Flag className="w-6 h-6 text-orange-600" />
                </div>
                <div className="space-y-2 mb-6">
                  <Link to="/services/cdsco-manufacturing-license" className="block text-sm text-gray-600 hover:text-primary-700 transition flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-medical-500 flex-shrink-0" />
                    Manufacturing License
                  </Link>
                  <Link to="/services/cdsco-import-license" className="block text-sm text-gray-600 hover:text-primary-700 transition flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-medical-500 flex-shrink-0" />
                    Import License
                  </Link>
                  <Link to="/services/cdsco-loan-license" className="block text-sm text-gray-600 hover:text-primary-700 transition flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-medical-500 flex-shrink-0" />
                    Loan License
                  </Link>
                  <Link to="/services/cdsco-test-license" className="block text-sm text-gray-600 hover:text-primary-700 transition flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-medical-500 flex-shrink-0" />
                    Test License
                  </Link>
                  <Link to="/services/cdsco-clinical-investigation" className="block text-sm text-gray-600 hover:text-primary-700 transition flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-medical-500 flex-shrink-0" />
                    Clinical Investigation
                  </Link>
                </div>
                <Link 
                  to="/services/cdsco-manufacturing-license" 
                  className="w-full inline-flex items-center justify-center gap-2 bg-gray-50 text-primary-700 py-3 rounded-xl font-bold hover:bg-primary-700 hover:text-white transition-all duration-300"
                >
                  View All Licenses <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>

            {/* USFDA */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-3xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-2xl transition-all duration-300 group"
            >
              <div className="h-48 overflow-hidden relative">
                <img src="https://picsum.photos/seed/fda-compliance/400/300" alt="USFDA" referrerPolicy="no-referrer" className="w-full h-full object-cover group-hover:scale-110 transition duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute bottom-4 left-4 text-white font-bold text-xl">USFDA</div>
              </div>
              <div className="p-6 text-left">
                <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center mb-6">
                  <Shield className="w-6 h-6 text-blue-600" />
                </div>
                <div className="space-y-4 mb-6">
                  <Link to="/services/usfda-510k-submission" className="block text-sm text-gray-600 hover:text-primary-700 transition flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-medical-500 flex-shrink-0" />
                    510(k) Premarket Notification
                  </Link>
                  <Link to="/services/usfda-pma-submission" className="block text-sm text-gray-600 hover:text-primary-700 transition flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-medical-500 flex-shrink-0" />
                    PMA Applications
                  </Link>
                  <Link to="/services/usfda-deno-classification" className="block text-sm text-gray-600 hover:text-primary-700 transition flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-medical-500 flex-shrink-0" />
                    De Novo Classification
                  </Link>
                </div>
                <Link 
                  to="/services/usfda-510k-submission" 
                  className="w-full inline-flex items-center justify-center gap-2 bg-gray-50 text-primary-700 py-3 rounded-xl font-bold hover:bg-primary-700 hover:text-white transition-all duration-300"
                >
                  View USFDA Services <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>

            {/* EU MDR */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-3xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-2xl transition-all duration-300 group"
            >
              <div className="h-48 overflow-hidden relative">
                <img src="https://picsum.photos/seed/eu-mdr/400/300" alt="EU MDR" referrerPolicy="no-referrer" className="w-full h-full object-cover group-hover:scale-110 transition duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute bottom-4 left-4 text-white font-bold text-xl">EU MDR</div>
              </div>
              <div className="p-6">
                <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center mb-6">
                  <CircleDollarSign className="w-6 h-6 text-blue-800" />
                </div>
                <div className="space-y-4 mb-6">
                  <div className="flex items-start gap-3 text-sm text-gray-600">
                    <CheckCircle className="w-4 h-4 text-medical-500 mt-0.5 flex-shrink-0" />
                    <span>Technical Documentation</span>
                  </div>
                  <div className="flex items-start gap-3 text-sm text-gray-600">
                    <CheckCircle className="w-4 h-4 text-medical-500 mt-0.5 flex-shrink-0" />
                    <span>CE Marking Strategy</span>
                  </div>
                  <div className="flex items-start gap-3 text-sm text-gray-600">
                    <CheckCircle className="w-4 h-4 text-medical-500 mt-0.5 flex-shrink-0" />
                    <span>Notified Body Coordination</span>
                  </div>
                </div>
                <Link 
                  to="/services/eu-mdr-compliance" 
                  className="w-full inline-flex items-center justify-center gap-2 bg-gray-50 text-primary-700 py-3 rounded-xl font-bold hover:bg-primary-700 hover:text-white transition-all duration-300"
                >
                  View EU MDR Details <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>

            {/* Anvisa Brazil */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="bg-white rounded-3xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-2xl transition-all duration-300 group"
            >
              <div className="h-48 overflow-hidden relative">
                <img src="https://picsum.photos/seed/brazil-anvisa/400/300" alt="Anvisa Brazil" referrerPolicy="no-referrer" className="w-full h-full object-cover group-hover:scale-110 transition duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute bottom-4 left-4 text-white font-bold text-xl">Anvisa Brazil</div>
              </div>
              <div className="p-6">
                <div className="w-12 h-12 bg-green-50 rounded-2xl flex items-center justify-center mb-6">
                  <Globe2 className="w-6 h-6 text-green-600" />
                </div>
                <div className="space-y-4 mb-6">
                  <div className="flex items-start gap-3 text-sm text-gray-600">
                    <CheckCircle className="w-4 h-4 text-medical-500 mt-0.5 flex-shrink-0" />
                    <span>Expedited Approval Pathways</span>
                  </div>
                  <div className="flex items-start gap-3 text-sm text-gray-600">
                    <CheckCircle className="w-4 h-4 text-medical-500 mt-0.5 flex-shrink-0" />
                    <span>Local Alliance Coordination</span>
                  </div>
                  <div className="flex items-start gap-3 text-sm text-gray-600">
                    <CheckCircle className="w-4 h-4 text-medical-500 mt-0.5 flex-shrink-0" />
                    <span>BGMP Compliance</span>
                  </div>
                </div>
                <Link 
                  to="/services/anvisa-brazil-approval" 
                  className="w-full inline-flex items-center justify-center gap-2 bg-gray-50 text-primary-700 py-3 rounded-xl font-bold hover:bg-primary-700 hover:text-white transition-all duration-300"
                >
                  View Anvisa Details <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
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
              Our global reach combined with local expertise allows us to provide tailored solutions that meet the unique requirements of each market. We are committed to helping you achieve your regulatory goals and bring life-saving medical technologies to patients worldwide. Our expertise extends to the most complex medical device classifications and software applications.
            </p>
            
            <div className="mt-16 grid sm:grid-cols-3 gap-8 text-left">
              {[
                { icon: <Microscope className="w-8 h-8" />, title: "Testing Coordination", desc: "Partnerships with global ISO 17025 accredited laboratories for technical validation." },
                { icon: <ClipboardCheck className="w-8 h-8" />, title: "Technical File Assembly", desc: "Meticulous documentation packages including GSPR checklists and Risk Management." },
                { icon: <Route className="w-8 h-8" />, title: "Anvisa Regulatory Pathway", desc: "Optimized strategies for Brazil market entry through established local alliances." }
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

      {/* Specialized Expertise */}
      <section id="expertise" className="py-24 bg-white">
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
                Our knowledge transfer collaboration with Notified Bodies ensures your technical files are built precisely to their requirements, significantly expediting the approval process.
              </p>
              <ul className="space-y-4 mb-10">
                {["Pre-submission Notified Body meetings", "Technical file gap analysis", "Clinical evaluation consulting"].map((item, i) => (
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
                Benefit from our in-house R&D team with over 10 years of experience in medical device development. Our dedicated SaMD (Software as a Medical Device) team has a proven track record with high-end software company projects.
              </p>
              <ul className="space-y-4 mb-10">
                {["IEC 62304 Software Lifecycle", "IEC 62366 Usability Engineering", "Cybersecurity & AI/ML compliance"].map((item, i) => (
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

      {/* Memberships */}
      <section className="py-20 bg-white border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h3 className="text-lg font-bold text-gray-400 uppercase tracking-[0.3em]">Industry Memberships & Authority</h3>
          </div>
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-60 grayscale hover:grayscale-0 transition-all duration-700">
            <div className="flex flex-col items-center gap-3">
              <BadgeCheck className="w-12 h-12 text-primary-800" />
              <div className="text-center">
                <p className="font-black text-gray-900">Associate Member</p>
                <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">AiMeD</p>
              </div>
            </div>
            <div className="flex flex-col items-center gap-3">
              <Globe className="w-12 h-12 text-primary-800" />
              <div className="text-center">
                <p className="font-black text-gray-900">Member</p>
                <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">IMDRRG</p>
              </div>
            </div>
            <div className="flex flex-col items-center gap-3">
              <Star className="w-12 h-12 text-primary-800" />
              <div className="text-center">
                <p className="font-black text-gray-900">10+ Years</p>
                <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">R&D Excellence</p>
              </div>
            </div>
            <div className="flex flex-col items-center gap-3">
              <ShieldCheck className="w-12 h-12 text-primary-800" />
              <div className="text-center">
                <p className="font-black text-gray-900">ISO 13485</p>
                <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">Quality Certified</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Resources Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <span className="text-medical-600 font-bold tracking-widest uppercase text-xs">Knowledge Base</span>
              <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 mt-3">News & Articles</h2>
            </div>
            <Link to="/resources" className="flex items-center gap-2 text-primary-700 font-bold hover:gap-4 transition-all">
              View All Insights <ArrowRight className="w-5 h-5" />
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            {[
              {
                title: "Biocompatibility Testing Strategies for Medical Devices",
                date: "11 Oct",
                desc: "Comprehensive guide to ISO 10993 biocompatibility evaluation and biological risk assessment.",
                img: "https://picsum.photos/seed/lab-test/600/400"
              },
              {
                title: "Mastering EU MDR Technical Documentation",
                date: "10 Oct",
                desc: "Essential requirements for technical file assembly and GSPR checklist compliance under MDR 2017/745.",
                img: "https://picsum.photos/seed/technical-file/600/400"
              },
              {
                title: "Navigating USFDA's 510(k) Submission Process",
                date: "10 Oct",
                desc: "Step-by-step guide to premarket notification submissions using eSTAR format.",
                img: "https://picsum.photos/seed/fda-submission/600/400"
              }
            ].map((post, idx) => (
              <article key={idx} className="bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 group border border-gray-100">
                <div className="relative h-56 overflow-hidden">
                  <img src={post.img} alt={post.title} loading="lazy" referrerPolicy="no-referrer" className="w-full h-full object-cover group-hover:scale-110 transition duration-700" />
                  <div className="absolute top-6 left-6 bg-white/95 backdrop-blur-sm px-4 py-1.5 rounded-full text-xs font-black text-primary-800 shadow-lg">{post.date}</div>
                </div>
                <div className="p-8">
                  <h3 className="text-xl font-extrabold text-gray-900 mb-4 group-hover:text-primary-700 transition leading-tight">{post.title}</h3>
                  <p className="text-gray-600 text-sm mb-6 leading-relaxed">{post.desc}</p>
                  <a href="#" className="text-primary-700 font-bold text-sm flex items-center gap-2 group-hover:gap-4 transition-all">
                    Read Full Article <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div>
              <span className="text-medical-600 font-bold tracking-widest uppercase text-xs">Get in Touch</span>
              <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 mt-3 mb-8 leading-tight">
                Ready to Navigate Global Regulatory Compliance?
              </h2>
              <p className="text-gray-600 text-lg mb-12 leading-relaxed">
                Contact our regulatory experts today for a consultation on your medical device approval pathway. Whether it's CDSCO, USFDA, EU MDR, or Anvisa Brazil, we have the expertise to guide you.
              </p>
              
              <div className="space-y-8">
                <div className="flex items-start gap-5">
                  <div className="w-14 h-14 bg-primary-100 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-sm">
                    <MapPin className="w-7 h-7 text-primary-700" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-lg">Headquarters</h4>
                    <p className="text-gray-600">11, 1 village Nanehar, Thural, Kangra, Jaisinghpur<br />Kangra - 176107, Himachal Pradesh, India</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-5">
                  <div className="w-14 h-14 bg-primary-100 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-sm">
                    <Building2 className="w-7 h-7 text-primary-700" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-lg">Corporate Office</h4>
                    <p className="text-gray-600">New Delhi, India</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-5">
                  <div className="w-14 h-14 bg-primary-100 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-sm">
                    <Mail className="w-7 h-7 text-primary-700" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-lg">Email Us</h4>
                    <p className="text-gray-600">info@racforge.com</p>
                  </div>
                </div>
              </div>
            </div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="bg-gray-50 p-10 rounded-3xl border border-gray-200 shadow-2xl"
            >
              <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); alert('Thank you for your inquiry. Our regulatory experts will contact you shortly.'); }}>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-3">First Name</label>
                    <input type="text" className="w-full px-5 py-4 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition bg-white" placeholder="John" required />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-3">Last Name</label>
                    <input type="text" className="w-full px-5 py-4 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition bg-white" placeholder="Doe" required />
                  </div>
                </div>
                
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-3">Email Address</label>
                  <input type="email" className="w-full px-5 py-4 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition bg-white" placeholder="john@company.com" required />
                </div>
                
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-3">Regulatory Market Interest</label>
                  <select className="w-full px-5 py-4 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition bg-white appearance-none">
                    <option>Select a market</option>
                    <option>CDSCO India</option>
                    <option>USFDA</option>
                    <option>EU MDR</option>
                    <option>Anvisa Brazil</option>
                    <option>Multiple Markets</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-3">Message</label>
                  <textarea rows={4} className="w-full px-5 py-4 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition bg-white" placeholder="Tell us about your device and regulatory needs..."></textarea>
                </div>
                
                <button 
                  type="submit" 
                  aria-label="Send regulatory inquiry"
                  className="w-full bg-primary-700 text-white py-5 rounded-xl font-black text-lg hover:bg-primary-800 transition shadow-xl hover:shadow-2xl flex items-center justify-center gap-3 active:scale-[0.98]"
                >
                  <Send className="w-6 h-6" />
                  Send Inquiry
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
