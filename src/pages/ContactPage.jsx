import "./ContactPage.css";

export default function ContactPage() {
  return (
    <div className="contact-page">
      <h1>Contact Us</h1>
      <p className="contact-intro">
        Have a question about a property or need help?  
        Fill in the form below and our team will get back to you.
      </p>

      <div className="contact-container">
        {/* CONTACT FORM */}
        <form className="contact-form">
          <div className="form-group">
            <label>Full Name</label>
            <input type="text" placeholder="Your name" />
          </div>

          <div className="form-group">
            <label>Email Address</label>
            <input type="email" placeholder="your@email.com" />
          </div>

          <div className="form-group">
            <label>Message</label>
            <textarea rows="5" placeholder="Your message"></textarea>
          </div>

          <button type="submit">Send Message</button>
        </form>

        {/* CONTACT INFO */}
        <div className="contact-info">
          <h3>Our Office</h3>
          <p>PrimeNest Estates</p>
          <p>London, United Kingdom</p>

          <h3>Contact Details</h3>
          <p>Email: support@primenest.co.uk</p>
          <p>Phone: +44 112 233 4455</p>
        </div>
      </div>
    </div>
  );
}
