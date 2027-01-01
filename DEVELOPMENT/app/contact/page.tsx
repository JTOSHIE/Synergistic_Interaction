import { Mail, Phone } from 'lucide-react';
import ContactForm from '@/components/ContactForm';
import styles from '@/components/Contact.module.css';
import { pageMeta } from '@/lib/site';

export const metadata = pageMeta(
  '/contact',
  'Contact',
  'Talk to Josh Thompson about AI training, workflows, business advisory or category management for your team. Send an enquiry, call or email directly.',
);

export default function ContactPage() {
  return (
    <div className={styles.page}>
      <div className={styles.layout}>
        <div className={styles.intro}>
          <p className={styles.eyebrow}>Contact</p>
          <h1 className={styles.title}>
            Let’s talk about <em>your business.</em>
          </h1>
          <p className={styles.lead}>
            What takes more time than it should? Tell Josh a little about the
            work your team does and what you’d like to change.
          </p>
          <address className={styles.direct}>
            <p>Josh Thompson</p>
            <a href="mailto:jt@synergisticinteraction.com.au">
              <Mail aria-hidden="true" size={19} />
              <span>jt@synergisticinteraction.com.au</span>
            </a>
            <a href="tel:+61417673828">
              <Phone aria-hidden="true" size={18} />
              <span>0417 673 828</span>
            </a>
          </address>
        </div>

        <section className={styles.panel} aria-label="Enquiry form">
          <ContactForm />
        </section>

        <section className={styles.next}>
          <h2>What happens next?</h2>
          <p>
            We’ll reply within one business day. A short call helps us understand
            your priorities. If you’d like to go ahead, we’ll agree on the work,
            timing and cost before we start.
          </p>
        </section>
      </div>
    </div>
  );
}
