import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
function AboutPage() {
  return <>
      <Helmet>
        <title>About | Ismail Zahoor</title>
        <meta name="description" content="Discover the professional journey and coaching philosophy of Ismail Zahoor." />
      </Helmet>

      <div className="min-h-screen flex flex-col bg-background">
        <Header />

        <main className="flex-grow pt-32 pb-24">
          <section className="px-6 md:px-12 max-w-screen-2xl mx-auto">
            <motion.div initial={{
            opacity: 0,
            y: 20
          }} animate={{
            opacity: 1,
            y: 0
          }} transition={{
            duration: 0.8
          }} className="max-w-4xl">
              <h1 className="text-6xl md:text-8xl font-black uppercase tracking-tighter mb-16 text-foreground">
                The <span className="text-primary">Journey.</span>
              </h1>

              <div className="space-y-32">
                {/* Background Section */}
                <div>
                  <h2 className="text-sm uppercase tracking-widest font-bold text-primary mb-6">01 — Background</h2>
                  <p className="text-2xl md:text-3xl text-foreground font-light leading-relaxed">
                    With years of deep-rooted experience in career development and education consultancy, my professional life has been dedicated to one singular focus: understanding what drives human potential.
                  </p>
                  <p className="mt-8 text-xl text-muted-foreground font-light leading-relaxed">
                    I've had the privilege of working with ambitious professionals and students across diverse industries. Over time, I recognized a recurring pattern: brilliant individuals often get stuck not because they lack talent, but because they lack clarity and a strategic framework.
                  </p>
                </div>

                {/* Philosophy Section */}
                <div>
                  <h2 className="text-sm uppercase tracking-widest font-bold text-primary mb-6">02 — Philosophy</h2>
                  <p className="text-2xl md:text-3xl text-foreground font-light leading-relaxed">
                    True growth occurs at the intersection of self-awareness and actionable strategy. 
                  </p>
                  <p className="mt-8 text-xl text-muted-foreground font-light leading-relaxed">
                    My approach strips away the generic advice. We dive deep into your unique strengths, challenge limiting beliefs, and construct a highly personalized roadmap. I do not provide shortcuts; I provide sustainable, long-term frameworks designed to build confidence and measurable momentum.
                  </p>
                </div>

                {/* Mission Section */}
                <div>
                  <h2 className="text-sm uppercase tracking-widest font-bold text-primary mb-6">03 — Mission</h2>
                  <p className="text-2xl md:text-3xl text-foreground font-light leading-relaxed border-l-4 border-primary pl-8">
                    To empower driven individuals to design fulfilling careers, bypass the noise, and step confidently into their next level of leadership.
                  </p>
                </div>
              </div>
            </motion.div>
          </section>
        </main>

        <Footer />
      </div>
    </>;
}
export default AboutPage;