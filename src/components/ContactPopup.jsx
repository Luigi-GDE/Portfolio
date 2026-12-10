import { useEffect } from "react";
import PropTypes from "prop-types";

const CONTACT_EMAIL = "luigigdiemidio@gmail.com";

function ContactPopup({ onClose }) {
  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === "Escape") onClose();
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  return (
    <div className="contact-popup-overlay" onClick={onClose}>
      <div
        className="contact-popup"
        role="dialog"
        aria-modal="true"
        aria-labelledby="contact-popup-title"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          className="contact-popup-close"
          type="button"
          aria-label="Close"
          onClick={onClose}
        >
          ×
        </button>
        <h3 id="contact-popup-title">Get in touch</h3>
        <p>
          <a className="text-link" href={`mailto:${CONTACT_EMAIL}`}>
            {CONTACT_EMAIL}
          </a>
        </p>
      </div>
    </div>
  );
}

ContactPopup.propTypes = {
  onClose: PropTypes.func.isRequired,
};

export default ContactPopup;
