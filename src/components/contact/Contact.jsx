import React, { useEffect, useRef, useState } from "react";
import { MdOutlineEmail } from "react-icons/md";
import { TbBrandWhatsapp } from "react-icons/tb";
import emailjs from "emailjs-com";

const SERVICE_ID = "service_nopmw4v";
const TEMPLATE_ID = "template_bnszlxg";
const PUBLIC_KEY = "pb2GXW_EUL2bD2RZw";
const TIMEOUT_MS = 15000;

const EMAIL = "daniel@danielevi.co.il";
const WHATSAPP = "https://wa.me/972509773977";
const EMPTY = { name: "", email: "", phone: "", message: "" };
const MAX = { name: 80, email: 120, phone: 20, message: 2000 };

// Returns the problem with a value, or "" when it is fine
const validators = {
  name: (v) => {
    if (!v) return "Please enter your name.";
    return v.length < 2 ? "Name needs at least 2 characters." : "";
  },
  email: (v) => {
    if (!v) return "Please enter your email.";
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)
      ? ""
      : "Please enter a valid email, like name@example.com.";
  },
  // optional, but must look like a phone number when filled in
  phone: (v) => {
    if (!v) return "";
    const digits = v.replace(/\D/g, "").length;
    return /^\+?[\d\s()-]+$/.test(v) && digits >= 9 && digits <= 15
      ? ""
      : "Please enter a valid phone number, like 050-1234567.";
  },
  message: (v) => {
    if (!v) return "Please write a message.";
    return v.length < 10 ? "Message needs at least 10 characters." : "";
  },
};

const validate = (field, value) => validators[field](value.trim());

const sendError = (error) => {
  if (!navigator.onLine || error.status === 0)
    return "Couldn't connect. Check your internet connection and try again.";
  if (error.status === 429)
    return "Too many messages at once. Please wait a moment and try again.";
  if (error.message === "timeout")
    return "This is taking too long, so your message may not have been sent.";
  return "Something went wrong and your message was not sent.";
};

const Contact = () => {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | sent
  const [failure, setFailure] = useState("");
  const [sentTo, setSentTo] = useState(EMPTY);
  const sending = useRef(false);
  const mounted = useRef(true);

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);

  const onChange = ({ target: { name, value } }) => {
    setValues((prev) => ({ ...prev, [name]: value }));
    // once a field shows an error, re-check it while the visitor types
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: validate(name, value) }));
  };

  const onBlur = ({ target: { name, value } }) => {
    if (value) setErrors((prev) => ({ ...prev, [name]: validate(name, value) }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (sending.current) return; // blocks double clicks

    const found = {};
    Object.keys(EMPTY).forEach((field) => {
      found[field] = validate(field, values[field]);
    });
    setErrors(found);
    const firstBad = Object.keys(found).find((field) => found[field]);
    if (firstBad) {
      e.target.elements[firstBad].focus();
      return;
    }

    const data = {
      name: values.name.trim(),
      email: values.email.trim(),
      message: values.message.trim(),
    };
    // added to the message so it arrives without changing the email template
    const phone = values.phone.trim();
    const params = phone
      ? { ...data, message: `${data.message}\n\nPhone: ${phone}` }
      : data;
    sending.current = true;
    setStatus("sending");
    setFailure("");

    let timer;
    try {
      await Promise.race([
        emailjs.send(SERVICE_ID, TEMPLATE_ID, params, PUBLIC_KEY),
        new Promise((_, reject) => {
          timer = setTimeout(() => reject(new Error("timeout")), TIMEOUT_MS);
        }),
      ]);
      if (!mounted.current) return;
      setSentTo(data);
      setValues(EMPTY);
      setStatus("sent");
    } catch (error) {
      console.error("Contact form:", error.status, error.text || error.message);
      if (!mounted.current) return;
      setFailure(sendError(error)); // the typed text stays in the form
      setStatus("idle");
    } finally {
      clearTimeout(timer);
      sending.current = false;
    }
  };

  const field = (name, label, props) => {
    const Tag = name === "message" ? "textarea" : "input";
    return (
      <div className="field">
        <label htmlFor={`contact-${name}`}>
          {label}
          {name !== "phone" && (
            <span className="field__required" aria-hidden="true"> *</span>
          )}
        </label>
        <Tag
          id={`contact-${name}`}
          name={name}
          required={name !== "phone"}
          value={values[name]}
          maxLength={MAX[name]}
          onChange={onChange}
          onBlur={onBlur}
          readOnly={status === "sending"}
          aria-invalid={Boolean(errors[name])}
          aria-describedby={errors[name] ? `contact-${name}-error` : undefined}
          {...props}
        />
        {errors[name] && (
          <small className="field__error" id={`contact-${name}-error`}>
            {errors[name]}
          </small>
        )}
      </div>
    );
  };

  return (
    <section id="contact" className="container reveal">
      <p className="section-label">{"// get in touch"}</p>
      <h2 className="section-title">Contact Me</h2>
      <div className="contact__container">
        <div className="contact__options">
          <article className="card">
            <TbBrandWhatsapp className="card__icon" />
            <h3>WhatsApp</h3>
            <p>050-9773977</p>
            <a href={WHATSAPP} target="_blank" rel="noopener noreferrer">
              Send a message
            </a>
          </article>

          <article className="card">
            <MdOutlineEmail className="card__icon" />
            <h3>Email</h3>
            <p>Daniel@danielevi.co.il</p>
            <a href={`mailto:${EMAIL}`}>Send a message</a>
          </article>
        </div>

        {status === "sent" ? (
          <div className="card success" role="status">
            <div className="success__check" aria-hidden="true">✓</div>
            <h3>Message sent. Thank you, {sentTo.name}!</h3>
            <p>
              I'll reply to <strong>{sentTo.email}</strong> as soon as I can.
            </p>
            <p>
              Meanwhile, you're welcome to visit my{" "}
              <a className="link" href="https://www.linkedin.com/in/danielevipy/" target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
              .
            </p>
            <button type="button" className="btn" onClick={() => setStatus("idle")}>
              Send another message
            </button>
          </div>
        ) : (
          <form onSubmit={onSubmit} noValidate>
            {field("name", "Full name", { type: "text", autoComplete: "name" })}
            {field("email", "Email", { type: "email", autoComplete: "email" })}
            {field("phone", "Phone (optional)", { type: "tel", autoComplete: "tel" })}
            {field("message", "Message", { rows: 7 })}
            <small className="field__count">
              {values.message.length} / {MAX.message}
            </small>

            {failure && (
              <div className="form__failure" role="alert">
                {failure} You can also{" "}
                <a className="link" href={`mailto:${EMAIL}`}>email me</a> or{" "}
                <a className="link" href={WHATSAPP} target="_blank" rel="noopener noreferrer">
                  use WhatsApp
                </a>
                .
              </div>
            )}

            <button className="btn btn-primary" type="submit" disabled={status === "sending"}>
              {status === "sending" ? (
                <>
                  <span className="spinner" /> Sending...
                </>
              ) : (
                "Send Message"
              )}
            </button>
          </form>
        )}
      </div>
    </section>
  );
};

export default Contact;
