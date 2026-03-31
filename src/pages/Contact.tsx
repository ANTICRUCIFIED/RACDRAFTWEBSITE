import { motion } from 'motion/react';
import { MapPin, Building2, Mail, Send, Phone, Clock } from 'lucide-react';
import SEO from '../components/SEO';

export default function Contact() {
  return (
    <div className="pt-24">
      <SEO 
        title="Contact Us | Regulatory Consulting Experts" 
        description="Get in touch with RAC Forge for expert medical device regulatory consulting. Offices in India and global support for CDSCO, USFDA, and EU MDR."
        canonical="/contact"
      />
      {/* Hero Section */}
      <section className="py-20 bg-primary-900 text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl text-center mx-auto">
            <h1 className="text-4xl md:text-6xl font-extrabold mb-6">Contact Us</h1>
            <p className="text-xl text-blue-100 leading-relaxed font-light">
              Ready to Navigate Global Regulatory Compliance? Reach out to our experts today.
            </p>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-1/3 h-full bg-white/5 skew-x-12 translate-x-1/2"></div>
      </section>

      {/* Main Content */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-20 items-start">
            <div>
              <span className="text-medical-600 font-bold tracking-widest uppercase text-xs">Get in Touch</span>
              <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 mt-3 mb-8 leading-tight">
                Connect with our Regulatory Experts
              </h2>
              <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                Navigating the global regulatory landscape can be daunting. Whether you are a startup with a novel technology or an established manufacturer expanding into new markets, having the right regulatory partner is crucial for success.
              </p>
              <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                At RAC Forge, we provide more than just documentation; we provide strategic partnership. Our experts are ready to discuss your specific device, its classification, and the most efficient pathway to approval in India (CDSCO), the USA (USFDA), Europe (EU MDR), or Brazil (Anvisa).
              </p>
              <p className="text-gray-600 text-lg mb-12 leading-relaxed">
                Our global reach combined with local expertise allows us to provide tailored solutions that meet the unique requirements of each market. We are committed to helping you achieve your regulatory goals and bring life-saving medical technologies to patients worldwide.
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

                <div className="flex items-start gap-5">
                  <div className="w-14 h-14 bg-primary-100 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-sm">
                    <Phone className="w-7 h-7 text-primary-700" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-lg">Call Us</h4>
                    <p className="text-gray-600">+91 82193 27704</p>
                  </div>
                </div>

                <div className="flex items-start gap-5">
                  <div className="w-14 h-14 bg-primary-100 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-sm">
                    <Clock className="w-7 h-7 text-primary-700" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-lg">Working Hours</h4>
                    <p className="text-gray-600">Mon - Fri: 9:00 AM - 6:00 PM IST</p>
                  </div>
                </div>
              </div>
            </div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="bg-gray-50 p-10 rounded-[3rem] border border-gray-200 shadow-2xl"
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
                
                <button type="submit" className="w-full bg-primary-700 text-white py-5 rounded-xl font-black text-lg hover:bg-primary-800 transition shadow-xl hover:shadow-2xl flex items-center justify-center gap-3 active:scale-[0.98]">
                  <Send className="w-6 h-6" />
                  Send Inquiry
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="h-[400px] bg-gray-200 relative">
        <div className="absolute inset-0 flex items-center justify-center text-gray-500 font-bold">
          <div className="text-center">
            <MapPin className="w-12 h-12 mx-auto mb-4 opacity-20" />
            <p>Interactive Map Placeholder</p>
            <p className="text-sm font-normal">Kangra, Himachal Pradesh, India</p>
          </div>
        </div>
      </section>
    </div>
  );
}
