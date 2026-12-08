import { useRef, useState } from 'react';
import SectionTitle from '../SectionTitle/SectionTitle';
import { useToast } from '../Toast/ToastProvider';
import { contactInfo, legalPages, socialLinks } from '../../data/contactData';
import './ContactForm.css';

const FIELDS = [
  { name: 'name', type: 'text', label: 'Your Name', autoComplete: 'name' },
  { name: 'email', type: 'email', label: 'Your Email', autoComplete: 'email' },
  { name: 'phone', type: 'tel', label: 'Your Phone', autoComplete: 'tel-national', inputMode: 'numeric' },
  { name: 'subject', type: 'text', label: 'Your Subject', autoComplete: 'off' },
];

// Order used to move focus to the first field with an error
const FIELD_ORDER = ['name', 'email', 'phone', 'subject', 'message', 'agree'];

const EMPTY = { name: '', email: '', phone: '', subject: '', message: '', agree: false };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_DIGITS = 10;

// Phone field keeps digits only, max 10. A pasted / autofilled number with a country code
// (+91 98765 43210) keeps its last 10 digits; typing an 11th digit is simply ignored.
const toPhone = (raw, prev) => {
  const digits = raw.replace(/\D/g, '');
  if (digits.length <= PHONE_DIGITS) return digits;
  return digits.length - prev.length > 1 ? digits.slice(-PHONE_DIGITS) : prev;
};

function validate(values) {
  const errors = {};
  const email = values.email.trim();
  const phone = values.phone.trim();

  if (!values.name.trim()) errors.name = 'Please enter your name.';
  if (!email) errors.email = 'Please enter your email address.';
  else if (!EMAIL_RE.test(email)) errors.email = 'Please enter a valid email address.';
  if (!phone) errors.phone = 'Please enter your phone number.';
  else if (phone.length !== PHONE_DIGITS) errors.phone = 'Please enter a valid 10-digit phone number.';
  if (!values.subject.trim()) errors.subject = 'Please enter a subject.';
  if (!values.message.trim()) errors.message = 'Please write your message.';
  if (!values.agree) errors.agree = 'Please accept the terms and privacy policy.';

  return errors;
}

// variant:
//   'card'  – Contact page: white card with the form, then phone / email / social links
//   'plain' – FAQ page: just the form (soft-shadow fields), under a section heading
// heading: optional SectionTitle props ({ subtitle, title, text }) shown above the form
function ContactForm({ variant = 'card', heading }) {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const formRef = useRef(null);
  const toast = useToast();

  const handleChange = (e) => {
    const { name, type, value, checked } = e.target;
    let nextValue = value;
    if (type === 'checkbox') nextValue = checked;
    else if (name === 'phone') nextValue = toPhone(value, values.phone);

    const next = { ...values, [name]: nextValue };
    setValues(next);
    // after the first submit attempt, messages update live as the visitor fixes them
    if (submitted) setErrors(validate(next));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    setSubmitted(true);

    const firstInvalid = FIELD_ORDER.find((name) => found[name]);
    if (firstInvalid) {
      formRef.current.elements.namedItem(firstInvalid)?.focus();
      return;
    }

    // TODO: send `values` to your contact API here (use toast.error(...) if it fails)
    toast.success(`Thanks, ${values.name.trim()}! We'll get back to you soon.`, {
      title: 'Message sent',
    });
    setValues(EMPTY);
    setErrors({});
    setSubmitted(false);
  };

  // Shared props for every text field: value binding + error wiring for screen readers
  const fieldProps = (name) => ({
    id: `contact-${name}`,
    name,
    value: values[name],
    onChange: handleChange,
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? `contact-${name}-error` : undefined,
  });

  const renderError = (name) =>
    errors[name] ? (
      <p id={`contact-${name}-error`} className="contact__error">
        {errors[name]}
      </p>
    ) : null;

  const isCard = variant === 'card';

  return (
    <section
      className={`contact contact--${variant}`}
      aria-label={heading ? undefined : 'Contact us'}
      aria-labelledby={heading ? 'contact-heading' : undefined}
    >
      <div className="container">
        {heading && <SectionTitle id="contact-heading" className="contact__heading" {...heading} />}

        <div className="contact__card">
          <form ref={formRef} className="contact__form" onSubmit={handleSubmit} noValidate>
            <div className="contact__grid">
              {FIELDS.map((field) => (
                <div className="contact__field" key={field.name}>
                  <label htmlFor={`contact-${field.name}`} className="visually-hidden">
                    {field.label}
                  </label>
                  <input
                    type={field.type}
                    className="contact__input"
                    placeholder={field.label}
                    autoComplete={field.autoComplete}
                    inputMode={field.inputMode}
                    {...fieldProps(field.name)}
                  />
                  {renderError(field.name)}
                </div>
              ))}

              <div className="contact__field contact__field--full">
                <label htmlFor="contact-message" className="visually-hidden">
                  Your Message
                </label>
                <textarea
                  rows={5}
                  className="contact__input contact__textarea"
                  placeholder="Your Message"
                  {...fieldProps('message')}
                />
                {renderError('message')}
              </div>
            </div>

            <div className="contact__agree">
              <input
                type="checkbox"
                id="contact-agree"
                name="agree"
                checked={values.agree}
                onChange={handleChange}
                aria-invalid={errors.agree ? true : undefined}
                aria-describedby={errors.agree ? 'contact-agree-error' : undefined}
              />
              <label htmlFor="contact-agree">
                I agree to the <a href={legalPages.terms}>terms</a> and{' '}
                <a href={legalPages.privacy}>privacy policy</a>
              </label>
            </div>
            {renderError('agree')}

            <button type="submit" className="contact__submit">
              Send Message
            </button>
          </form>

          {isCard && (
            <div className="contact__info">
              <h2 className="contact__info-title">{contactInfo.heading}</h2>

              <div className="contact__reach">
                <a href={contactInfo.phone.href} className="contact__phone">
                  {contactInfo.phone.display}
                </a>
                <span className="contact__or">or</span>
                <a href={contactInfo.email.href} className="contact__email">
                  {contactInfo.email.display}
                </a>
              </div>

              <ul className="contact__social" aria-label="Follow Jilva">
                {socialLinks.map(({ label, href, Icon }) => (
                  <li key={label}>
                    <a href={href} target="_blank" rel="noreferrer" aria-label={label}>
                      <Icon />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default ContactForm;
