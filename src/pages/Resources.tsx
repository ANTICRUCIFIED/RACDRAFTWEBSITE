import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import SEO from '../components/SEO';

export default function Resources() {
  const posts = [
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
    },
    {
      title: "Anvisa Brazil: Regulatory Pathway for Medical Devices",
      date: "05 Oct",
      desc: "Understanding the BGMP requirements and expedited approval pathways in the Brazilian market.",
      img: "https://picsum.photos/seed/brazil-reg/600/400"
    },
    {
      title: "SaMD Lifecycle: IEC 62304 Compliance",
      date: "01 Oct",
      desc: "How to manage software development lifecycles for high-risk medical software applications.",
      img: "https://picsum.photos/seed/software-dev/600/400"
    },
    {
      title: "CDSCO Manufacturing License: A Complete Guide",
      date: "28 Sep",
      desc: "Detailed breakdown of MD-3, MD-5, MD-7, and MD-9 license applications in India.",
      img: "https://picsum.photos/seed/india-reg/600/400"
    }
  ];

  return (
    <div className="pt-24">
      <SEO 
        title="Regulatory Resources & Insights | Medical Device Blog" 
        description="Stay updated with the latest medical device regulatory news, articles, and insights. Expert guides on CDSCO, USFDA, and EU MDR."
        canonical="/resources"
      />
      {/* Hero Section */}
      <section className="py-20 bg-primary-900 text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-6xl font-extrabold mb-6">Resources & Insights</h1>
            <p className="text-xl text-blue-100 leading-relaxed font-light mb-6">
              Stay ahead of the curve with the latest regulatory intelligence, technical guides, and industry best practices.
            </p>
            <p className="text-lg text-blue-100 leading-relaxed font-light mb-6">
              The medical device regulatory landscape is constantly shifting. From the implementation of the EU MDR to the evolving digital health regulations under the USFDA, staying informed is critical for maintaining market access and ensuring patient safety. Our resource center provides deep dives into complex topics, helping you navigate the path to compliance with confidence.
            </p>
            <p className="text-lg text-blue-100 leading-relaxed font-light">
              We cover a wide range of topics, including biocompatibility testing strategies, technical documentation assembly, clinical evaluation best practices, and market-specific requirements for India, the USA, Europe, and Brazil. Our goal is to empower manufacturers with the knowledge they need to succeed in a highly regulated environment.
            </p>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-1/3 h-full bg-white/5 skew-x-12 translate-x-1/2"></div>
      </section>

      {/* Articles Grid */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            {posts.map((post, idx) => (
              <motion.article 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 group border border-gray-100"
              >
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
              </motion.article>
            ))}
          </div>

          {/* Newsletter Signup */}
          <div className="mt-24 bg-primary-800 rounded-[3rem] p-12 text-center text-white relative overflow-hidden">
            <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px' }}></div>
            <div className="relative z-10 max-w-2xl mx-auto">
              <h3 className="text-3xl font-bold mb-6">Get Regulatory Updates in Your Inbox</h3>
              <p className="text-blue-100 mb-10">Join 5,000+ industry professionals receiving our monthly regulatory briefing.</p>
              <form className="flex flex-col sm:flex-row gap-4" onSubmit={(e) => e.preventDefault()}>
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  className="flex-1 px-6 py-4 rounded-2xl bg-white/10 border border-white/20 text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-white/50 transition"
                  required
                />
                <button 
                  aria-label="Subscribe to newsletter"
                  className="bg-white text-primary-800 px-8 py-4 rounded-2xl font-bold hover:bg-blue-50 transition shadow-xl"
                >
                  Subscribe Now
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
