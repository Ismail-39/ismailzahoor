import React from 'react';
import { Link } from 'react-router-dom';

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border mt-auto">
      <div className="max-w-screen-2xl mx-auto px-6 md:px-12 py-16 md:py-24">
        <div className="flex flex-col md:flex-row justify-between items-start gap-12">
          
          <div className="max-w-sm">
            <h2 className="text-3xl font-bold tracking-tighter uppercase mb-6">Ismail Zahoor.</h2>
            <p className="text-muted-foreground text-lg font-light leading-relaxed">
              Empowering individuals to unlock their full potential through strategic career coaching and meaningful content.
            </p>
          </div>

          <div className="flex flex-col md:items-end space-y-4">
            <h3 className="text-sm uppercase tracking-widest font-bold text-muted-foreground mb-2">Connect</h3>
            <a href="https://www.youtube.com/@IamIsmailZahoor" target="_blank" rel="noopener noreferrer" className="text-xl font-medium hover:text-primary transition-colors">YouTube</a>
            <a href="https://www.instagram.com/ismailzahoor/" target="_blank" rel="noopener noreferrer" className="text-xl font-medium hover:text-primary transition-colors">Instagram</a>
            <a href="https://www.linkedin.com/in/ismailzahoor/" target="_blank" rel="noopener noreferrer" className="text-xl font-medium hover:text-primary transition-colors">LinkedIn</a>
          </div>

        </div>

        <div className="mt-24 pt-8 border-t border-border/50 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p>© {currentYear} Ismail Zahoor. All rights reserved.</p>
          <div className="flex space-x-8 uppercase tracking-widest font-medium">
            <Link to="/" className="hover:text-primary transition-colors">Privacy</Link>
            <Link to="/" className="hover:text-primary transition-colors">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;