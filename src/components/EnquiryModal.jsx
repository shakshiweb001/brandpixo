import { useEffect, useRef } from 'react';
import EnquiryForm from './EnquiryForm';
import { Close } from './Icons';
import { getLenis } from '../lib/motion';

export default function EnquiryModal({ open, onClose }) {
  const ref = useRef(null);
  useEffect(() => {
    const dialog = ref.current;
    if (open && !dialog.open) {
      dialog.showModal();
      getLenis()?.stop();
    } else if (!open && dialog.open) {
      dialog.close();
      getLenis()?.start();
    }
  }, [open]);
  useEffect(() => () => getLenis()?.start(), []);
  return (
    <dialog
      ref={ref}
      className="modal"
      aria-labelledby="modal-title"
      onClose={() => {
        getLenis()?.start();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === ref.current) onClose();
      }}
      data-lenis-prevent
    >
      <div className="modal-card">
        <div className="modal-form">
          <h2 id="modal-title">
            Start a <em className="serif">project.</em>
          </h2>
          <p>Tell us what you need. We reply within one business day.</p>
          {open && <EnquiryForm source="Project enquiry" />}
        </div>
        <div className="modal-art">
          <img src="/photos/colours-tall.webp" alt="" width="1100" height="1300" loading="lazy" />
          <span>Ready for your brief</span>
        </div>
        <button type="button" className="modal-close" onClick={onClose} aria-label="Close the form">
          <Close />
        </button>
      </div>
    </dialog>
  );
}
