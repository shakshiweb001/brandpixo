import { useId, useState } from 'react';
import { Link } from 'react-router-dom';
import { submitEnquiry } from '../utils/submitEnquiry';
import { contact } from '../data/site';
import { Mark } from './Logo';
import { Check, WhatsApp } from './Icons';

const empty = { name: '', email: '', phone: '', company: '', message: '' };
const needs = ['Website', 'Online store', 'Branding', 'SEO', 'Paid ads', 'Social media'];

// The project form. The short version sits in the enquiry window; `full` is the contact page version
// with visible labels, two extra fields and a choice of services.
export default function EnquiryForm({ full = false, source = 'Website enquiry', onSent }) {
  const id = useId();
  const [fields, setFields] = useState(empty);
  const [picked, setPicked] = useState([]);
  const [state, setState] = useState('idle');
  const update = (event) => setFields((old) => ({ ...old, [event.target.name]: event.target.value }));
  const toggle = (event) => {
    const { value, checked } = event.target;
    setPicked((old) => (checked ? [...old, value] : old.filter((item) => item !== value)));
  };

  const send = async (event) => {
    event.preventDefault();
    if (event.currentTarget.elements.fax_number?.value) return; // hidden field that only bots fill in
    setState('sending');
    try {
      const { phone, company, ...rest } = fields;
      await submitEnquiry(
        {
          ...rest,
          ...(phone && { phone }),
          ...(company && { company }),
          ...(picked.length && { service: picked.join(', ') }),
        },
        source,
      );
      setState('sent');
      setFields(empty);
      setPicked([]);
      onSent?.();
    } catch {
      setState('failed');
    }
  };

  const input = (name, label, props = {}) => (
    <div className="form-row">
      <label htmlFor={id + name}>
        {label}
        {props.required ? '' : <span> (optional)</span>}
      </label>
      <input
        id={id + name}
        name={name}
        value={fields[name]}
        onChange={update}
        placeholder={full ? undefined : label}
        {...props}
      />
    </div>
  );

  // If the form service is unreachable the message is kept and offered as a WhatsApp or email link.
  const note =
    `Hi BrandPixo, I'm ${fields.name || '…'}. ${picked.length ? `I need help with: ${picked.join(', ')}. ` : ''}${fields.message}`.trim();

  if (state === 'sent')
    return (
      <div className="form-done" role="status">
        <Mark />
        <h3>
          Message sent. <em className="serif">Thank you!</em>
        </h3>
        <p>We read every enquiry ourselves and reply within one business day.</p>
        <button type="button" className="text-link" onClick={() => setState('idle')}>
          Send another message
        </button>
      </div>
    );
  return (
    <form className={`form ${full ? 'is-full' : ''}`} onSubmit={send}>
      {input('name', full ? 'Name' : 'Your name', { autoComplete: 'name', required: true, maxLength: 80 })}
      {input('email', 'Email', { type: 'email', autoComplete: 'email', required: true, maxLength: 120 })}
      {full && input('phone', 'Phone or WhatsApp', { type: 'tel', autoComplete: 'tel', maxLength: 30 })}
      {full && input('company', 'Company', { autoComplete: 'organization', maxLength: 100 })}
      {full && (
        <fieldset className="form-needs form-wide">
          <legend>
            What do you need? <span>(pick any)</span>
          </legend>
          <div>
            {needs.map((need) => (
              <label key={need}>
                <input type="checkbox" value={need} checked={picked.includes(need)} onChange={toggle} />
                <i aria-hidden="true">
                  <Check size={12} />
                </i>
                {need}
              </label>
            ))}
          </div>
        </fieldset>
      )}
      <div className="form-row form-wide">
        <label htmlFor={`${id}m`}>{full ? 'What are you planning?' : 'About your project'}</label>
        <textarea
          id={`${id}m`}
          name="message"
          value={fields.message}
          onChange={update}
          placeholder={
            full
              ? 'A few lines are enough: your goal, your timing and anything that is not working today.'
              : 'Tell us about your project'
          }
          required
          rows={4}
          maxLength={3000}
        />
      </div>
      <input className="form-trap" type="text" name="fax_number" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <div className="form-foot form-wide">
        {full && (
          <p>
            We reply within one business day. <Link to="/privacy-policy">Privacy policy</Link>
          </p>
        )}
        <button type="submit" className={`btn btn-solid ${full ? '' : 'btn-mono'}`} disabled={state === 'sending'}>
          {state === 'sending' ? 'Sending…' : 'Send it'} <Mark />
        </button>
      </div>
      {state === 'failed' && (
        <div className="form-error form-wide" role="alert">
          <p>The form could not be sent just now. Your message is ready to go another way:</p>
          <div>
            <a
              className="btn btn-dark btn-small"
              href={`${contact.whatsapp}?text=${encodeURIComponent(note)}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsApp size={16} /> Send on WhatsApp
            </a>
            <a
              className="btn btn-line btn-small"
              href={`mailto:${contact.email}?subject=${encodeURIComponent('Website enquiry')}&body=${encodeURIComponent(`${note}\n\n${fields.email}`)}`}
            >
              Send by email
            </a>
          </div>
        </div>
      )}
    </form>
  );
}
