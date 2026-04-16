import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle, HardHat, Ruler, Building2, Wrench, Users, Trophy, Clock, ArrowUpRight } from 'lucide-react';

export default function Home() {
  const services = [
    {
      icon: <Building2 size={36} />,
      title: 'Residential Construction',
      description: 'Custom home building with premium materials and modern designs tailored to your lifestyle.',
    },
    {
      icon: <HardHat size={36} />,
      title: 'Commercial Construction',
      description: 'State-of-the-art office spaces, retail stores, and commercial complexes built for success.',
    },
    {
      icon: <Wrench size={36} />,
      title: 'Renovation & Remodeling',
      description: 'Transform your existing spaces with our expert remodeling and renovation services.',
    },
    {
      icon: <Ruler size={36} />,
      title: 'Civil Engineering',
      description: 'Comprehensive civil engineering solutions ensuring structural integrity and safety.',
    },
  ];

  const features = [
    { icon: <Trophy size={28} />, title: 'Quality Craftsmanship', desc: 'We use the best materials and skilled professionals.' },
    { icon: <Clock size={28} />, title: 'On-Time Delivery', desc: 'Strict adherence to project timelines and schedules.' },
    { icon: <Users size={28} />, title: 'Expert Team', desc: 'Highly qualified engineers and construction workers.' },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1541888086425-d81bb19240f5?q=80&w=2070&auto=format&fit=crop" 
            alt="Construction Site" 
            className="w-full h-full object-cover animate-slow-zoom"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-primary/80 mix-blend-multiply"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/40 to-transparent opacity-90"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center mt-16">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <span className="inline-block py-1.5 px-4 rounded-full bg-secondary/20 text-secondary border border-secondary/30 text-sm font-bold tracking-[0.2em] uppercase mb-8 backdrop-blur-sm">
              Shree Dev Construction Company
            </span>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-heading font-black text-white mb-8 leading-[1.1]">
              Building Your Dreams <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-yellow-300">
                Into Reality
              </span>
            </h1>
            <p className="text-lg md:text-xl text-slate-300 mb-12 max-w-2xl mx-auto font-light leading-relaxed">
              Premium construction services delivering excellence, innovation, and unmatched quality for residential and commercial projects.
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-6">
              <Link 
                to="/contact" 
                className="bg-secondary hover:bg-secondary-hover text-white px-10 py-4 rounded-md font-bold uppercase tracking-wider transition-all shadow-xl shadow-secondary/30 hover:shadow-secondary/50 hover:-translate-y-1 w-full sm:w-auto text-center flex items-center justify-center"
              >
                Get a Free Quote <ArrowRight className="ml-2" size={20} />
              </Link>
              <Link 
                to="/projects" 
                className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/30 px-10 py-4 rounded-md font-bold uppercase tracking-wider transition-all w-full sm:w-auto text-center hover:-translate-y-1"
              >
                View Our Work
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-24 bg-light">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex items-center space-x-4 mb-4">
                <div className="w-12 h-1 bg-secondary"></div>
                <h4 className="text-secondary font-bold uppercase tracking-widest">About Our Company</h4>
              </div>
              <h2 className="text-4xl md:text-5xl font-heading font-black text-primary mb-6 leading-tight">We Are The Best Construction Company In India</h2>
              <p className="text-slate-600 mb-8 leading-relaxed text-lg">
                With years of experience in the construction industry, Shree Dev Construction Company has built a reputation for delivering high-quality projects on time and within budget. We specialize in both residential and commercial construction, bringing innovation and excellence to every project.
              </p>
              <ul className="space-y-5 mb-10">
                {[
                  'Over 15 years of industry experience',
                  'Award-winning construction quality',
                  '100% satisfaction guarantee',
                  'Expert team of engineers and architects'
                ].map((item, i) => (
                  <li key={i} className="flex items-center text-primary font-semibold text-lg">
                    <CheckCircle className="text-secondary mr-4 shrink-0" size={24} />
                    {item}
                  </li>
                ))}
              </ul>
              <Link to="/about" className="inline-flex items-center text-primary font-bold uppercase tracking-wider hover:text-secondary transition-colors group">
                Read More About Us 
                <span className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center ml-4 group-hover:bg-secondary group-hover:text-white transition-all">
                  <ArrowRight size={20} />
                </span>
              </Link>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="absolute inset-0 bg-secondary rounded-3xl transform translate-x-6 translate-y-6"></div>
              <img 
                src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=2071&auto=format&fit=crop" 
                alt="Construction Team" 
                className="relative z-10 rounded-3xl shadow-2xl w-full h-[600px] object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-10 -left-10 z-20 bg-white p-8 rounded-2xl shadow-2xl border-l-4 border-secondary flex items-center space-x-6">
                <div className="text-5xl font-heading font-black text-secondary">15+</div>
                <div className="text-primary font-bold uppercase tracking-wider text-sm leading-snug">Years of<br/>Experience</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <div className="flex items-center justify-center space-x-4 mb-4">
              <div className="w-12 h-1 bg-secondary"></div>
              <h4 className="text-secondary font-bold uppercase tracking-widest">Our Services</h4>
              <div className="w-12 h-1 bg-secondary"></div>
            </div>
            <h2 className="text-4xl md:text-5xl font-heading font-black text-primary mb-6">What We Do Best</h2>
            <p className="text-slate-600 text-lg">We offer a comprehensive range of construction services tailored to meet your specific needs, ensuring quality and durability in every build.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-light p-10 rounded-2xl shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 border border-slate-100 group relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/5 rounded-bl-full -mr-16 -mt-16 transition-transform group-hover:scale-150"></div>
                <div className="w-20 h-20 bg-white text-secondary rounded-xl flex items-center justify-center mb-8 shadow-md group-hover:bg-secondary group-hover:text-white transition-colors relative z-10">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-heading font-bold text-primary mb-4 relative z-10">{service.title}</h3>
                <p className="text-slate-600 mb-8 line-clamp-3 relative z-10">{service.description}</p>
                <Link to="/services" className="inline-flex items-center text-sm font-bold uppercase tracking-wider text-primary hover:text-secondary transition-colors relative z-10 group/link">
                  Learn More <ArrowUpRight size={18} className="ml-2 transform group-hover/link:translate-x-1 group-hover/link:-translate-y-1 transition-transform" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-primary text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="absolute inset-0 bg-secondary rounded-3xl transform -translate-x-4 -translate-y-4"></div>
              <img 
                src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?q=80&w=2070&auto=format&fit=crop" 
                alt="Engineering" 
                className="relative z-10 rounded-3xl shadow-2xl h-[600px] w-full object-cover"
                referrerPolicy="no-referrer"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex items-center space-x-4 mb-4">
                <div className="w-12 h-1 bg-secondary"></div>
                <h4 className="text-secondary font-bold uppercase tracking-widest">Why Choose Us</h4>
              </div>
              <h2 className="text-4xl md:text-5xl font-heading font-black mb-6 leading-tight">Building Trust Through Quality</h2>
              <p className="text-slate-400 mb-12 leading-relaxed text-lg">
                We don't just build structures; we build relationships based on trust, transparency, and exceptional results. Our commitment to excellence sets us apart in the construction industry.
              </p>
              
              <div className="space-y-8">
                {features.map((feature, index) => (
                  <div key={index} className="flex group">
                    <div className="w-16 h-16 rounded-2xl bg-primary-light flex items-center justify-center text-secondary shrink-0 mr-6 group-hover:bg-secondary group-hover:text-white transition-colors shadow-lg">
                      {feature.icon}
                    </div>
                    <div>
                      <h3 className="text-2xl font-heading font-bold mb-2">{feature.title}</h3>
                      <p className="text-slate-400 leading-relaxed">{feature.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials Preview */}
      <section className="py-24 bg-light">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <div className="flex items-center justify-center space-x-4 mb-4">
              <div className="w-12 h-1 bg-secondary"></div>
              <h4 className="text-secondary font-bold uppercase tracking-widest">Testimonials</h4>
              <div className="w-12 h-1 bg-secondary"></div>
            </div>
            <h2 className="text-4xl md:text-5xl font-heading font-black text-primary mb-6">What Our Clients Say</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: 'Rajesh Kumar', role: 'Homeowner', text: 'Shree Dev Construction built our dream home exactly as we envisioned. Highly recommended!' },
              { name: 'Priya Sharma', role: 'Business Owner', text: 'The project was completed on time and within budget. The professionalism of their team made the whole process stress-free.' },
              { name: 'Amit Patel', role: 'Real Estate Developer', text: 'They stand out for their structural integrity and innovative designs. My go-to partners for all future projects.' }
            ].map((t, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-white p-10 rounded-3xl shadow-lg border border-slate-100 relative group hover:-translate-y-2 transition-transform duration-300"
              >
                <div className="absolute top-0 right-10 w-12 h-1 bg-secondary rounded-b-md"></div>
                <div className="flex space-x-1 mb-6">
                  {[...Array(5)].map((_, j) => <span key={j} className="text-secondary text-xl">★</span>)}
                </div>
                <p className="text-slate-600 mb-8 text-lg italic leading-relaxed">"{t.text}"</p>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-primary-light rounded-full flex items-center justify-center text-white font-bold text-xl mr-4">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-primary">{t.name}</h4>
                    <p className="text-xs text-secondary font-bold uppercase tracking-wider">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-16">
            <Link to="/testimonials" className="inline-flex items-center bg-primary hover:bg-primary-light text-white px-8 py-4 rounded-md font-bold uppercase tracking-wider transition-all shadow-xl hover:-translate-y-1">
              View All Testimonials <ArrowRight size={20} className="ml-3" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-secondary relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
        <div className="max-w-5xl mx-auto px-4 text-center relative z-10">
          <h2 className="text-5xl md:text-6xl font-heading font-black text-white mb-8 leading-tight">Ready to Start Your Next Project?</h2>
          <p className="text-white/90 text-xl mb-12 max-w-3xl mx-auto font-medium">
            Contact us today for a free consultation and let's discuss how we can bring your vision to life with our expert team.
          </p>
          <Link 
            to="/contact" 
            className="inline-flex items-center bg-primary text-white px-12 py-5 rounded-md font-bold uppercase tracking-wider hover:bg-white hover:text-primary transition-all shadow-2xl hover:-translate-y-1 text-lg"
          >
            Contact Us Now <ArrowRight size={24} className="ml-3" />
          </Link>
        </div>
      </section>
    </div>
  );
}
