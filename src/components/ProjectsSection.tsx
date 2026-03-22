import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { ExternalLink, Github, ArrowUpRight } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';

const projects = [
  {
    title: 'CloudSync Dashboard',
    description:
      'A real-time cloud infrastructure monitoring dashboard with live metrics, alerting, and team collaboration features. Built for DevOps teams managing multi-cloud environments.',
    tech: ['React', 'TypeScript', 'WebSocket', 'D3.js', 'AWS'],
    image: 'https://img.vibestack.site/s/dashboard%20dark%20analytics/600/400',
    github: 'https://github.com',
    live: 'https://example.com',
    color: 'from-violet-500/20 to-indigo-500/20',
  },
  {
    title: 'Nomad Marketplace',
    description:
      'A peer-to-peer marketplace for digital nomads to find co-working spaces, short-term housing, and local experiences. Features real-time chat and Stripe payments.',
    tech: ['Next.js', 'Node.js', 'PostgreSQL', 'Stripe', 'Mapbox'],
    image: 'https://img.vibestack.site/s/marketplace%20app%20modern/600/400',
    github: 'https://github.com',
    live: 'https://example.com',
    color: 'from-purple-500/20 to-pink-500/20',
  },
  {
    title: 'Pulse Fitness',
    description:
      'An AI-powered fitness tracking app that generates personalized workout plans and nutrition guides. Integrates with Apple Health and Fitbit for seamless data sync.',
    tech: ['React Native', 'Python', 'TensorFlow', 'FastAPI', 'Redis'],
    image: 'https://img.vibestack.site/s/fitness%20app%20dark%20UI/600/400',
    github: 'https://github.com',
    live: 'https://example.com',
    color: 'from-emerald-500/20 to-teal-500/20',
  },
  {
    title: 'Artisan CMS',
    description:
      'A headless content management system designed for creative agencies. Features a visual page builder, asset management, and a powerful GraphQL API for content delivery.',
    tech: ['Go', 'GraphQL', 'React', 'Docker', 'MongoDB'],
    image: 'https://img.vibestack.site/s/CMS%20editor%20dark%20mode/600/400',
    github: 'https://github.com',
    live: 'https://example.com',
    color: 'from-amber-500/20 to-orange-500/20',
  },
];

export default function ProjectsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="projects" className="py-24 sm:py-32 relative">
      <div className="max-w-6xl mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="text-primary font-mono text-sm mb-2">02. Projects</p>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Things I've <span className="gradient-text">built</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mb-12">
            A selection of projects I've worked on — from full-stack web apps to mobile experiences and developer tools.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.15 * index }}
            >
              <Card className="group bg-card border-border hover:border-primary/30 transition-all duration-300 overflow-hidden h-full">
                {/* Image */}
                <div className="relative overflow-hidden">
                  <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-60 z-10`} />
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {/* Overlay links */}
                  <div className="absolute top-3 right-3 z-20 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-background/80 backdrop-blur-sm p-2 rounded-lg hover:bg-primary/20 transition-colors"
                      aria-label={`${project.title} GitHub`}
                    >
                      <Github size={16} />
                    </a>
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-background/80 backdrop-blur-sm p-2 rounded-lg hover:bg-primary/20 transition-colors"
                      aria-label={`${project.title} live site`}
                    >
                      <ExternalLink size={16} />
                    </a>
                  </div>
                </div>

                <CardContent className="p-5">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>
                    <ArrowUpRight
                      size={18}
                      className="text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all mt-1 shrink-0"
                    />
                  </div>
                  <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.map((t) => (
                      <Badge
                        key={t}
                        variant="secondary"
                        className="bg-secondary/80 text-xs text-muted-foreground font-mono"
                      >
                        {t}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
