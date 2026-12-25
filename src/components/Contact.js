import { Socials } from './Hero';
import { useState } from 'react';
import { personalInfo } from '../data/personalInfo';

const endpoint = 'https://formspree.io/f/xeoalejv';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSubmitStatus('success');
        // Reset form
        setFormData({
          name: '',
          email: '',
          message: '',
        });
      } else {
        setSubmitStatus('error');
      }
    } catch {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="split">
      <div>
        <h2>
          Get in touch<span>.</span>
        </h2>
        <p>
          <a href={'mailto:' + personalInfo.email}>{personalInfo.email}</a>
          <br />
          <a href={'tel:+1' + personalInfo.phone.replace(/[^0-9]/g, '')}>
            {personalInfo.phone}
          </a>
        </p>
        <Socials />
      </div>
      <form action={endpoint} method="post" onSubmit={handleSubmit}>
        <label>
          Name
          <input
            name="name"
            autoComplete="name"
            disabled={isSubmitting}
            required
            onChange={handleChange}
            value={formData.name}
          />
        </label>
        <label>
          Email
          <input
            name="email"
            autoComplete="email"
            type="email"
            disabled={isSubmitting}
            required
            onChange={handleChange}
            value={formData.email}
          />
        </label>
        <label>
          Message
          <textarea
            rows="4"
            name="message"
            disabled={isSubmitting}
            required
            onChange={handleChange}
            value={formData.message}
          />
        </label>
        <button className="pill primary" disabled={isSubmitting}>
          {isSubmitting ? 'Sending…' : 'Send message'}
        </button>
        <div role="status">
          {submitStatus === 'success' &&
            'Thanks for reaching out! Your message was sent.'}
          {submitStatus === 'error' &&
            'Your message could not be sent. Please try again or email me directly.'}
        </div>
      </form>
    </section>
  );
};
export default Contact;
