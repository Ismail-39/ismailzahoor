import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import ServiceCard from '@/components/ServiceCard.jsx';

function ServicesPage() {
  const services = [
    {
      title: 'Career Coaching.',
      description: 'A transformative 1-on-1 coaching experience tailored for professionals seeking rapid advancement, a career pivot, or deep clarity on their next monumental step.',
      benefits: [
        'Strategic career roadmapping',
        'Interview & negotiation mastery',
        'Leadership identity development',
        'Navigating complex transitions'
      ],
      ctaText: 'Request Consultation',
      ctaLink: '/contact',
    },
    {
      title: 'Education Consulting.',
      description: 'Expert guidance designed for students and ambitious learners aiming to optimize their academic trajectory and align it seamlessly with high-impact career goals.',
      benefits: [
        'Academic pathway optimization',
        'High-performance study frameworks',
        'University & program selection',
        'Future-proofing skill acquisition'
      ],
      ctaText: 'Learn More',
      ctaLink: '/contact',
    },
    {
      title: 'Workflow Automation & Process Optimization.',
      description: 'Leveraging 9 years of dedicated experience and a profound passion for automation, I architect digital ecosystems that eliminate friction. By integrating powerful tools, I streamline complex processes, construct custom operational dashboards, manage large-scale projects, and foster high-performance collaboration.',
      benefits: [
        'n8n: Advanced logic and workflow automation',
        'Notion: Custom dashboards and knowledge hubs',
        'Asana: Strategic task and project management',
        'Miro: Visual mapping for team collaboration'
      ],
      ctaText: 'Optimize Your Workflow',
      ctaLink: '/contact',
    }
  ];

  return (
    <>
      <Helmet>
        <title>Services | Ismail Zahoor</title>
        <meta name="description" content="Minimalist, high-impact career coaching, education consultancy, and workflow automation services." />
      </Helmet>

      <div className="min-h-screen flex flex-col bg-background">
        <Header />

        <main className="flex-grow pt-32 pb-24">
          <section className="px-6 md:px-12 max-w-screen-2xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-6xl md:text-8xl font-black uppercase tracking-tighter mb-8 text-foreground">
                Core <span className="text-primary">Services.</span>
              </h1>
              
              <p className="text-2xl text-muted-foreground font-light mb-24 max-w-2xl">
                Bespoke guidance built for ambitious individuals ready to architect their success.
              </p>

              <div className="flex flex-col">
                {services.map((service, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                  >
                    <ServiceCard {...service} />
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </section>
        </main>

        <Footer />
      </div>
    </>
  );
}

export default ServicesPage;