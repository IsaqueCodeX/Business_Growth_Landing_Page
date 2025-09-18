import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const testimonials = [
  {
    name: 'Ana Silva',
    role: 'CEO, InnovaCorp',
    content: 'A parceria com a TX CORP foi transformadora para nossos negócios. A solução desenvolvida otimizou nossos processos e aumentou nossa eficiência operacional em 250%. Recomendo fortemente!',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop&crop=face'
  },
  {
    name: 'Carlos Roberto',
    role: 'CTO, StartupTech',
    content: 'Profissionalismo excepcional! Entregaram nossa plataforma no prazo e com qualidade superior. Recomendo para qualquer empresa que busca inovação.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face'
  },
  {
    name: 'Mariana Costa',
    role: 'Diretora, EcommercePlus',
    content: 'A automação de processos que desenvolveram nos poupou 40 horas semanais. ROI incrível e suporte técnico sempre disponível.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face'
  }
];

export function TestimonialsSection() {
  return (
    <section id="depoimentos" className="py-24 bg-gradient-to-b from-background to-secondary/10">
      <div className="container mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            O que Nossos <span className="gradient-text">Clientes Dizem</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Confiança conquistada através de resultados excepcionais e relacionamentos duradouros.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02, y: -5 }}
            >
              <Card className="glass-card border-0 h-full relative overflow-hidden group">
                <CardContent className="p-8">
                  {/* Quote Icon */}
                  <motion.div
                    className="absolute top-6 right-6 opacity-20 group-hover:opacity-40 transition-opacity duration-300"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                  >
                    <Quote className="h-12 w-12 text-primary" />
                  </motion.div>

                  {/* Rating */}
                  <motion.div
                    className="flex space-x-1 mb-6"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4, delay: (index * 0.2) + 0.2 }}
                    viewport={{ once: true }}
                  >
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, rotate: -90 }}
                        whileInView={{ opacity: 1, rotate: 0 }}
                        transition={{ duration: 0.3, delay: (index * 0.2) + (i * 0.1) }}
                        viewport={{ once: true }}
                      >
                        <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                      </motion.div>
                    ))}
                  </motion.div>

                  {/* Content */}
                  <motion.p
                    className="text-lg mb-8 leading-relaxed relative z-10"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.6, delay: (index * 0.2) + 0.4 }}
                    viewport={{ once: true }}
                  >
                    "{testimonial.content}"
                  </motion.p>

                  {/* Author */}
                  <motion.div
                    className="flex items-center space-x-4"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: (index * 0.2) + 0.6 }}
                    viewport={{ once: true }}
                  >
                    <motion.div
                      className="relative"
                      whileHover={{ scale: 1.1 }}
                    >
                      <img
                        src={testimonial.image}
                        alt={testimonial.name}
                        className="w-12 h-12 rounded-full object-cover border-2 border-primary/20"
                      />
                      <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-primary/20 to-accent/20"></div>
                    </motion.div>
                    <div>
                      <h4 className="font-semibold text-lg">{testimonial.name}</h4>
                      <p className="text-muted-foreground text-sm">{testimonial.role}</p>
                    </div>
                  </motion.div>

                  {/* Hover Effect */}
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Trust Indicators */}
        <motion.div
          className="mt-20 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
        >
          <p className="text-muted-foreground mb-8">Empresas que confiam na TX CORP:</p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12 opacity-60 hover:opacity-100 transition-opacity duration-500">
            {['InnovaCorp', 'StartupTech', 'EcommercePlus', 'DigitalFlow', 'NextGen'].map((company, index) => (
              <motion.div
                key={company}
                className="text-lg font-semibold"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
              >
                {company}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}