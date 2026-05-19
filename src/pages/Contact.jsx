import { useState } from "react";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    alert("Message Sent Successfully!");

    setFormData({
      name: "",
      email: "",
      message: "",
    });
  };

  return (
    <div className="page">
      <h1 className="title">Contact Vibe Learning</h1>

      <div className="contact-container">
        <div className="contact-info">
          <h2>Get In Touch</h2>

          <p>
            Have questions about our courses or learning platform?
            Feel free to contact us anytime.
          </p>

          <div className="info-box">
            <h4>Email</h4>
            <span>support@vibelearning.com</span>
          </div>

          <div className="info-box">
            <h4>Phone</h4>
            <span>+91 9876543210</span>
          </div>

          <div className="info-box">
            <h4>Location</h4>
            <span>Chennai, Tamil Nadu</span>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Enter Your Name"
            value={formData.name}
            onChange={(e) =>
              setFormData({
                ...formData,
                name: e.target.value,
              })
            }
            required
          />

          <input
            type="email"
            placeholder="Enter Your Email"
            value={formData.email}
            onChange={(e) =>
              setFormData({
                ...formData,
                email: e.target.value,
              })
            }
            required
          />

          <textarea
            placeholder="Enter Your Message"
            value={formData.message}
            onChange={(e) =>
              setFormData({
                ...formData,
                message: e.target.value,
              })
            }
            required
          />

          <button type="submit">Send Message</button>
        </form>
      </div>
    </div>
  );
}

export default Contact;