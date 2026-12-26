import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Clock, Send, ChevronDown, CheckCircle2 } from 'lucide-react';
import { SHOWROOMS, FAQS } from '../data/content';
import { useStore } from '../context/StoreContext';

export default function ContactPage() {
  const { addToast, submitContactInquiry } = useStore();
  const [form, setForm] = useState({ name: '', email: '', subject: 'Test Ride Request', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.includes('@') || !form.message.trim()) {
      addToast('Please fill out all required fields.', 'danger');
      return;
    }
    setSubmitting(true);
    const ok = await submitContactInquiry({
      name: form.name.trim(),
      email: form.email.trim(),
      subject: form.subject,
      message: form.message.trim(),
    });
    setSubmitting(false);
    if (ok) {
      setSubmitted(true);
      setForm({ name: '', email: '', subject: 'Test Ride Request', message: '' });
    }
  };

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumbs">
            <Link to="/">Home</Link>
            <span>/</span>
            <span style={{ color: 'var(--text-primary)' }}>Contact</span>
          </div>
          <span className="section-eyebrow">Showrooms &amp; Concierge</span>
          <h1 className="section-title">Talk To A Rider Specialist</h1>
          <p className="section-subtitle">
            Schedule a private test ride, ask about custom suspension setups, or check shipping
            timelines for your ZIP code.
          </p>
        </div>
      </section>

      <section className="section-sm">
        <div className="container">
          <div className="two-col-layout" style={{ gridTemplateColumns: '1.15fr 0.85fr' }}>
            {/* Contact Form */}
            <div className="surface-card" style={{ padding: '32px' }}>
              <h2 className="font-display" style={{ fontSize: '1.8rem', textTransform: 'uppercase', marginBottom: '20px' }}>
                Send Us A Message
              </h2>

              {submitted ? (
                <div style={{ padding: '32px 16px', textAlign: 'center' }}>
                  <CheckCircle2 size={44} color="var(--success)" style={{ margin: '0 auto 14px' }} />
                  <h3 className="font-display" style={{ fontSize: '1.8rem', textTransform: 'uppercase', marginBottom: '8px' }}>
                    Message Received
                  </h3>
                  <p className="text-secondary" style={{ marginBottom: '20px' }}>
                    Thanks for reaching out. One of our Austin rider specialists will reply within
                    one business day.
                  </p>
                  <button className="btn btn-secondary" onClick={() => setSubmitted(false)}>
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '16px' }}>
                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label" htmlFor="ct-name">Full Name *</label>
                      <input
                        id="ct-name"
                        type="text"
                        className="form-input"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Sam Rivera"
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label" htmlFor="ct-email">Email Address *</label>
                      <input
                        id="ct-email"
                        type="email"
                        className="form-input"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="sam@example.com"
                      />
                    </div>
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="ct-subject">Topic</label>
                    <select
                      id="ct-subject"
                      className="form-select"
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    >
                      <option>Test Ride Request</option>
                      <option>Order &amp; Shipping Status</option>
                      <option>Financing &amp; Trade-In</option>
                      <option>Gear Fitment &amp; Sizing</option>
                      <option>General Inquiry</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="ct-msg">Message *</label>
                    <textarea
                      id="ct-msg"
                      className="form-textarea"
                      required
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Tell us which model you're eyeing or how we can help..."
                    />
                  </div>
                  <button type="submit" disabled={submitting} className="btn btn-primary btn-lg">
                    <Send size={16} /> {submitting ? 'Sending...' : 'Send Message'}
                  </button>
                </form>
              )}
            </div>

            {/* Showroom Cards */}
            <div style={{ display: 'grid', gap: '16px' }}>
              {SHOWROOMS.map((hub) => (
                <div key={hub.city} className="surface-card">
                  <h3 className="font-display" style={{ fontSize: '1.45rem', textTransform: 'uppercase', color: 'var(--accent)', marginBottom: '12px' }}>
                    {hub.city}
                  </h3>
                  <div style={{ display: 'grid', gap: '8px', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                    <span style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                      <MapPin size={16} color="var(--text-muted)" style={{ flexShrink: 0, marginTop: '3px' }} />
                      {hub.address}
                    </span>
                    <span style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                      <Phone size={16} color="var(--text-muted)" style={{ flexShrink: 0 }} />
                      {hub.phone}
                    </span>
                    <span style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                      <Clock size={16} color="var(--text-muted)" style={{ flexShrink: 0, marginTop: '3px' }} />
                      {hub.hours}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="section section-alt">
        <div className="container" style={{ maxWidth: '860px' }}>
          <div style={{ textAlign: 'center', marginBottom: '36px' }}>
            <span className="section-eyebrow" style={{ justifyContent: 'center' }}>
              Help Center
            </span>
            <h2 className="section-title">Frequently Asked Questions</h2>
          </div>

          <div style={{ display: 'grid', gap: '12px' }}>
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.q} className="faq-item">
                  <button
                    type="button"
                    className="faq-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      size={18}
                      color="var(--accent)"
                      style={{
                        transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'transform 200ms ease',
                        flexShrink: 0,
                      }}
                    />
                  </button>
                  {isOpen && <div className="faq-answer">{faq.a}</div>}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
