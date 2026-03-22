import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Mail, MapPin, ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function ContactSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="contact" className="py-24 sm:py-32 relative">
      <div className="max-w-3xl mx-auto px-6 text-center" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="text-primary font-mono text-sm mb-2">03. Contact</p>
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">
            Let's work <span className="gradient-text">together</span>
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto mb-10 leading-relaxed">
            I'm always open to new opportunities, interesting projects, and meeting fellow developers. Whether you have a question or just want to say hi, my inbox is always open.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <Button
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground px-10 group"
              asChild
            >
              <a href="mailto:alex@example.com">
                <Mail size={18} className="mr-2" />
                Send me an email
                <ArrowUpRight size={16} className="ml-1 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            </Button>
          </div>

          <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
            <MapPin size={14} className="text-primary" />
            San Francisco, CA
          </div>
        </motion.div>
      </div>
    </section>
  );
}
