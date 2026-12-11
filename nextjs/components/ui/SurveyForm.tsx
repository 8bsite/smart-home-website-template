'use client';

import { useState, type FormEvent } from 'react';

/** The survey request form. It only checks the fields and shows a line: nothing is sent anywhere yet. */
export default function SurveyForm() {
  const [sent, setSent] = useState(false);
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    setSent(true);
    form.reset();
  };
  return (
    <form data-8b-placeholder="form" className="ct-form m-surface" action="#" method="post" onSubmit={submit}>
      <h3 className="m-text-3">Request a survey</h3>
      <p className="m-text-7">Free, about 90 minutes, anywhere in West Yorkshire.</p>
      {" "}
      <label>
        <span className="m-text-4">Name</span>
        <input className="m-field" id="ct-name" name="name" type="text" autoComplete="name" required />
      </label>
      {" "}
      <label>
        <span className="m-text-4">Email</span>
        <input className="m-field" id="ct-email" name="email" type="email" autoComplete="email" required />
      </label>
      {" "}
      <label>
        <span className="m-text-4">Phone</span>
        <input className="m-field" id="ct-phone" name="phone" type="tel" autoComplete="tel" />
      </label>
      {" "}
      <label>
        <span className="m-text-4">Postcode</span>
        <input className="m-field" id="ct-postcode" name="postcode" type="text" autoComplete="postal-code" />
      </label>
      {" "}
      <label className="ct-wide">
        <span className="m-text-4">What are you planning?</span>
        <select className="m-field" id="ct-plan" name="plan">
          <option>Essentials</option>
          <option>Whole house</option>
          <option>New build or renovation</option>
          <option>Not sure yet</option>
        </select>
      </label>
      {" "}
      <label className="ct-wide">
        <span className="m-text-4">About the house</span>
        <textarea className="m-field" id="ct-message" name="message" rows={4} />
      </label>
      {" "}
      <button className="m-btn" type="submit">
        <span className="m-btn__label">Request a survey</span>
        <span className="m-btn__lamp" aria-hidden="true">
          <svg viewBox="0 0 16 16">
            <path d="M6 3.5 10.5 8 6 12.5" />
          </svg>
        </span>
      </button>
      {" "}
      <p className="ct-status m-text-7" role="status" hidden={!sent}>Thank you. We will call within one working day to find a time.</p>
    </form>
  );
}
