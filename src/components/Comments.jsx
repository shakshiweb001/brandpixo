import { useId, useState } from 'react';
import { submitEnquiry } from '../utils/submitEnquiry';

const read = (key) => {
  try {
    return JSON.parse(localStorage.getItem(key) || '[]');
  } catch {
    return [];
  }
};
const day = (date) => new Intl.DateTimeFormat('en-IN', { dateStyle: 'medium' }).format(new Date(date));

// Comments go to BrandPixo by email for review. A visitor's own comments are also kept in their browser.
export default function Comments({ slug }) {
  const id = useId();
  const key = `brandpixo-comments-${slug}`;
  const [list, setList] = useState(() => read(key));
  const [form, setForm] = useState({ name: '', comment: '' });
  const [state, setState] = useState('idle');
  const update = (event) => setForm((old) => ({ ...old, [event.target.name]: event.target.value }));

  const send = async (event) => {
    event.preventDefault();
    const name = form.name.trim().slice(0, 60);
    const comment = form.comment.trim().slice(0, 1000);
    if (name.length < 2 || comment.length < 3) {
      setState('short');
      return;
    }
    setState('sending');
    try {
      await submitEnquiry({ name, email: 'hello@brandpixo.com', article: slug, message: comment }, 'New blog comment');
      const next = [{ id: `${Date.now()}`, name, comment, date: new Date().toISOString() }, ...list];
      localStorage.setItem(key, JSON.stringify(next));
      setList(next);
      setForm({ name: '', comment: '' });
      setState('sent');
    } catch {
      setState('failed');
    }
  };

  const notes = {
    short: 'Please add your name and a short comment.',
    sent: 'Thanks. Your comment has been sent for review.',
    failed: 'We could not send your comment just now. Please try again later.',
  };
  return (
    <section className="comments" aria-labelledby={`${id}t`}>
      <h2 id={`${id}t`}>
        Comments <span>{list.length}</span>
      </h2>
      <form className="form is-full" onSubmit={send}>
        <div className="form-row form-wide">
          <label htmlFor={`${id}n`}>Your name</label>
          <input
            id={`${id}n`}
            name="name"
            value={form.name}
            onChange={update}
            autoComplete="name"
            maxLength={60}
            required
          />
        </div>
        <div className="form-row form-wide">
          <label htmlFor={`${id}c`}>Your comment</label>
          <textarea
            id={`${id}c`}
            name="comment"
            value={form.comment}
            onChange={update}
            maxLength={1000}
            rows={4}
            required
          />
        </div>
        <div className="form-foot form-wide">
          <p>Your comment is sent to BrandPixo for review.</p>
          <button type="submit" className="btn btn-dark" disabled={state === 'sending'}>
            {state === 'sending' ? 'Sending…' : 'Post comment'}
          </button>
        </div>
        {notes[state] && (
          <p className="comments-note form-wide" role="status">
            {notes[state]}
          </p>
        )}
      </form>
      {list.length > 0 && (
        <ul>
          {list.map((item) => (
            <li key={item.id}>
              <i aria-hidden="true">{item.name[0].toUpperCase()}</i>
              <div>
                <p>
                  <b>{item.name}</b> <time dateTime={item.date}>{day(item.date)}</time>
                </p>
                <p>{item.comment}</p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
