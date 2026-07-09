import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

function ServiceCard({ title, description, benefits, ctaText, ctaLink }) {
  return (
    <div className="group border-t border-border pt-8 pb-12 flex flex-col md:flex-row gap-8 md:gap-16 hover:border-primary transition-colors duration-500">
      <div className="md:w-1/3">
        <h3 className="text-3xl md:text-4xl font-bold tracking-tighter group-hover:text-primary transition-colors duration-500">
          {title}
        </h3>
      </div>
      
      <div className="md:w-2/3 flex flex-col">
        <p className="text-xl text-muted-foreground font-light leading-relaxed mb-12 max-w-2xl">
          {description}
        </p>
        
        {benefits && benefits.length > 0 && (
          <ul className="space-y-4 mb-12 grid sm:grid-cols-2 gap-4">
            {benefits.map((benefit, index) => (
              <li key={index} className="flex items-start">
                <span className="text-primary mr-4 mt-1 text-sm">✦</span>
                <span className="text-foreground/90 font-light">{benefit}</span>
              </li>
            ))}
          </ul>
        )}
        
        <div className="mt-auto">
          <Link 
            to={ctaLink}
            className="inline-flex items-center text-sm uppercase tracking-widest font-bold text-primary hover:text-foreground transition-colors duration-300"
          >
            {ctaText}
            <ArrowUpRight className="ml-2 h-5 w-5" />
          </Link>
        </div>
      </div>
    </div>
  );
}

export default ServiceCard;