import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';

function HomePage() {
  return (
    <>
      <Helmet>
        <title>Ismail Zahoor | Career Coach</title>
        <meta name="description" content="Strategic career coaching and education consultancy." />
      </Helmet>

      <div className="min-h-screen flex flex-col bg-background">
        <Header />

        <main className="flex-grow">
          {/* Hero Section */}
          <section className="min-h-[100dvh] flex flex-col justify-center px-6 md:px-12 max-w-screen-2xl mx-auto pt-32 pb-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center h-full">
              
              {/* Left Column: Typography Content */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="lg:col-span-7 xl:col-span-7 flex flex-col justify-center"
              >
                <h1 className="text-6xl sm:text-7xl xl:text-[8rem] 2xl:text-[9rem] font-black uppercase tracking-tighter leading-[0.85] text-foreground mb-8">
                  Ismail <br />
                  <span className="text-primary">Zahoor.</span>
                </h1>
                
                <p className="text-2xl md:text-3xl xl:text-4xl text-muted-foreground font-light leading-tight mb-12 max-w-2xl text-balance">
                  Unlock your true potential through <span className="text-foreground font-medium">strategic career coaching</span> and <span className="text-foreground font-medium">actionable insights</span>.
                </p>
                
                <div className="flex flex-col sm:flex-row items-start gap-6">
                  <Link 
                    to="/services" 
                    className="group flex items-center justify-center px-8 py-4 bg-foreground text-background font-bold uppercase tracking-widest hover:bg-primary transition-colors duration-300 text-sm w-full sm:w-auto"
                  >
                    Explore Services
                    <ArrowRight className="ml-4 h-5 w-5 transform group-hover:translate-x-2 transition-transform" />
                  </Link>
                  <Link 
                    to="/about" 
                    className="flex items-center justify-center px-8 py-4 border border-border text-foreground font-bold uppercase tracking-widest hover:border-primary hover:text-primary transition-colors duration-300 text-sm w-full sm:w-auto"
                  >
                    My Journey
                  </Link>
                </div>
              </motion.div>

              {/* Right Column: Spotlight Headshot */}
              <div className="lg:col-span-5 xl:col-span-5 relative flex justify-center items-center w-full mt-12 lg:mt-0 opacity-0 animate-fade-in-scale" style={{ animationDelay: '0.2s' }}>
                
                {/* Spotlight Gradient Background */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%] spotlight-bg -z-10 pointer-events-none mix-blend-screen"></div>
                
                {/* Image Container */}
                <div className="relative w-full max-w-md mx-auto lg:max-w-none aspect-[4/5] overflow-hidden rounded-sm border border-border/40 bg-card/20 backdrop-blur-sm shadow-2xl">
                  <img 
                    src="https://horizons-cdn.hostinger.com/f4a51c3d-5b72-40fe-a6b5-916bce0660de/56e289d9151feb07b0dc8d2189cd26dc.jpg" 
                    alt="Professional headshot of Ismail Zahoor" 
                    className="w-full h-full object-cover object-top headshot-enhance"
                    loading="eager"
                  />
                  
                  {/* Subtle inner overlay for blending */}
                  <div className="absolute inset-0 border border-primary/10 pointer-events-none"></div>
                </div>
              </div>

            </div>
          </section>

          {/* Intro / Philosophy Section */}
          <section className="py-32 px-6 md:px-12 border-t border-border">
            <div className="max-w-screen-2xl mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-32">
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                >
                  <h2 className="text-4xl md:text-6xl font-bold tracking-tighter uppercase mb-8">
                    Clarity leads to <br/>
                    <span className="text-primary">Breakthroughs.</span>
                  </h2>
                </motion.div>
                
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="flex flex-col justify-center"
                >
                  <p className="text-xl md:text-2xl font-light text-muted-foreground leading-relaxed mb-12">
                    In a world of constant noise, finding your authentic career path requires focus, strategy, and an objective perspective. I provide the tools and guidance to help you navigate transitions, elevate your skills, and build a professional life that resonates with your core values.
                  </p>
                  
                  <div>
                    <Link 
                      to="/contact" 
                      className="inline-block border-b-2 border-primary pb-1 text-lg font-bold uppercase tracking-widest text-foreground hover:text-primary transition-colors"
                    >
                      Start the Conversation
                    </Link>
                  </div>
                </motion.div>
              </div>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </>
  );
}

export default HomePage;