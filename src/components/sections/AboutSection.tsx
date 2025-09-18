import { motion } from 'framer-motion';
import { Target, Users, Lightbulb, Award } from 'lucide-react';

const features = [
  {
    icon: Target,
    title: 'Foco em Resultados',
    description: 'Desenvolvemos soluções orientadas por dados que geram valor real para o seu negócio.'
  },
  {
    icon: Users,
    title: 'Equipe Especializada',
    description: 'Profissionais altamente qualificados com experiência em tecnologias de ponta.'
  },
  {
    icon: Lightbulb,
    title: 'Inovação Constante',
    description: 'Sempre na vanguarda das tendências tecnológicas para oferecer o melhor.'
  },
  {
    icon: Award,
    title: 'Qualidade Garantida',
    description: 'Processos rigorosos de qualidade e testes para entregar excelência.'
  }
];

export function AboutSection() {
  return (
    <section id="sobre" className="py-24 bg-gradient-to-b from-background to-secondary/20">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <motion.h2
              className="text-3xl md:text-5xl font-bold mb-6 leading-tight"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              Sobre a <span className="gradient-text">TX CORP</span>
            </motion.h2>

            <motion.p
              className="text-lg text-muted-foreground mb-8 leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
            >
              Somos uma empresa de tecnologia especializada em transformar visões em realidade digital. 
              Com mais de 5 anos de experiência, desenvolvemos soluções personalizadas que impulsionam 
              o crescimento e a inovação em diversos setores.
            </motion.p>

            <motion.p
              className="text-lg text-muted-foreground mb-8 leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              viewport={{ once: true }}
            >
              Nossa missão é criar tecnologias que não apenas atendem às necessidades atuais, 
              mas antecipam o futuro, oferecendo soluções escaláveis e sustentáveis.
            </motion.p>

            <motion.div
              className="flex flex-wrap gap-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              viewport={{ once: true }}
            >
              {['React', 'Node.js', 'Python', 'AWS', 'Docker', 'TypeScript'].map((tech, index) => (
                <span
                  key={tech}
                  className="px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium"
                >
                  {tech}
                </span>
              ))}
            </motion.div>
          </motion.div>

          {/* Features Grid */}
          <motion.div
            className="grid md:grid-cols-2 gap-6"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                className="glass-card p-6 hover:scale-105 transition-transform duration-300"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
              >
                <div className="bg-gradient-to-br from-primary to-accent p-3 rounded-xl w-fit mb-4">
                  <feature.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}