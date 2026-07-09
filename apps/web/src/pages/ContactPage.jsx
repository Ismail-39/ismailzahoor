import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import ContactForm from '@/components/ContactForm.jsx';

function ContactPage() {
  return (
    <>
      <Helmet>
        <title>Contact | Ismail Zahoor</title>
        <meta name="description" content="Initiate a conversation with Ismail Zahoor." />
      </Helmet>

      <div className="min-h-screen flex flex-col bg-background">
        <Header />

        <main className="flex-grow pt-32 pb-24">
          <section className="px-6 md:px-12 max-w-screen-2xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-32">
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="flex flex-col"
              >
                <h1 className="text-6xl md:text-8xl font-black uppercase tracking-tighter mb-8 text-foreground">
                  Let's <span className="text-primary">Talk.</span>
                </h1>
                
                <p className="text-2xl text-muted-foreground font-light mb-16 leading-relaxed max-w-lg">
                  Whether you're ready to accelerate your career or explore a partnership, the first step is a simple conversation.
                </p>

                <div className="space-y-8 mt-auto hidden lg:block">
                  <div>
                    <h3 className="text-sm uppercase tracking-widest font-bold text-primary mb-2">Direct Inquiry</h3>
                    <a href="mailto:hello@ismailzahoor.com" className="text-2xl font-light hover:text-primary transition-colors">hello@ismailzahoor.com</a>
                  </div>
                  <div>
                    <h3 className="text-sm uppercase tracking-widest font-bold text-primary mb-2">Response Time</h3>
                    <p className="text-xl text-muted-foreground font-light">Usually within 24–48 hours.</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <div className="bg-card border border-border p-8 md:p-12">
                  <h2 className="text-2xl font-bold tracking-tighter uppercase mb-12">Submit Request</h2>
                  <ContactForm />
                </div>
                
                {/* Mobile contact info */}
                <div className="mt-16 space-y-8 lg:hidden">
                  <div>
                    <h3 className="text-sm uppercase tracking-widest font-bold text-primary mb-2">Direct Inquiry</h3>
                    <a href="mailto:hello@ismailzahoor.com" className="text-xl font-light hover:text-primary transition-colors">hello@ismailzahoor.com</a>
                  </div>
                </div>
              </motion.div>

            </div>
          </section>
        </main>

        <Footer />
      </div>
    </>
  );
}

export default ContactPage;