import React from 'react';
import { ArrowUpRight } from 'lucide-react';

function SocialLink({ href, label, description }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group block border-b border-border py-8 hover:border-primary transition-all duration-300"
      aria-label={label}
    >
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-3xl md:text-5xl font-bold tracking-tighter group-hover:text-primary transition-colors duration-300">
            {label}
          </h3>
          {description && (
            <p className="mt-2 text-muted-foreground font-light text-lg">
              {description}
            </p>
          )}
        </div>
        <div className="h-12 w-12 rounded-full border border-border flex items-center justify-center group-hover:bg-primary group-hover:border-primary group-hover:text-primary-foreground transition-all duration-300">
          <ArrowUpRight className="h-6 w-6" />
        </div>
      </div>
    </a>
  );
}

export default SocialLink;