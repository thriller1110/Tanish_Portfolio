import React, { useState } from 'react';
import { Mail, MapPin, Send, AlertCircle, CheckCircle, Phone } from 'lucide-react';
import { Github, Linkedin } from './BrandIcons';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const contactDetails = [
    {
      label: "Email",
      value: "ag.tanish.2003@gmail.com",
      link: "mailto:ag.tanish.2003@gmail.com",
      icon: <Mail size={22} />
    },
    {
      label: "Phone",
      value: "+91-9453206004",
      link: "tel:+919453206004",
      icon: <Phone size={22} />
    },
    {
      label: "LinkedIn",
      value: "linkedin.com/in/tanish-agarwal-36b510235",
      link: "https://linkedin.com/in/tanish-agarwal-36b510235",
      icon: <Linkedin size={22} />
    },
    {
      label: "GitHub",
      value: "github.com/thriller1110",
      link: "https://github.com/thriller1110",
      icon: <Github size={22} />
    },
    {
      label: "Location",
      value: "Pune, Maharashtra, India",
      link: "https://maps.google.com/?q=Pune,India",
      icon: <MapPin size={22} />
    }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear field-specific error as user types
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: null
      }));
    }
  };

  const validateForm = () => {
    const tempErrors = {};
    if (!formData.name.trim()) tempErrors.name = "Name is required";
    
    if (!formData.email.trim()) {
      tempErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      tempErrors.email = "Please enter a valid email address";
    }
    
    if (!formData.message.trim()) tempErrors.message = "Message cannot be empty";

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      // Simulate form submission
      setIsSubmitted(true);
      alert(
        `✉️ Form Submitted Successfully!\n\nThank you, ${formData.name}.\nYour message has been mock-delivered. Tanish will get back to you shortly at: ${formData.email}.\n\nMessage preview:\n"${formData.message}"`
      );
      
      // Reset form fields
      setFormData({
        name: '',
        email: '',
        message: ''
      });
      
      setTimeout(() => {
        setIsSubmitted(false);
      }, 5000);
    }
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        
        {/* Title */}
        <div className="fade-in">
          <h2 className="section-title">Get In Touch</h2>
          <p className="section-subtitle">
            Have a question, an opportunity, or a project in mind? Reach out and let's start a conversation.
          </p>
        </div>

        {/* Contact Grid */}
        <div className="contact-grid">
          
          {/* Info Details Cards */}
          <div className="contact-info fade-in">
            {contactDetails.map((item, idx) => (
              <a
                key={idx}
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-card"
              >
                <div className="contact-icon-box">
                  {item.icon}
                </div>
                <div className="contact-detail">
                  <span className="contact-label">{item.label}</span>
                  <span className="contact-value">{item.value}</span>
                </div>
              </a>
            ))}
          </div>

          {/* Contact Input Form */}
          <div className="contact-form-wrapper fade-in delay-2">
            <form onSubmit={handleSubmit} className="contact-form" noValidate>
              
              {/* Form Success Indicator */}
              {isSubmitted && (
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  backgroundColor: 'rgba(16, 185, 129, 0.1)',
                  color: 'var(--success)',
                  padding: '12px 16px',
                  borderRadius: 'var(--radius-md)',
                  fontSize: '0.9rem',
                  fontWeight: '600',
                  border: '1px solid rgba(16, 185, 129, 0.2)'
                }}>
                  <CheckCircle size={18} />
                  Message sent successfully!
                </div>
              )}

              {/* Name */}
              <div className="form-group">
                <label htmlFor="name" className="form-label">Full Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="John Doe"
                  className="form-input"
                  style={errors.name ? { borderColor: '#EF4444' } : {}}
                />
                {errors.name && (
                  <span style={{ fontSize: '0.75rem', color: '#EF4444', display: 'flex', alignItems: 'center', gap: '4px', marginTop: '4px' }}>
                    <AlertCircle size={12} />
                    {errors.name}
                  </span>
                )}
              </div>

              {/* Email */}
              <div className="form-group">
                <label htmlFor="email" className="form-label">Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="john@example.com"
                  className="form-input"
                  style={errors.email ? { borderColor: '#EF4444' } : {}}
                />
                {errors.email && (
                  <span style={{ fontSize: '0.75rem', color: '#EF4444', display: 'flex', alignItems: 'center', gap: '4px', marginTop: '4px' }}>
                    <AlertCircle size={12} />
                    {errors.email}
                  </span>
                )}
              </div>

              {/* Message */}
              <div className="form-group">
                <label htmlFor="message" className="form-label">Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Hey Tanish, I'd love to chat about a vacancy..."
                  className="form-textarea"
                  style={errors.message ? { borderColor: '#EF4444' } : {}}
                />
                {errors.message && (
                  <span style={{ fontSize: '0.75rem', color: '#EF4444', display: 'flex', alignItems: 'center', gap: '4px', marginTop: '4px' }}>
                    <AlertCircle size={12} />
                    {errors.message}
                  </span>
                )}
              </div>

              {/* Submit Button */}
              <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                <Send size={18} />
                Send Message
              </button>

            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
