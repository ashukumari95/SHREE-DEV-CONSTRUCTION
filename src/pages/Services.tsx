import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Building2, HardHat, Wrench, Ruler, PaintBucket, ArrowRight } from 'lucide-react';

export default function Services() {
  const services = [
    {
      id: 'residential',
      icon: <Building2 size={48} />,
      title: 'Residential Construction',
      description: 'We build dream homes from the ground up. Our residential construction services cover everything from single-family homes to multi-unit complexes. We focus on modern designs, energy efficiency, and premium materials to create living spaces that last generations.',
      features: ['Custom Home Building', 'Multi-family Units', 'Eco-friendly Designs', 'Turnkey Solutions']
    },
    {
      id: 'commercial',
      icon: <HardHat size={48} />,
      title: 'Commercial Construction',
      description: 'Delivering state-of-the-art commercial spaces that drive business success. From office buildings and retail stores to warehouses and industrial facilities, we manage complex commercial projects with strict adherence to timelines and budgets.',
      features: ['Office Buildings', 'Retail Spaces', 'Industrial Facilities', 'Project Management']
    },
    {
      id: 'renovation',
      icon: <Wrench size={48} />,
      title: 'Renovation & Remodeling',
      description: 'Breathe new life into existing structures. Whether it is a complete home makeover, a kitchen remodel, or upgrading a commercial space, our renovation team ensures minimal disruption while delivering maximum impact.',
      features: ['Home Additions', 'Kitchen & Bath Remodels', 'Commercial Upgrades', 'Structural Repairs']
    },
    {
      id: 'interior',
      icon: <PaintBucket size={48} />,
      title: 'Interior Work',
      description: 'Comprehensive interior finishing services that transform empty shells into functional, beautiful spaces. We handle flooring, painting, ceiling work, and custom carpentry with meticulous attention to detail.',
      features: ['Custom Carpentry', 'Flooring & Tiling', 'Painting & Finishing', 'False Ceilings']
    },
    {
      id: 'civil',
      icon: <Ruler size={48} />,
      title: 'Civil Engineering Services',
      description: 'Expert civil engineering solutions ensuring the structural integrity and safety of every project. We provide site analysis, structural design, foundation work, and comprehensive engineering consulting.',
      features: ['Structural Design', 'Site Analysis', 'Foundation Work', 'Engineering Consulting']
    }
  ];

  return (
    <div>
      {/* Page Header */}
      <section className="bg-primary py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img 
            src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?q=80&w=2070&auto=format&fit=crop" 
            alt="Services Background" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
          <h1 className="text-5xl md:text-6xl font-heading font-black text-white mb-6">Our Services</h1>
          <div className="flex items-center justify-center space-x-4">
            <div className="w-12 h-1 bg-secondary"></div>
            <p className="text-secondary font-bold uppercase tracking-widest">Comprehensive Construction Solutions</p>
            <div className="w-12 h-1 bg-secondary"></div>
          </div>
        </div>
      </section>

      {/* Services List */}
      <section className="py-24 bg-light">
        <div className="max-w-7xl mx-auto px-4">
          <div className="space-y-16">
            {services.map((service, index) => (
              <motion.div 
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
                className={`bg-white rounded-3xl shadow-lg border border-slate-100 overflow-hidden flex flex-col group hover:shadow-2xl transition-shadow duration-300 ${index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'}`}
              >
                <div className="lg:w-1/3 bg-primary p-12 flex flex-col justify-center items-center text-center text-white relative overflow-hidden">
                  <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
                  <div className="relative z-10">
                    <div className="w-24 h-24 bg-secondary rounded-2xl flex items-center justify-center mb-8 mx-auto shadow-xl shadow-secondary/30 transform group-hover:scale-110 transition-transform duration-300">
                      {service.icon}
                    </div>
                    <h3 className="text-3xl font-heading font-black">{service.title}</h3>
                  </div>
                </div>
                
                <div className="lg:w-2/3 p-10 lg:p-16 flex flex-col justify-center">
                  <p className="text-slate-600 text-lg leading-relaxed mb-10">
                    {service.description}
                  </p>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
                    {service.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center text-primary font-bold">
                        <div className="w-3 h-3 bg-secondary rounded-full mr-4"></div>
                        {feature}
                      </div>
                    ))}
                  </div>
                  
                  <div>
                    <Link 
                      to="/contact" 
                      className="inline-flex items-center bg-secondary hover:bg-secondary-hover text-white px-10 py-4 rounded-md font-bold uppercase tracking-wider text-sm transition-all shadow-lg shadow-secondary/30 hover:shadow-secondary/50 hover:-translate-y-1"
                    >
                      Get Quote <ArrowRight size={20} className="ml-3" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      {/* CTA */}
      <section className="py-24 bg-primary text-center px-4 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
        <div className="relative z-10 max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-heading font-black text-white mb-8">Need a custom solution?</h2>
          <p className="text-slate-300 mb-12 text-lg leading-relaxed">We understand that every project is unique. Contact us to discuss your specific requirements and get a tailored proposal from our experts.</p>
          <Link 
            to="/contact" 
            className="inline-block bg-white text-primary px-10 py-5 rounded-md font-bold uppercase tracking-wider hover:bg-secondary hover:text-white transition-all shadow-xl hover:-translate-y-1"
          >
            Contact Our Experts
          </Link>
        </div>
      </section>
    </div>
  );
}
