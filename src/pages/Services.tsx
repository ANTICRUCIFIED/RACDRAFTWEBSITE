import { motion } from 'motion/react';
import { 
  Flag, 
  Shield, 
  Globe2, 
  CircleDollarSign, 
  Code2, 
  CheckCircle, 
  ArrowRight,
  Microscope,
  ClipboardCheck,
  Route
} from 'lucide-react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';

export default function Services() {
  const services = [
    {
      title: "CDSCO India",
      icon: <Flag className="w-8 h-8 text-orange-600" />,
      bg: "bg-orange-50",
      description: "Comprehensive regulatory pathways for the Indian market under Medical Devices Rules 2017.",
      links: [
        { name: "Manufacturing License", path: "/services/cdsco-manufacturing-license" },
        { name: "Import License", path: "/services/cdsco-import-license" },
        { name: "Loan License", path: "/services/cdsco-loan-license" },
        { name: "Test License", path: "/services/cdsco-test-license" },
        { name: "Clinical Investigation", path: "/services/cdsco-clinical-investigation" }
      ]
    },
    {
      title: "USFDA Compliance",
      icon: <Shield className="w-8 h-8 text-blue-600" />,
      bg: "bg-blue-50",
      description: "Strategic guidance for US market entry, from 510(k) submissions to PMA and De Novo classification.",
      links: [
        { name: "510(k) Submission", path: "/services/usfda-510k-submission" },
        { name: "PMA Application", path: "/services/usfda-pma-submission" },
        { name: "De Novo Classification", path: "/services/usfda-deno-classification" }
      ]
    },
    {
      title: "EU MDR / IVDR",
      icon: <CircleDollarSign className="w-8 h-8 text-blue-800" />,
      bg: "bg-blue-100",
      description: "Technical documentation and CE marking strategy for the European Union market.",
      links: [
        { name: "EU MDR Compliance", path: "/services/eu-mdr-compliance" }
      ]
    },
    {
      title: "Anvisa Brazil",
      icon: <Globe2 className="w-8 h-8 text-green-600" />,
      bg: "bg-green-50",
      description: "Expedited approval pathways for Brazil through established local alliances and BGMP compliance.",
      links: [
        { name: "Anvisa Approval", path: "/services/anvisa-brazil-approval" }
      ]
    },
    {
      title: "R&D and SaMD",
      icon: <Code2 className="w-8 h-8 text-purple-600" />,
      bg: "bg-purple-50",
      description: "Specialized consulting for Software as a Medical Device and technical R&D strategy.",
      links: [
        { name: "SaMD & R&D Strategy", path: "/services/rd-and-samd" }
      ]
    }
  ];

  return (
    <div className="pt-24">
      <SEO 
        title="Our Services | Comprehensive Regulatory Solutions" 
        description="Explore our full range of medical device regulatory services. From CDSCO manufacturing licenses to USFDA 510k and EU MDR compliance."
        canonical="/services"
      />
      {/* Hero Section */}
      <section className="py-20 bg-primary-900 text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-6xl font-extrabold mb-6">Our Services</h1>
            <p className="text-xl text-blue-100 leading-relaxed font-light mb-6">
              End-to-end regulatory solutions for medical device manufacturers worldwide. From initial R&D to final market approval.
            </p>
            <p className="text-lg text-blue-100 leading-relaxed font-light mb-6">
              We provide a comprehensive suite of services designed to navigate the complexities of global medical device regulations. Our approach is rooted in technical excellence and strategic foresight, ensuring that your products not only meet current standards but are also prepared for future regulatory shifts.
            </p>
            <p className="text-lg text-blue-100 leading-relaxed font-light">
              Whether you are looking to enter the Indian market with a CDSCO license, the U.S. market through a USFDA 510(k) or PMA, or the European market under the EU MDR, our team has the expertise to guide you through every step of the process. We also specialize in Software as a Medical Device (SaMD) and technical R&D strategy.
            </p>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-1/3 h-full bg-white/5 skew-x-12 translate-x-1/2"></div>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            {services.map((service, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-gray-50 rounded-[2.5rem] p-10 border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-500 flex flex-col"
              >
                <div className={`w-16 h-16 ${service.bg} rounded-2xl flex items-center justify-center mb-8 shadow-sm`}>
                  {service.icon}
                </div>
                <h3 className="text-2xl font-extrabold text-gray-900 mb-4">{service.title}</h3>
                <p className="text-gray-600 mb-8 leading-relaxed">
                  {service.description}
                </p>
                <div className="space-y-3 mt-auto">
                  {service.links.map((link, lIdx) => (
                    <Link 
                      key={lIdx} 
                      to={link.path}
                      className="flex items-center justify-between p-4 bg-white rounded-2xl border border-gray-100 hover:border-primary-300 hover:shadow-md transition group"
                    >
                      <span className="font-bold text-gray-700 group-hover:text-primary-700">{link.name}</span>
                      <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-primary-700 group-hover:translate-x-1 transition" />
                    </Link>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900">Why Partner with RAC Forge?</h2>
          </div>
          <div className="grid sm:grid-cols-3 gap-8">
            {[
              { icon: <Microscope className="w-10 h-10" />, title: "Technical Expertise", desc: "10+ years of R&D experience means we understand your device's mechanics, not just the rules." },
              { icon: <ClipboardCheck className="w-10 h-10" />, title: "Thorough Documentation", desc: "We handle the heavy lifting of technical file assembly, GSPR checklists, and risk management." },
              { icon: <Route className="w-10 h-10" />, title: "Strategic Pathways", desc: "We identify the most efficient regulatory route to save you time and resources." }
            ].map((item, idx) => (
              <div key={idx} className="bg-white p-10 rounded-[2rem] shadow-sm border border-gray-100">
                <div className="text-primary-700 mb-6">{item.icon}</div>
                <h4 className="font-bold text-xl mb-4">{item.title}</h4>
                <p className="text-gray-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
