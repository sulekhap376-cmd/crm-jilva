import { useRef, useState } from 'react';
import { useToast } from '../Toast/ToastProvider';
import { LockIcon, MailIcon, UserIcon } from '../Icons';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const FIELD_ORDER = ['agree', 'firstName', 'email', 'password', 'phone']; // focus order for errors

const TEXT_FIELDS = [
  { name: 'firstName', type: 'text', label: 'First Name', autoComplete: 'given-name', Icon: UserIcon },
  { name: 'email', type: 'email', label: 'Your Email', autoComplete: 'email', Icon: MailIcon },
  { name: 'password', type: 'password', label: 'Password', autoComplete: 'new-password', Icon: LockIcon },
];

function validate(values) {
  const errors = {};
  const email = values.email.trim();

  if (!values.agree) errors.agree = 'Please accept the Terms of Service and Privacy Policy.';
  if (!values.firstName.trim()) errors.firstName = 'Please enter your first name.';
  if (!email) errors.email = 'Please enter your email address.';
  else if (!EMAIL_RE.test(email)) errors.email = 'Please enter a valid email address.';
  if (!values.password) errors.password = 'Please choose a password.';
  else if (values.password.length < 6) errors.password = 'Password must be at least 6 characters.';
  // phone is optional; if given it must look like a real number
  if (values.phone && (values.phone.length < 6 || values.phone.length > 15)) {
    errors.phone = 'Please enter a valid phone number (6–15 digits).';
  }

  return errors;
}

// Blue "Get 15-Day Free Trial" form card
function TrialForm({ subtitle, title, submitLabel, terms, privacy, countryCodes }) {
  const empty = { agree: false, firstName: '', email: '', password: '', countryCode: countryCodes[0], phone: '' };
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const formRef = useRef(null);
  const toast = useToast();

  const handleChange = (e) => {
    const { name, type, value, checked } = e.target;
    let nextValue = type === 'checkbox' ? checked : value;
    if (name === 'phone') nextValue = value.replace(/\D/g, '').slice(0, 15); // digits only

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

    // TODO: send `values` to your sign-up API here (use toast.error(...) if it fails)
    toast.success(`Welcome aboard, ${values.firstName.trim()}! Your 15-day free trial is ready.`, {
      title: 'Trial started',
    });
    setValues(empty);
    setErrors({});
    setSubmitted(false);
  };

  const errorProps = (name) => ({
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? `trial-${name}-error` : undefined,
  });

  const renderError = (name) =>
    errors[name] ? (
      <p id={`trial-${name}-error`} className="trial-form__error">
        {errors[name]}
      </p>
    ) : null;

  return (
    <form
      ref={formRef}
      className="trial-form"
      onSubmit={handleSubmit}
      noValidate
      aria-labelledby="trial-form-title"
    >
      <span className="trial-form__subtitle">{subtitle}</span>
      <h2 id="trial-form-title" className="trial-form__title">
        {title}
      </h2>

      <div className="trial-form__agree">
        <input
          type="checkbox"
          id="trial-agree"
          name="agree"
          checked={values.agree}
          onChange={handleChange}
          {...errorProps('agree')}
        />
        <label htmlFor="trial-agree">
          I agree to the <a href={terms.href}>{terms.label}</a> and{' '}
          <a href={privacy.href}>{privacy.label}</a>.
        </label>
      </div>
      {renderError('agree')}

      {TEXT_FIELDS.map(({ name, type, label, autoComplete, Icon }) => (
        <div key={name} className="trial-form__group">
          <div className="trial-form__field">
            <Icon className="trial-form__icon" />
            <label htmlFor={`trial-${name}`} className="visually-hidden">
              {label}
            </label>
            <input
              id={`trial-${name}`}
              name={name}
              type={type}
              placeholder={label}
              autoComplete={autoComplete}
              value={values[name]}
              onChange={handleChange}
              className="trial-form__input"
              {...errorProps(name)}
            />
          </div>
          {renderError(name)}
        </div>
      ))}

      <div className="trial-form__group">
        <div className="trial-form__field trial-form__field--phone">
          <label htmlFor="trial-country" className="visually-hidden">
            Country code
          </label>
          <select
            id="trial-country"
            name="countryCode"
            value={values.countryCode}
            onChange={handleChange}
            className="trial-form__select"
          >
            {countryCodes.map((code) => (
              <option key={code} value={code}>
                {code}
              </option>
            ))}
          </select>

          <label htmlFor="trial-phone" className="visually-hidden">
            Phone number (optional)
          </label>
          <input
            id="trial-phone"
            name="phone"
            type="tel"
            inputMode="numeric"
            autoComplete="tel-national"
            value={values.phone}
            onChange={handleChange}
            className="trial-form__input"
            {...errorProps('phone')}
          />
        </div>
        {renderError('phone')}
      </div>

      <button type="submit" className="trial-form__submit">
        {submitLabel}
      </button>
    </form>
  );
}

export default TrialForm;
