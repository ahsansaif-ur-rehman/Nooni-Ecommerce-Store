import React, { useState } from 'react'
import '../styling/ContactSection.css'

export default function ContactSection() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = () => {
    alert(`Message sent by ${formData.name}!`)
    setFormData({ name: '', email: '', message: '' })
  }

  return (
    <section className="contact-section">

      {/* Left — Info */}
      <div className="contact-info">
        <p className="contact-tag">Get In Touch</p>
        <h2 className="contact-heading">We'd Love to<br /><em>Hear From You</em></h2>
        <p className="contact-desc">
          Whether you have a question about your order, need styling advice, 
          or just want to say hello — our team is always here for you.
        </p>

        <div className="contact-details">
          <div className="contact-detail-item">
            <span className="detail-icon">✉</span>
            <div>
              <p className="detail-label">Email Us</p>
              <p className="detail-value">hello@nooni.com</p>
            </div>
          </div>
          <div className="contact-detail-item">
            <span className="detail-icon">☎</span>
            <div>
              <p className="detail-label">Call Us</p>
              <p className="detail-value">+00(234)23-45-666</p>
            </div>
          </div>
          <div className="contact-detail-item">
            <span className="detail-icon">◷</span>
            <div>
              <p className="detail-label">Working Hours</p>
              <p className="detail-value">Mon–Fri: 8am – 8pm</p>
            </div>
          </div>
        </div>
      </div>

      {/* Right — Form */}
      <div className="contact-form">
        <div className="form-group">
          <label>Your Name</label>
          <input
            type="text"
            name="name"
            placeholder="Jane Doe"
            value={formData.name}
            onChange={handleChange}
          />
        </div>
        <div className="form-group">
          <label>Email Address</label>
          <input
            type="email"
            name="email"
            placeholder="jane@example.com"
            value={formData.email}
            onChange={handleChange}
          />
        </div>
        <div className="form-group">
          <label>Message</label>
          <textarea
            name="message"
            rows="5"
            placeholder="Write your message here..."
            value={formData.message}
            onChange={handleChange}
          />
        </div>
        <button className="contact-btn" onClick={handleSubmit}>
          Send Message
        </button>
      </div>

    </section>
  )
}
