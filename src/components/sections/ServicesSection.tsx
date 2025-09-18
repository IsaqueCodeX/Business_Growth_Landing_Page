import { motion } from 'framer-motion';
import { Code, Smartphone, Cloud, Database, Shield, Zap } from 'lucide-react';

const services = [
  {
    icon: Code,
    title: 'Desenvolvimento Web',
    description: 'Aplicações web modernas e responsivas usando as melhores tecnologias do mercado.',
    features: ['React/Next.js', 'TypeScript', 'Tailwind CSS', 'API REST']
  },
  {
    icon: Smartphone,
    title: 'Apps Mobile',
    description: 'Aplicativos móveis nativos e híbridos para iOS e Android com performance superior.',
    features: ['React Native', 'Flutter', 'Swift', 'Kotlin']
  },
  {
    icon: Cloud,
    title: 'Cloud Computing',
    description: 'Infraestrutura na nuvem escalável e segura para seu negócio crescer sem limites.',
    features: ['AWS', 'Google Cloud', 'Azure', 'DevOps']
  },
  {
    icon: Database,
    title: 'Backend & APIs',
    description: 'APIs robustas e bancos de dados otimizados para performance e segurança.',
    features: ['Node.js', 'Python', 'PostgreSQL', 'MongoDB']
  },
  {
    icon: Shield,
    title: 'Segurança Digital',
    description: 'Proteção avançada contra ameaças cibernéticas e conformidade com regulamentações.',
    features: ['Pentesting', 'LGPD', 'Criptografia', 'Auditoria']
  },
  {
    icon: Zap,
    title: 'Automação',
    description: 'Processos automatizados que aumentam a eficiência e reduzem custos operacionais.',
    features: ['RPA', 'IA/ML', 'Integração', 'Chatbots']
  }
];

export function ServicesSection() {
  return (
    <section id="servicos" className="py-24 bg-gradient-to-b from-secondary/20 to-background">
      <div className="container mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Nossos <span className="gradient-text">Serviços</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Oferecemos soluções tecnológicas completas para transformar seu negócio 
            e acelerar seu crescimento no mercado digital.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              className="glass-card p-8 group hover:shadow-xl transition-all duration-500"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02, y: -5 }}
            >
              {/* Icon */}
              <motion.div
                className="bg-gradient-to-br from-primary to-accent p-4 rounded-2xl w-fit mb-6 group-hover:scale-110 transition-transform duration-300"
                whileHover={{ rotate: 5 }}
              >
                <service.icon className="h-8 w-8 text-white" />
              </motion.div>

              {/* Title */}
              <h3 className="text-2xl font-bold mb-4 group-hover:text-primary transition-colors duration-300">
                {service.title}
              </h3>

              {/* Description */}
              <p className="text-muted-foreground mb-6 leading-relaxed">
                {service.description}
              </p>

              {/* Features */}
              <div className="space-y-2">
                {service.features.map((feature, idx) => (
                  <motion.div
                    key={feature}
                    className="flex items-center space-x-2"
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: (index * 0.1) + (idx * 0.05) }}
                    viewport={{ once: true }}
                  >
                    <div className="w-2 h-2 bg-gradient-to-r from-primary to-accent rounded-full"></div>
                    <span className="text-sm font-medium">{feature}</span>
                  </motion.div>
                ))}
              </div>

              {/* Hover Effect */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-primary/5 to-accent/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                initial={false}
              />
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <motion.button
            className="btn-cta"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              const element = document.querySelector('#contato');
              element?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            Solicitar Orçamento
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}