import { motion } from 'motion/react';
import { Microscope, Globe2, Clock, Award, FileCheck, Users, BadgeCheck, Star, ShieldCheck } from 'lucide-react';
import SEO from '../components/SEO';

export default function About() {
  return (
    <div className="pt-24">
      <SEO 
        title="About Us | Medical Device Regulatory Experts" 
        description="Learn about RAC Forge, a leading medical device regulatory consulting firm with 10+ years of experience in R&D and global compliance."
        canonical="/about"
      />
      {/* Hero Section */}
      <section className="py-20 bg-primary-900 text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-6xl font-extrabold mb-6">About RAC Forge</h1>
            <p className="text-xl text-blue-100 leading-relaxed font-light">
              10+ Years of Excellence in Medical Device R&D and Regulatory Affairs. We bridge the gap between innovation and compliance.
            </p>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-1/3 h-full bg-white/5 skew-x-12 translate-x-1/2"></div>
      </section>

      {/* Main Content */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-medical-600 font-bold tracking-widest uppercase text-xs">Our Story</span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mt-3 mb-8 leading-tight">
                A Decade of Innovation and Regulatory Mastery
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                RAC Forge Pvt. Ltd. was founded on the principle that regulatory compliance should be an enabler of innovation, not a barrier. Our journey began over 10 years ago in the research and development labs, where we experienced firsthand the challenges of bringing complex medical technologies to life while meeting stringent safety standards.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                Today, we are a premier global regulatory consultancy, specializing in the medical device sector. Our unique "R&D-First" approach sets us apart. We don't just understand the rules; we understand the devices. This deep technical insight allows us to build robust technical files and clinical evidence that stand up to the highest level of scrutiny from bodies like the CDSCO, USFDA, Anvisa, and European Notified Bodies.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                Based in India, with a strong presence in Himachal Pradesh and New Delhi, we serve a global clientele. We are proud associate members of **AiMeD (Association of Indian Medical Device Industry)** and active participants in the **IMDRRG (International Medical Device Regulatory Research Group)**, ensuring our clients always benefit from the latest regulatory intelligence.
              </p>
              
              <div className="grid sm:grid-cols-2 gap-6 mt-12 mb-12">
                <div className="p-6 bg-gray-50 rounded-2xl border border-gray-100">
                  <Microscope className="w-8 h-8 text-primary-700 mb-4" />
                  <h4 className="font-bold text-gray-900 mb-2">Scientific Foundation</h4>
                  <p className="text-gray-600 text-sm">Our team consists of engineers and scientists who have spent years in medical device R&D, providing a level of technical depth that traditional consultancies lack.</p>
                </div>
                <div className="p-6 bg-gray-50 rounded-2xl border border-gray-100">
                  <ShieldCheck className="w-8 h-8 text-medical-700 mb-4" />
                  <h4 className="font-bold text-gray-900 mb-2">Uncompromising Quality</h4>
                  <p className="text-gray-600 text-sm">We adhere to ISO 13485 standards in our own processes, ensuring that every deliverable we provide meets the highest quality benchmarks.</p>
                </div>
              </div>

              <h3 className="text-2xl font-bold text-gray-900 mb-6">Our Core Values</h3>
              <div className="space-y-4 text-gray-600 text-lg leading-relaxed">
                <p><strong className="text-gray-900">Precision:</strong> We believe in meticulous attention to detail, ensuring that every submission is accurate and complete.</p>
                <p><strong className="text-gray-900">Integrity:</strong> We act as an ethical partner, providing honest assessments and transparent communication throughout the regulatory process.</p>
                <p><strong className="text-gray-900">Innovation:</strong> We embrace new technologies and methodologies to streamline compliance and support the next generation of medical devices.</p>
                <p><strong className="text-gray-900">Partnership:</strong> We view our clients' success as our own, working collaboratively to achieve long-term regulatory goals.</p>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <img 
                src="https://picsum.photos/seed/medical-team/800/800" 
                alt="RAC Forge Team" 
                referrerPolicy="no-referrer"
                className="rounded-3xl shadow-2xl w-full object-cover aspect-square"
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

      {/* Memberships */}
      <section className="py-24 bg-gray-50 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Industry Memberships & Authority</h3>
            <p className="text-gray-600 max-w-2xl mx-auto">We are active participants in the global medical device community, ensuring we stay at the forefront of regulatory changes.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
            <div className="flex flex-col items-center gap-4 p-8 bg-white rounded-3xl shadow-sm hover:shadow-md transition">
              <BadgeCheck className="w-12 h-12 text-primary-800" />
              <div className="text-center">
                <p className="font-black text-gray-900">Associate Member</p>
                <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">AiMeD</p>
              </div>
            </div>
            <div className="flex flex-col items-center gap-4 p-8 bg-white rounded-3xl shadow-sm hover:shadow-md transition">
              <Globe2 className="w-12 h-12 text-primary-800" />
              <div className="text-center">
                <p className="font-black text-gray-900">Member</p>
                <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">IMDRRG</p>
              </div>
            </div>
            <div className="flex flex-col items-center gap-4 p-8 bg-white rounded-3xl shadow-sm hover:shadow-md transition">
              <Star className="w-12 h-12 text-primary-800" />
              <div className="text-center">
                <p className="font-black text-gray-900">10+ Years</p>
                <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">R&D Excellence</p>
              </div>
            </div>
            <div className="flex flex-col items-center gap-4 p-8 bg-white rounded-3xl shadow-sm hover:shadow-md transition">
              <ShieldCheck className="w-12 h-12 text-primary-800" />
              <div className="text-center">
                <p className="font-black text-gray-900">ISO 13485</p>
                <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">Quality Certified</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
