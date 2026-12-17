import { createFileRoute } from '@tanstack/react-router';
import { CheckCircle2, Mail, Send } from 'lucide-react';
import { type FormEvent, useState } from 'react';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';

export const Route = createFileRoute('/contact')({
  component: ContactPage,
});

function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setIsSubmitted(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <div className='mx-auto max-w-2xl space-y-6'>
      <div className='space-y-1'>
        <h1 className='text-foreground text-2xl font-bold tracking-tight sm:text-3xl'>
          Contact Us
        </h1>
        <p className='text-muted-foreground text-sm'>
          Have feedback or feature requests for SkyPulse? Send us a note.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className='flex items-center gap-2'>
            <Mail className='text-primary h-5 w-5' />
            Send a Message
          </CardTitle>
          <CardDescription>
            We typically respond within one business day.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {isSubmitted ? (
            <div className='flex flex-col items-center gap-3 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-6 text-center'>
              <CheckCircle2 className='h-8 w-8 text-emerald-500' />
              <p className='text-foreground font-medium'>
                Thanks for reaching out! Your message has been recorded.
              </p>
              <Button
                variant='secondary'
                size='sm'
                onClick={() => setIsSubmitted(false)}
              >
                Send another message
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className='space-y-4'>
              <div className='space-y-1.5'>
                <label
                  htmlFor='contact-name'
                  className='text-foreground text-xs font-medium'
                >
                  Name
                </label>
                <Input
                  id='contact-name'
                  type='text'
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder='Your name'
                />
              </div>

              <div className='space-y-1.5'>
                <label
                  htmlFor='contact-email'
                  className='text-foreground text-xs font-medium'
                >
                  Email
                </label>
                <Input
                  id='contact-email'
                  type='email'
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder='you@example.com'
                />
              </div>

              <div className='space-y-1.5'>
                <label
                  htmlFor='contact-message'
                  className='text-foreground text-xs font-medium'
                >
                  Message
                </label>
                <textarea
                  id='contact-message'
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder='Tell us what you think...'
                  className='border-input bg-background/80 text-foreground placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/70 w-full rounded-lg border px-4 py-2.5 text-sm focus-visible:ring-2 focus-visible:outline-none'
                />
              </div>

              <Button type='submit' className='w-full sm:w-auto'>
                <Send className='h-4 w-4' />
                Send Message
              </Button>
            </form>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
