"use client";
import { useState } from "react";

const DBC_EMBLEM_PATHS = (
  <>
    <path d="M22.7571 201.227H15.0026C13.5379 201.227 12.347 202.418 12.347 203.883V210.002H22.7571V201.227ZM24.4312 210.002H34.493V203.883C34.493 202.418 33.3021 201.227 31.8384 201.227H24.4312V210.002ZM36.1682 211.677H10.6719V203.883C10.6719 201.495 12.6138 199.553 15.0026 199.553H22.7571V194.72H15.0026C12.6138 194.72 10.6719 192.778 10.6719 190.39V181.81H12.347V190.39C12.347 191.854 13.5379 193.045 15.0026 193.045H31.8384C33.3021 193.045 34.493 191.854 34.493 190.39V181.81H36.1682V190.39C36.1682 192.778 34.2263 194.72 31.8384 194.72H24.4312V199.553H31.8384C34.2263 199.553 36.1682 201.495 36.1682 203.883V211.677Z" fill="white" />
    <path d="M34.493 226.418V220.301C34.493 218.837 33.3021 217.646 31.8384 217.646H15.0026C13.5379 217.646 12.347 218.837 12.347 220.301V226.418H34.493ZM10.6719 228.093V220.301C10.6719 217.913 12.6138 215.971 15.0026 215.971H31.8384C34.2263 215.971 36.1682 217.913 36.1682 220.301V228.093H10.6719Z" fill="white" />
    <path d="M23.5914 189.279C25.9914 189.279 27.9443 187.327 27.9443 184.928C27.9443 182.528 25.9914 180.576 23.5914 180.576C21.1935 180.576 19.2405 182.528 19.2405 184.928C19.2405 187.327 21.1935 189.279 23.5914 189.279ZM23.5914 178.901C26.9155 178.901 29.6194 181.605 29.6194 184.928C29.6194 188.251 26.9155 190.954 23.5914 190.954C20.2694 190.954 17.5664 188.251 17.5664 184.928C17.5664 181.605 20.2694 178.901 23.5914 178.901Z" fill="white" />
  </>
);

const FLOATING_DBC_SHAPES = [
  "dv-dbc-float dv-dbc-float--tl",
  "dv-dbc-float dv-dbc-float--ml",
  "dv-dbc-float dv-dbc-float--bl",
  "dv-dbc-float dv-dbc-float--bc",
  "dv-dbc-float dv-dbc-float--tr",
  "dv-dbc-float dv-dbc-float--ur",
  "dv-dbc-float dv-dbc-float--mr",
  "dv-dbc-float dv-dbc-float--bcr",
  "dv-dbc-float dv-dbc-float--br",
];

export default function ContactSection() {
  const [fullName, setFullName] = useState("");
  const [company, setCompany] = useState("");
  const [businessType, setBusinessType] = useState("Distributor / Super-Stockist");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [requirements, setRequirements] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const buildMessage = () =>
    [
      "Hello Dhanvex Healthcare, B2B Commercial Enquiry:",
      `Name: ${fullName || "N/A"}`,
      `Company / Hospital: ${company || "N/A"}`,
      `Business Type: ${businessType}`,
      `Phone: ${phone || "N/A"}`,
      `Email: ${email || "N/A"}`,
      `Requirements: ${requirements || "Requesting FY 2026-27 portfolio rates"}`,
    ].join("\n");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim()) {
      setError("Please enter your full name and phone number.");
      return;
    }
    setError("");
    setSubmitted(true);
  };

  const whatsappHref = `https://wa.me/919818259467?text=${encodeURIComponent(buildMessage())}`;
  const mailtoHref = `mailto:dhanvexhealthcare@gmail.com?subject=${encodeURIComponent(
    `B2B Enquiry from ${company || fullName || "Partner"}`
  )}&body=${encodeURIComponent(buildMessage())}`;

  return (
    <section id="contact" className="debecker-theme cta-section svelte-1umyybh dv-contact-section">
      {/* Floating blurred DBC emblems matching De Becker Code CTA background */}
      <div className="dv-contact-bg" aria-hidden="true">
        {FLOATING_DBC_SHAPES.map((className) => (
          <svg key={className} className={className} viewBox="9 177 29 53" fill="none">
            {DBC_EMBLEM_PATHS}
          </svg>
        ))}
      </div>

      <div className="dv-contact-container">
        {/* Two-column Contact Grid: Header Left + B2B Enquiry Form Right */}
        <div className="dv-contact-grid">
          {/* Left: Kicker, Headline & Partner Subtext (matching De Becker Code font design) */}
          <div className="dv-contact-left">
            <div className="debecker-theme section-header section-header--dark cta-header svelte-15r926p dv-contact-header">
              <div className="section-header__container--left svelte-15r926p">
                <div className="section-header__kicker svelte-15r926p">
                  <div className="section-header__kicker-icon svelte-15r926p">
                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                      <circle cx="5" cy="5" r="5" fill="currentColor" />
                    </svg>
                  </div>
                  <span className="section-header__kicker-text svelte-15r926p">CONTACT US</span>
                </div>
                <h2 className="section-header__headline svelte-15r926p">
                  Let&apos;s Build a Healthier Tomorrow, Together!
                </h2>
                <div className="section-header__subtext-container svelte-15r926p">
                  <p className="section-header__subtext svelte-15r926p">
                    Partner with <span className="text-highlight-teal">Dhanvex Healthcare</span> for reliable
                    pharmaceutical sourcing &amp; supply across India.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: B2B Enquiry Form */}
          <div className="dv-contact-form-card">
            <h3 className="dv-form-title">Send a B2B Enquiry</h3>
            <p className="dv-form-subtitle">
              Share your product requirements or partnership query for a prompt response.
            </p>

            {error && <div className="dv-form-error">{error}</div>}

            {submitted ? (
              <div className="dv-form-success">
                <h4>Enquiry Ready to Dispatch</h4>
                <p>
                  Thank you, <strong>{fullName}</strong>. Choose how you&apos;d like to send your enquiry to
                  Dhanvex Healthcare:
                </p>
                <div className="dv-form-success-actions">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--primary btn--medium svelte-1aglvtq"
                  >
                    <span className="btn__text svelte-1aglvtq">Send via WhatsApp →</span>
                  </a>
                  <a href={mailtoHref} className="dv-btn-ghost">
                    Send via Email App
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="dv-btn-ghost"
                  >
                    Edit Enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="dv-form" noValidate>
                <div className="dv-form-row">
                  <div className="dv-field">
                    <label htmlFor="dv-name">Full Name *</label>
                    <input
                      id="dv-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Your full name"
                    />
                  </div>
                  <div className="dv-field">
                    <label htmlFor="dv-company">Company / Hospital</label>
                    <input
                      id="dv-company"
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Organization name"
                    />
                  </div>
                </div>

                <div className="dv-form-row">
                  <div className="dv-field">
                    <label htmlFor="dv-phone">Phone / WhatsApp *</label>
                    <input
                      id="dv-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98XXXXXXXX"
                    />
                  </div>
                  <div className="dv-field">
                    <label htmlFor="dv-email">Email Address</label>
                    <input
                      id="dv-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                    />
                  </div>
                </div>

                <div className="dv-field">
                  <label htmlFor="dv-biz">Business Type</label>
                  <select
                    id="dv-biz"
                    value={businessType}
                    onChange={(e) => setBusinessType(e.target.value)}
                  >
                    <option value="Distributor / Super-Stockist">Distributor / Super-Stockist</option>
                    <option value="Stockist">Stockist</option>
                    <option value="Hospital / Institution">Hospital / Institution</option>
                    <option value="Third-Party Manufacturing">Third-Party Manufacturing</option>
                    <option value="Pharma Marketing Company">Pharma Marketing Company</option>
                  </select>
                </div>

                <div className="dv-field">
                  <label htmlFor="dv-req">Products / Requirements</label>
                  <textarea
                    id="dv-req"
                    rows={3}
                    value={requirements}
                    onChange={(e) => setRequirements(e.target.value)}
                    placeholder="Share molecule names, strengths, packing, or quantity requirements..."
                  />
                </div>

                <button type="submit" className="btn btn--primary btn--medium svelte-1aglvtq dv-submit-btn">
                  <span className="btn__text svelte-1aglvtq">Submit B2B Enquiry →</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
