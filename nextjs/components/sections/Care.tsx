/** care: aftercare statement with a button and photo beside a six-entry log on a rail (animation: scene:care) */
export default function Care() {
  return (
    <section id="care" data-8b-section="care">
      <div className="l-wrap care-grid">
        <div className="care-intro">
          <h2 className="m-text-5" data-8b-motion="glow" data-8b-split="words">After the van leaves, the house stays on our list.</h2>
          <p className="m-text">Every Kelvin House home is watched, tuned and visited. One number, a named engineer, and a same-week call-out when something needs hands.</p>
          {" "}
          <a className="m-btn" href="#contact">
            <span className="m-btn__label">Ask about aftercare</span>
            <span className="m-btn__lamp" aria-hidden="true">
              <svg viewBox="0 0 16 16">
                <path d="M6 3.5 10.5 8 6 12.5" />
              </svg>
            </span>
          </a>
          {" "}
          <figure className="m-frame care-photo" data-8b-motion="clear" data-8b-enter="82%">
            <img src="https://images.unsplash.com/photo-1721333090476-179985e0650c?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8cGVyc29uJTIwYWRqdXN0aW5nJTIwdGhlcm1vc3RhdHxlbnwxfDF8fHwxNzkxNDY3MTQ1fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=570&q=60" alt="Hands fitting a small white camera to a wall" width="1200" height="1600" loading="lazy" />
            <span className="m-reeds" aria-hidden="true" />
          </figure>
        </div>
        <div className="care-log">
          <span className="care-rail" aria-hidden="true">
            <span className="care-rail__fill" />
            <span className="care-rail__now" />
          </span>
          {" "}
          <ol className="care-entries" data-8b-items=":scope > .care-entry" data-8b-fixed="6">
            <li className="care-entry">
              <p className="care-entry__when m-text-4">Day one</p>
              <div>
                <h3 className="m-text-3">Handover walk-through</h3>
                <p className="m-text">Every plate, every app, every scene, until it feels obvious to everyone in the house.</p>
              </div>
            </li>
            <li className="care-entry">
              <p className="care-entry__when m-text-4">Week two</p>
              <div>
                <h3 className="m-text-3">A call to tune</h3>
                <p className="m-text">Schedules moved to the routine you actually keep, not the one you guessed at.</p>
              </div>
            </li>
            <li className="care-entry">
              <p className="care-entry__when m-text-4">Month three</p>
              <div>
                <h3 className="m-text-3">Ready for winter</h3>
                <p className="m-text">Heating curves and blind times shifted as the days get shorter.</p>
              </div>
            </li>
            <li className="care-entry">
              <p className="care-entry__when m-text-4">Every night</p>
              <div>
                <h3 className="m-text-3">Remote health check</h3>
                <p className="m-text">Each controller, battery and access point checked while you sleep. Most faults are fixed before you notice.</p>
              </div>
            </li>
            <li className="care-entry">
              <p className="care-entry__when m-text-4">Year one</p>
              <div>
                <h3 className="m-text-3">Annual visit</h3>
                <p className="m-text">Firmware, batteries and a fresh look at what you use and what you never touch.</p>
              </div>
            </li>
            <li className="care-entry">
              <p className="care-entry__when m-text-4">Year ten</p>
              <div>
                <h3 className="m-text-3">Still on the list</h3>
                <p className="m-text">Parts and labour covered for ten years, then a plan if you want one.</p>
              </div>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}
