import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';

export default function Testimonials() {
  const testimonials = [
    {
      id: 1,
      name: 'Rajesh Kumar',
      role: 'Homeowner',
      content: 'Shree Dev Construction built our dream home exactly as we envisioned. Their attention to detail and commitment to quality is truly commendable. Highly recommended!',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=100&auto=format&fit=crop'
    },
    {
      id: 2,
      name: 'Priya Sharma',
      role: 'Business Owner',
      content: 'We hired them for our new office complex. The project was completed on time and within budget. The professionalism of their team made the whole process stress-free.',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=100&auto=format&fit=crop'
    },
    {
      id: 3,
      name: 'Amit Patel',
      role: 'Real Estate Developer',
      content: 'I have worked with many construction companies, but Shree Dev stands out for their structural integrity and innovative designs. They are my go-to partners for all future projects.',
      rating: 4,
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=100&auto=format&fit=crop'
    },
    {
      id: 4,
      name: 'Sneha Reddy',
      role: 'Interior Designer',
      content: 'Their renovation team is fantastic. They transformed an old, dilapidated building into a modern masterpiece. The finishing work was flawless.',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=100&auto=format&fit=crop'
    },
    {
      id: 5,
      name: 'Vikram Singh',
      role: 'Retail Store Owner',
      content: 'The commercial space they built for us has significantly improved our footfall. The layout is perfect and the build quality is top-notch.',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=100&auto=format&fit=crop'
    },
    {
      id: 6,
      name: 'Anjali Desai',
      role: 'Homeowner',
      content: 'From the initial consultation to the final handover, the team was transparent and communicative. We love our new renovated kitchen and living area.',
      rating: 4,
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=100&auto=format&fit=crop'
    }
  ];

  return (
    <div>
      {/* Page Header */}
      <section className="bg-primary py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img 
            src="https://images.unsplash.com/photo-1541888086425-d81bb19240f5?q=80&w=2070&auto=format&fit=crop" 
            alt="Testimonials Background" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
          <h1 className="text-5xl md:text-6xl font-heading font-black text-white mb-6">Client Testimonials</h1>
          <div className="flex items-center justify-center space-x-4">
            <div className="w-12 h-1 bg-secondary"></div>
            <p className="text-secondary font-bold uppercase tracking-widest">What People Say About Us</p>
            <div className="w-12 h-1 bg-secondary"></div>
          </div>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="py-24 bg-light">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {testimonials.map((testimonial, index) => (
              <motion.div 
                key={testimonial.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white p-10 rounded-3xl shadow-lg border border-slate-100 relative group hover:-translate-y-2 transition-transform duration-300"
              >
                <Quote className="absolute top-8 right-8 text-slate-100 transform group-hover:scale-110 transition-transform" size={80} />
                <div className="relative z-10">
                  <div className="flex space-x-1 mb-8">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        size={20} 
                        className={i < testimonial.rating ? "text-secondary fill-secondary" : "text-slate-200 fill-slate-200"} 
                      />
                    ))}
                  </div>
                  <p className="text-slate-600 mb-10 text-lg italic leading-relaxed">
                    "{testimonial.content}"
                  </p>
                  <div className="flex items-center">
                    <img 
                      src={testimonial.image} 
                      alt={testimonial.name} 
                      className="w-14 h-14 rounded-full object-cover mr-5 border-2 border-secondary/20"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <h4 className="font-bold text-primary text-lg">{testimonial.name}</h4>
                      <p className="text-xs text-secondary font-bold uppercase tracking-wider">{testimonial.role}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
