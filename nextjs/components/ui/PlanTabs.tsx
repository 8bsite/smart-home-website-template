'use client';

import { Fragment, useRef, useState, type KeyboardEvent } from 'react';

const PLANS = [
  {
    tab: 'plan-tab-1', panel: 'plan-essentials', name: 'Essentials',
    features: [
      ['Lighting scenes in six rooms', 'Dimmers and scenes where you spend the most time.'],
      ['Heating, room by room', 'Smart valves on every radiator, one schedule per room.'],
      ['One plate and one app', 'A plate by the front door and the app on every phone.'],
      ["Two years' parts and labour", 'Remote checks included from day one.']
    ],
    lead: 'For flats and terraces: light and heat first.', price: '£4,800', note: 'Most homes: three days on site.',
    src: 'https://images.unsplash.com/photo-1659647475972-22674b51e9aa?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8dGVycmFjZWQlMjBob3VzZXMlMjBzdHJlZXQlMjB1a3xlbnwxfDB8fHwxNzkxNDY3MTA2fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=500&q=60',
    alt: 'A street of painted terraced houses', pay: 'Pay in three parts: survey, first fix, handover.'
  },
  {
    tab: 'plan-tab-2', panel: 'plan-whole', name: 'Whole house',
    features: [
      ['All five systems', 'Lighting, heating, blinds, security and sound, designed together.'],
      ['Network in every room', 'Wired points and Wi-Fi from the cellar to the loft.'],
      ['Scenes set with you', 'Built at handover, tuned again after two weeks.'],
      ['Ten years of aftercare', 'Remote checks, an annual visit and same-week call-outs.']
    ],
    lead: 'For family homes: every system, designed as one.', price: '£14,500', note: 'Six to ten working days, phased around you.',
    src: 'https://images.unsplash.com/photo-1773665230660-161c58f76c5f?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8dGVycmFjZWQlMjBob3VzZXMlMjBzdHJlZXQlMjB1a3xlbnwxfDB8fHwxNzkxNDY3MTA2fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=500&q=60',
    alt: 'A residential street of brick family houses', pay: 'Pay in three parts: survey, first fix, handover.'
  },
  {
    tab: 'plan-tab-3', panel: 'plan-newbuild', name: 'New build',
    features: [
      ['First fix with your builder', 'Cables in before the plaster, alongside your electrician.'],
      ['Drawings for site', 'A cable schedule and plans the builder can follow.'],
      ['Second fix after decorating', 'Plates, controllers and setting up once the dust settles.'],
      ['Ten years of aftercare', 'The same cover as every whole-house job.']
    ],
    lead: 'For new builds and big renovations: wired while the walls are open.', price: '£9,200', note: 'Two visits, timed to your build.',
    src: 'https://images.unsplash.com/photo-1700581316314-9e6a809bd656?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8dGltYmVyJTIwZnJhbWUlMjBob3VzZSUyMGNvbnN0cnVjdGlvbnxlbnwxfDB8fHwxNzkxNDY3MTQzfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=500&q=60',
    alt: 'A room under construction with timber studs and open walls', pay: 'Pay in three parts: design, first fix, second fix.'
  }
];

/** plans: the tab list and its three panels; arrow keys move between the tabs */
export default function PlanTabs() {
  const [index, setIndex] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const select = (next: number, focus?: boolean) => {
    setIndex(next);
    if (focus) tabs.current[next]?.focus();
  };
  const onKeyDown = (event: KeyboardEvent, i: number) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    event.preventDefault();
    select((i + (event.key === 'ArrowRight' ? 1 : -1) + PLANS.length) % PLANS.length, true);
  };

  return (
    <>
      <div className="pl-switch">
        <div className="pl-tabs" role="tablist" aria-label="Plans">
          {PLANS.map((plan, i) => (
            <Fragment key={plan.tab}>
              {i > 0 ? ' ' : null}
              <button className="pl-tab" type="button" role="tab" id={plan.tab} aria-controls={plan.panel} aria-selected={i === index} tabIndex={i === index ? 0 : -1} ref={el => { tabs.current[i] = el; }} onClick={() => select(i)} onKeyDown={event => onKeyDown(event, i)}>{plan.name}</button>
            </Fragment>
          ))}
        </div>
      </div>
      <div className="pl-panels" data-8b-items=":scope > .pl-panel">
        {PLANS.map((plan, i) => (
          <div className="pl-panel" id={plan.panel} role="tabpanel" aria-labelledby={plan.tab} hidden={i !== index} key={plan.panel}>
            <ul className="m-surface pl-features">
              {plan.features.map(([title, text]) => (
                <li key={title}>
                  <h3 className="m-text-3">{title}</h3>
                  <p className="m-text">{text}</p>
                </li>
              ))}
            </ul>
            <div className="m-surface pl-price">
              <p className="pl-price__lead">{plan.lead}</p>
              <p className="pl-price__value">{plan.price}<small>from, fitted</small></p>
              <p className="m-text-7">{plan.note}</p>
              {" "}
              <a className="m-btn" href="#contact">
                <span className="m-btn__label">Book a survey</span>
                <span className="m-btn__lamp" aria-hidden="true">
                  <svg viewBox="0 0 16 16">
                    <path d="M6 3.5 10.5 8 6 12.5" />
                  </svg>
                </span>
              </a>
              {" "}
              <a className="m-link" href="#faq">Questions first</a>
            </div>
            <div className="m-surface-2 pl-house">
              <h3 className="m-text-3">{plan.name}</h3>
              <figure className="m-frame" data-8b-motion="clear" data-8b-enter="82%">
                <img src={plan.src} alt={plan.alt} width="1600" height="1067" loading="lazy" />
                <span className="m-reeds" aria-hidden="true" />
              </figure>
              <p className="m-text-7">{plan.pay}</p>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
