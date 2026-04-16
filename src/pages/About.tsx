import { motion } from 'motion/react';
import { CheckCircle, Target, Eye, Award } from 'lucide-react';

export default function About() {
  return (
    <div>
      {/* Page Header */}
      <section className="bg-primary py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img 
            src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=2070&auto=format&fit=crop" 
            alt="Construction Background" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
          <h1 className="text-5xl md:text-6xl font-heading font-black text-white mb-6">About Us</h1>
          <div className="flex items-center justify-center space-x-4">
            <div className="w-12 h-1 bg-secondary"></div>
            <p className="text-secondary font-bold uppercase tracking-widest">Discover Our Journey & Vision</p>
            <div className="w-12 h-1 bg-secondary"></div>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center space-x-4 mb-4">
                <div className="w-12 h-1 bg-secondary"></div>
                <h4 className="text-secondary font-bold uppercase tracking-widest">Who We Are</h4>
              </div>
              <h2 className="text-4xl md:text-5xl font-heading font-black text-primary mb-8 leading-tight">Building Excellence Since 2008</h2>
              <p className="text-slate-600 mb-6 leading-relaxed text-lg">
                Shree Dev Construction Company is a premier construction firm based in India, dedicated to providing top-tier construction, renovation, and civil engineering services. With over a decade of experience, we have successfully delivered numerous residential and commercial projects that stand as testaments to our commitment to quality.
              </p>
              <p className="text-slate-600 mb-10 leading-relaxed text-lg">
                Our approach is rooted in transparency, innovation, and client satisfaction. We believe that every structure we build is not just a building, but a space where dreams are realized and futures are shaped.
              </p>
              
              <div className="grid grid-cols-2 gap-8">
                <div className="bg-light p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                  <div className="text-5xl font-heading font-black text-secondary mb-3">15+</div>
                  <div className="text-primary font-bold text-sm uppercase tracking-wider">Years Experience</div>
                </div>
                <div className="bg-light p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                  <div className="text-5xl font-heading font-black text-secondary mb-3">250+</div>
                  <div className="text-primary font-bold text-sm uppercase tracking-wider">Projects Completed</div>
                </div>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="grid grid-cols-2 gap-6 relative"
            >
              <div className="absolute inset-0 bg-secondary rounded-3xl transform translate-x-4 translate-y-4 -z-10"></div>
              <img 
                src="https://images.unsplash.com/photo-1541888086425-d81bb19240f5?q=80&w=2070&auto=format&fit=crop" 
                alt="Construction 1" 
                className="rounded-3xl h-72 w-full object-cover shadow-lg"
                referrerPolicy="no-referrer"
              />
              <img 
                src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=2071&auto=format&fit=crop" 
                alt="Construction 2" 
                className="rounded-3xl h-72 w-full object-cover mt-12 shadow-lg"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 bg-light">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white p-12 rounded-3xl shadow-lg border border-slate-100 hover:-translate-y-2 transition-transform duration-300"
            >
              <div className="w-20 h-20 bg-secondary/10 text-secondary rounded-2xl flex items-center justify-center mb-8">
                <Target size={40} />
              </div>
              <h3 className="text-3xl font-heading font-black text-primary mb-6">Our Mission</h3>
              <p className="text-slate-600 leading-relaxed text-lg">
                To deliver high-quality, cost-effective projects on schedule by employing and supporting motivated, flexible, and focused teams. We value the importance of our relationships and will continue to remain fair and true in our dealings with all employees, clients, vendors, and partners.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-white p-12 rounded-3xl shadow-lg border border-slate-100 hover:-translate-y-2 transition-transform duration-300"
            >
              <div className="w-20 h-20 bg-secondary/10 text-secondary rounded-2xl flex items-center justify-center mb-8">
                <Eye size={40} />
              </div>
              <h3 className="text-3xl font-heading font-black text-primary mb-6">Our Vision</h3>
              <p className="text-slate-600 leading-relaxed text-lg">
                To be the highest value provider of global construction services and technical expertise. We envision a future where our structures not only meet the functional needs of today but also contribute positively to the communities and environments of tomorrow.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-24 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <div className="flex items-center justify-center space-x-4 mb-4">
              <div className="w-12 h-1 bg-secondary"></div>
              <h4 className="text-secondary font-bold uppercase tracking-widest">Core Values</h4>
              <div className="w-12 h-1 bg-secondary"></div>
            </div>
            <h2 className="text-4xl md:text-5xl font-heading font-black mb-6">What Drives Us</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              { title: 'Integrity', desc: 'We conduct our business with the highest ethical standards, ensuring honesty and transparency.' },
              { title: 'Quality', desc: 'We are committed to excellence and delivering the best possible outcomes for our clients.' },
              { title: 'Safety', desc: 'The safety of our team and clients is paramount. We maintain strict safety protocols on all sites.' }
            ].map((value, idx) => (
              <div key={idx} className="bg-primary-light p-10 rounded-3xl border border-white/10 hover:border-secondary transition-colors duration-300 group">
                <Award className="text-secondary mb-8 transform group-hover:scale-110 transition-transform" size={48} />
                <h3 className="text-2xl font-heading font-bold mb-4">{value.title}</h3>
                <p className="text-slate-300 text-lg leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
