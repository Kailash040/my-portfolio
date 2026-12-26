import Section from '../components/ui/Section';
import Button from '../components/ui/Button';
import FormField from '../components/FormField';
// import { SITE_URL } from '../data/site';
export default function Contact({ onNotify }) {
  function handleSubmit(e) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target));
    if (Object.values(data).some((v) => !v.trim())) return onNotify('Please fill out all fields before sending.', true);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) return onNotify('Please enter a valid email address.', true);
    // TODO: send `data` to your backend or a form service. Nothing is sent yet.
    onNotify(`Thanks ${data.name}! Your message has been received.`);
    e.target.reset();
  }
  return (
    <Section id="contact" eyebrow="Get In Touch" title="Let's build something extraordinary" width="max-w-6xl">
      <div className="glass-card rounded-3xl p-6 sm:p-10 grid lg:grid-cols-2 gap-10">
        <div className="space-y-4">
          <p className="text-slate-600 dark:text-slate-300">Whether you need a scalable full-stack web or mobile application, an interactive dashboard, or growth-driven digital architecture, I'm open to exciting opportunities and collaborations.</p>
       
        </div>
        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <FormField label="Your Name" name="name" />
          <FormField label="Email Address" name="email" type="email" />
          <FormField label="Subject" name="subject" />
          <FormField label="Message" name="message" as="textarea" rows={4} />
          <Button type="submit" icon="send" className="w-full">Send Message</Button>
        </form>
      </div>
    </Section>
  );
}
