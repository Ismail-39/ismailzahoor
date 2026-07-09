import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import SocialLink from '@/components/SocialLink.jsx';

function ContentPage() {
  const platforms = [
    { 
      name: 'YouTube', 
      url: 'https://www.youtube.com/@IamIsmailZahoor',
      description: 'Long-form strategies, deep dives, and comprehensive masterclasses.'
    },
    { 
      name: 'LinkedIn', 
      url: 'https://www.linkedin.com/in/ismailzahoor/',
      description: 'Professional networking, industry insights, and leadership thought pieces.'
    },
    { 
      name: 'Instagram', 
      url: 'https://www.instagram.com/ismailzahoor/',
      description: 'Daily motivation, micro-lessons, and behind-the-scenes updates.'
    },
    { 
      name: 'TikTok', 
      url: 'https://www.tiktok.com/@ismailzahoor52',
      description: 'Bite-sized, high-energy advice designed for immediate action.'
    }
  ];

  return (
    <>
      <Helmet>
        <title>Content | Ismail Zahoor</title>
        <meta name="description" content="Explore Ismail Zahoor's insights across digital platforms." />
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
                Digital <span className="text-primary">Presence.</span>
              </h1>
              
              <p className="text-2xl text-muted-foreground font-light mb-24 max-w-2xl">
                Continuous learning delivered straight to your feed. Select your preferred channel and join the ecosystem.
              </p>

              <div className="flex flex-col border-t border-border">
                {platforms.map((platform, index) => (
                  <motion.div
                    key={platform.name}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <SocialLink 
                      href={platform.url} 
                      label={platform.name} 
                      description={platform.description}
                    />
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

export default ContentPage;