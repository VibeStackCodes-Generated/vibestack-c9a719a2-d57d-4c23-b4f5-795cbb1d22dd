import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Code2, Palette, Zap, Globe } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const skills = [
  'React', 'TypeScript', 'Node.js', 'Python',
  'PostgreSQL', 'AWS', 'Docker', 'GraphQL',
  'Next.js', 'Tailwind CSS', 'Redis', 'Go',
];

const highlights = [
  { icon: Code2, label: '5+ Years', desc: 'Building for the web' },
  { icon: Globe, label: '30+ Projects', desc: 'Shipped to production' },
  { icon: Palette, label: 'UI/UX', desc: 'Design-driven development' },
  { icon: Zap, label: 'Performance', desc: 'Optimized & scalable' },
];

export default function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="about" className="py-24 sm:py-32 relative">
      <div className="max-w-6xl mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="text-primary font-mono text-sm mb-2">01. About Me</p>
          <h2 className="text-3xl sm:text-4xl font-bold mb-12">
            A bit about <span className="gradient-text">myself</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Bio */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Hey there! I'm Alex, a full-stack developer based in San Francisco with a passion for building elegant, performant web applications. I love turning complex problems into simple, beautiful interfaces.
              </p>
              <p>
                After graduating from UC Berkeley with a degree in Computer Science, I spent three years at a fast-growing fintech startup where I helped scale the platform from 10K to 500K users. Now I work as a senior engineer at a design-forward agency, collaborating with talented designers and product teams.
              </p>
              <p>
                When I'm not coding, you'll find me hiking the Marin Headlands, experimenting with pour-over coffee, or contributing to open-source projects. I believe great software is built at the intersection of engineering excellence and thoughtful design.
              </p>
            </div>

            {/* Skills */}
            <div className="mt-8">
              <p className="text-sm font-medium text-foreground mb-3">Technologies I work with:</p>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <Badge
                    key={skill}
                    variant="secondary"
                    className="bg-secondary text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors cursor-default"
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Highlights + Photo */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="space-y-6"
          >
            {/* Photo */}
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-br from-primary/30 to-purple-600/20 rounded-2xl blur-sm group-hover:blur-md transition-all" />
              <div className="relative rounded-2xl overflow-hidden border border-border">
                <img
                  src="https://img.vibestack.site/s/developer%20portrait%20studio%20lighting/500/500"
                  alt="Alex Rivera portrait"
                  loading="lazy"
                  className="w-full aspect-square object-cover"
                />
              </div>
            </div>

            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-3">
              {highlights.map(({ icon: Icon, label, desc }) => (
                <div
                  key={label}
                  className="bg-card border border-border rounded-xl p-4 hover:border-primary/30 transition-colors"
                >
                  <Icon size={20} className="text-primary mb-2" />
                  <p className="font-semibold text-foreground text-sm">{label}</p>
                  <p className="text-xs text-muted-foreground">{desc}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
