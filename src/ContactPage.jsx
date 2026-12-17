import { useState } from "react";

const interestOptions = [
  "Technology strategy",
  "Business transformation",
  "AI & data",
  "Product & delivery",
  "Something else"
];

function ContactPage() {
  const [status, setStatus] = useState("");
  const [draftLink, setDraftLink] = useState("");

  const prepareEmail = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const fields = [
      ["Name", formData.get("fullName")],
      ["Email", formData.get("email")],
      ["Organisation", formData.get("organisation")],
      ["Phone", formData.get("phone")],
      ["Area of interest", formData.get("interest")],
      ["How can we help?", formData.get("message")]
    ];
    const body = fields.map(([label, value]) => `${label}: ${value || "Not provided"}`).join("\n\n");
    const subject = `Website enquiry from ${formData.get("fullName")}`;

    setDraftLink(`mailto:info@nibbletechconsulting.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`);
    setStatus("Your message is ready. Open the email draft to review and send it.");
  };

  return (
    <main className="contact-page">
      <section className="contact-page-layout section-wrap">
        <div className="contact-page-intro">
          <div className="section-kicker">START A CONVERSATION</div>
          <h1>Let’s talk about<br /><span>what comes next.</span></h1>
          <p>Tell us what you’re working through. We’ll listen, share an initial perspective, and explore whether we can help.</p>
          <p className="contact-prefer-email">Prefer email? <a href="mailto:info@nibbletechconsulting.com">info@nibbletechconsulting.com</a></p>
          <div className="contact-inboxes" aria-label="Other contact emails">
            <a href="mailto:careers@nibbletechconsulting.com"><span>Careers</span>careers@nibbletechconsulting.com</a>
            <a href="mailto:support@nibbletechconsulting.com"><span>Support</span>support@nibbletechconsulting.com</a>
          </div>
        </div>

        <div className="contact-form-card">
          <div className="section-kicker">A FEW DETAILS TO GET STARTED</div>
          <h2>What would you like to talk through?</h2>
          <form onSubmit={prepareEmail}>
            <div className="contact-fields-grid">
              <label className="contact-field"><span className="contact-field-label">Full name <span>*</span></span>
                <input type="text" name="fullName" autoComplete="name" required />
              </label>
              <label className="contact-field"><span className="contact-field-label">Email address <span>*</span></span>
                <input type="email" name="email" autoComplete="email" required />
              </label>
              <label className="contact-field"><span className="contact-field-label">Company or organization</span>
                <input type="text" name="organisation" autoComplete="organization" />
              </label>
              <label className="contact-field"><span className="contact-field-label">Phone</span>
                <input type="tel" name="phone" autoComplete="tel" />
              </label>
            </div>
            <label className="contact-field"><span className="contact-field-label">Area of interest</span>
              <select name="interest" defaultValue="">
                <option value="">Choose an area (optional)</option>
                {interestOptions.map((option) => <option value={option} key={option}>{option}</option>)}
              </select>
            </label>
            <label className="contact-field"><span className="contact-field-label">How can we help? <span>*</span></span>
              <textarea name="message" rows="5" required></textarea>
            </label>
            <p className="contact-privacy-note">Please don’t include confidential or sensitive information. Submitting prepares an email draft link for you to review and send.</p>
            <button className="button button-primary contact-submit" type="submit">Send message <span aria-hidden="true">↗</span></button>
            {status && <p className="contact-form-status" role="status">{status}</p>}
            {draftLink && <a className="button button-light contact-draft-link" href={draftLink}>Open email draft <span aria-hidden="true">↗</span></a>}
          </form>
        </div>
      </section>
    </main>
  );
}

export default ContactPage;
