import { contactMap } from '../../data/contactData';
import './ContactMap.css';

// Full-width Google Map (keyless embed). Change the address in data/contactData.js.
function ContactMap() {
  const { title, query, zoom } = contactMap;
  const src = `https://maps.google.com/maps?q=${encodeURIComponent(query)}&z=${zoom}&output=embed`;

  return (
    <section className="contact-map" aria-label="Our location">
      <iframe
        className="contact-map__frame"
        title={title}
        src={src}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
    </section>
  );
}

export default ContactMap;
