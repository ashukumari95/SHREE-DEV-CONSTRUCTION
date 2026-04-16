import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ExternalLink, Maximize2 } from 'lucide-react';

export default function Projects() {
  const [filter, setFilter] = useState('All');

  const projects = [
    {
      id: 1,
      title: 'Skyline Residential Complex',
      category: 'Residential',
      image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=2000&auto=format&fit=crop',
      description: 'A premium 15-story residential complex with modern amenities.'
    },
    {
      id: 2,
      title: 'Tech Hub Office Park',
      category: 'Commercial',
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop',
      description: 'State-of-the-art commercial office space for IT companies.'
    },
    {
      id: 3,
      title: 'Heritage Villa Renovation',
      category: 'Renovation',
      image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2075&auto=format&fit=crop',
      description: 'Complete restoration and modernization of a 50-year-old villa.'
    },
    {
      id: 4,
      title: 'Grand Mall Plaza',
      category: 'Commercial',
      image: 'https://images.unsplash.com/photo-1519999482648-25049ddd37b1?q=80&w=2126&auto=format&fit=crop',
      description: 'A sprawling shopping mall with over 200 retail outlets.'
    },
    {
      id: 5,
      title: 'Serenity Lake Houses',
      category: 'Residential',
      image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2070&auto=format&fit=crop',
      description: 'Luxury lakeside independent houses with eco-friendly designs.'
    },
    {
      id: 6,
      title: 'City Center Bridge',
      category: 'Civil',
      image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=2069&auto=format&fit=crop',
      description: 'A major infrastructure project connecting two city districts.'
    }
  ];

  const categories = ['All', 'Residential', 'Commercial', 'Renovation', 'Civil'];

  const filteredProjects = filter === 'All' 
    ? projects 
    : projects.filter(p => p.category === filter);

  return (
    <div>
      {/* Page Header */}
      <section className="bg-primary py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img 
            src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=2071&auto=format&fit=crop" 
            alt="Projects Background" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
          <h1 className="text-5xl md:text-6xl font-heading font-black text-white mb-6">Our Projects</h1>
          <div className="flex items-center justify-center space-x-4">
            <div className="w-12 h-1 bg-secondary"></div>
            <p className="text-secondary font-bold uppercase tracking-widest">Showcasing Our Best Work</p>
            <div className="w-12 h-1 bg-secondary"></div>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section className="py-24 bg-light">
        <div className="max-w-7xl mx-auto px-4">
          
          {/* Filters */}
          <div className="flex flex-wrap justify-center gap-4 mb-16">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-8 py-3 rounded-md text-sm font-bold uppercase tracking-wider transition-all shadow-sm ${
                  filter === cat 
                    ? 'bg-secondary text-white shadow-secondary/30 scale-105' 
                    : 'bg-white text-primary hover:bg-primary hover:text-white border border-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Projects Grid */}
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            <AnimatePresence>
              {filteredProjects.map((project) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  className="group relative rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all bg-white border border-slate-100"
                >
                  <div className="relative h-72 overflow-hidden">
                    <img 
                      src={project.image} 
                      alt={project.title} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-primary/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-6">
                      <button className="w-14 h-14 bg-secondary rounded-full flex items-center justify-center text-white hover:bg-white hover:text-secondary transition-colors transform translate-y-8 group-hover:translate-y-0 duration-300 shadow-lg">
                        <Maximize2 size={24} />
                      </button>
                      <button className="w-14 h-14 bg-white rounded-full flex items-center justify-center text-primary hover:bg-secondary hover:text-white transition-colors transform translate-y-8 group-hover:translate-y-0 duration-300 delay-75 shadow-lg">
                        <ExternalLink size={24} />
                      </button>
                    </div>
                  </div>
                  <div className="p-8">
                    <div className="text-xs font-bold text-secondary uppercase tracking-widest mb-3">{project.category}</div>
                    <h3 className="text-2xl font-heading font-black text-primary mb-3">{project.title}</h3>
                    <p className="text-slate-600 text-base line-clamp-2">{project.description}</p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

        </div>
      </section>
    </div>
  );
}
