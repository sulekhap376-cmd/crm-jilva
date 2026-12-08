import { useRef, useState } from 'react';
import { useToast } from '../Toast/ToastProvider';
import { useAuth } from '../../context/AuthContext';
import { authForms } from '../../data/authData';
import './AuthForm.css';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_PASSWORD = 6;

const FIELD_INFO = {
  username: { type: 'text', label: 'Username', autoComplete: 'username' },
  email: { type: 'email', label: 'Email', autoComplete: 'email' },
  password: { type: 'password', label: 'Password' },
};

function validate(mode, fields, values) {
  const errors = {};
  if (fields.includes('username')) {
    if (!values.username.trim()) errors.username = 'Please choose a username.';
    else if (values.username.trim().length < 3) errors.username = 'Username must be at least 3 characters.';
  }
  const email = values.email.trim();
  if (!email) errors.email = 'Please enter your email address.';
  else if (!EMAIL_RE.test(email)) errors.email = 'Please enter a valid email address.';
  if (!values.password) errors.password = 'Please enter your password.';
  else if (mode === 'signup' && values.password.length < MIN_PASSWORD) {
    errors.password = `Password must be at least ${MIN_PASSWORD} characters.`;
  }
  return errors;
}

// White card with the Sign In (mode="signin") or Sign Up (mode="signup") form.
function AuthForm({ mode = 'signin' }) {
  const config = authForms[mode];
  const empty = { username: '', email: '', password: '', remember: false };
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const formRef = useRef(null);
  const toast = useToast();
  const { signIn } = useAuth();
  const titleId = `auth-${mode}-title`;

  const handleChange = (e) => {
    const { name, type, value, checked } = e.target;
    const next = { ...values, [name]: type === 'checkbox' ? checked : value };
    setValues(next);
    // after the first submit attempt, messages update live as the visitor fixes them
    if (submitted) setErrors(validate(mode, config.fields, next));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const found = validate(mode, config.fields, values);
    setErrors(found);
    setSubmitted(true);

    const firstInvalid = config.fields.find((name) => found[name]);
    if (firstInvalid) {
      formRef.current.elements.namedItem(firstInvalid)?.focus();
      return;
    }

    // TODO: call your sign-in / sign-up API here (use toast.error(...) if it fails)
    if (mode === 'signin') signIn(values.email);
    toast.success(config.success.message(values), { title: config.success.title });
    setValues(empty);
    setErrors({});
    setSubmitted(false);
  };

  return (
    <section className="auth">
      <div className="container">
        <form
          ref={formRef}
          className="auth__card"
          onSubmit={handleSubmit}
          noValidate
          aria-labelledby={titleId}
        >
          <h2 id={titleId} className={`auth__title${config.text ? '' : ' auth__title--solo'}`}>
            {config.title}
          </h2>
          {config.text && <p className="auth__text">{config.text}</p>}

          <div className="auth__fields">
            {config.fields.map((name) => {
              const info = FIELD_INFO[name];
              const id = `auth-${mode}-${name}`;
              return (
                <div key={name}>
                  <label htmlFor={id} className="visually-hidden">
                    {info.label}
                  </label>
                  <input
                    id={id}
                    name={name}
                    type={info.type}
                    placeholder={info.label}
                    autoComplete={
                      name === 'password' ? (mode === 'signup' ? 'new-password' : 'current-password') : info.autoComplete
                    }
                    value={values[name]}
                    onChange={handleChange}
                    className="auth__input"
                    aria-invalid={errors[name] ? true : undefined}
                    aria-describedby={errors[name] ? `${id}-error` : undefined}
                  />
                  {errors[name] && (
                    <p id={`${id}-error`} className="auth__error">
                      {errors[name]}
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          <div className="auth__row">
            <label className="auth__remember">
              <input type="checkbox" name="remember" checked={values.remember} onChange={handleChange} />
              {config.remember}
            </label>
            {config.forgot && (
              <a href={config.forgot.href} className="auth__forgot">
                {config.forgot.label}
              </a>
            )}
          </div>

          <button type="submit" className="auth__submit">
            {config.submit}
          </button>

          <p className="auth__switch">
            {config.switchTo.text} <a href={config.switchTo.href}>{config.switchTo.label}</a>
          </p>
        </form>
      </div>
    </section>
  );
}

export default AuthForm;
