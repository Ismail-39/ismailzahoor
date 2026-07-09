import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { toast } from 'sonner';

function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      toast.error('Please fill in all fields.', {
        style: { background: 'hsl(var(--card))', color: 'hsl(var(--foreground))', border: '1px solid hsl(var(--border))' }
      });
      return;
    }
    
    setIsSubmitting(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      toast.success('Inquiry sent successfully. I will be in touch soon.', {
        style: { background: 'hsl(var(--primary))', color: 'hsl(var(--primary-foreground))', border: 'none' }
      });
      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
      toast.error('Failed to send message.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const inputClasses = "mt-4 bg-transparent border-0 border-b-2 border-border px-0 py-4 text-xl text-foreground placeholder:text-muted-foreground focus-visible:ring-0 focus-visible:border-primary rounded-none transition-colors";

  return (
    <form onSubmit={handleSubmit} className="space-y-12">
      <div className="group">
        <Label htmlFor="name" className="text-sm uppercase tracking-widest font-bold text-muted-foreground group-focus-within:text-primary transition-colors">Your Name</Label>
        <Input
          id="name"
          type="text"
          value={formData.name}
          onChange={(e) => handleChange('name', e.target.value)}
          className={inputClasses}
          placeholder="John Doe"
        />
      </div>

      <div className="group">
        <Label htmlFor="email" className="text-sm uppercase tracking-widest font-bold text-muted-foreground group-focus-within:text-primary transition-colors">Email Address</Label>
        <Input
          id="email"
          type="email"
          value={formData.email}
          onChange={(e) => handleChange('email', e.target.value)}
          className={inputClasses}
          placeholder="john@example.com"
        />
      </div>

      <div className="group">
        <Label htmlFor="message" className="text-sm uppercase tracking-widest font-bold text-muted-foreground group-focus-within:text-primary transition-colors">Message</Label>
        <Textarea
          id="message"
          value={formData.message}
          onChange={(e) => handleChange('message', e.target.value)}
          className={`min-h-[120px] resize-none ${inputClasses}`}
          placeholder="Tell me about your goals..."
        />
      </div>

      <Button
        type="submit"
        size="lg"
        className="w-full sm:w-auto px-12 py-8 bg-foreground text-background hover:bg-primary hover:text-primary-foreground text-sm uppercase tracking-widest font-bold transition-all duration-300"
        disabled={isSubmitting}
      >
        {isSubmitting ? 'Sending...' : 'Send Message'}
      </Button>
    </form>
  );
}

export default ContactForm;