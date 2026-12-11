/** faq: six questions in native <details> beside a photo and a call button */
export default function Faq() {
  return (
    <section id="faq" data-8b-section="faq">
      <div className="l-wrap">
        <header className="l-head">
          <h2 className="m-text-2" data-8b-motion="rise" data-8b-enter="90%">Questions</h2>
          <p className="m-text">What people ask on the survey, answered before it.</p>
        </header>
        <div className="fq-grid">
          <div className="fq-list" data-8b-items=":scope > .fq-item">
            <details className="fq-item">
              <summary>
                <span className="fq-q m-text-3">Do you need to chase walls or lift floors?</span>
                <span className="fq-plus" aria-hidden="true" />
              </summary>
              <p className="fq-a m-text">In most homes, no. We use existing back boxes and ceiling voids, and wireless controls where a cable cannot reach. New builds and renovations get a fully wired system while the walls are open.</p>
            </details>
            <details className="fq-item">
              <summary>
                <span className="fq-q m-text-3">What happens if the internet goes down?</span>
                <span className="fq-plus" aria-hidden="true" />
              </summary>
              <p className="fq-a m-text">Everything keeps working. Scenes, schedules and plates run on a controller in the house; the internet only adds the app away from home and our remote checks.</p>
            </details>
            <details className="fq-item">
              <summary>
                <span className="fq-q m-text-3">Can we keep our switches and radiators?</span>
                <span className="fq-plus" aria-hidden="true" />
              </summary>
              <p className="fq-a m-text">Usually. Most radiators take a smart valve in minutes, and we can fit dimmers behind your current plates or match new plates to them.</p>
            </details>
            <details className="fq-item">
              <summary>
                <span className="fq-q m-text-3">How long does an install take?</span>
                <span className="fq-plus" aria-hidden="true" />
              </summary>
              <p className="fq-a m-text">Essentials takes about three days on site. A whole house is six to ten working days, phased so you can live there throughout.</p>
            </details>
            <details className="fq-item">
              <summary>
                <span className="fq-q m-text-3">Are we tied to you afterwards?</span>
                <span className="fq-plus" aria-hidden="true" />
              </summary>
              <p className="fq-a m-text">No. We choose open, well-supported systems and explain why in your design. At handover you get every password, drawing and device list.</p>
            </details>
            <details className="fq-item">
              <summary>
                <span className="fq-q m-text-3">What does aftercare cost after ten years?</span>
                <span className="fq-plus" aria-hidden="true" />
              </summary>
              <p className="fq-a m-text">Year eleven onwards is an optional plan at £14 a month, covering remote checks, the annual visit and call-outs.</p>
            </details>
          </div>
          <aside className="fq-side" aria-label="Still deciding">
            <figure className="m-frame" data-8b-motion="clear" data-8b-enter="82%">
              <img src="https://images.unsplash.com/photo-1662106088913-23fce3d1dcc3?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8cGVyc29uJTIwYWRqdXN0aW5nJTIwdGhlcm1vc3RhdHxlbnwxfDF8fHwxNzkxNDY3MTQ1fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=570&q=60" alt="A slim blue heating controller with a round dial on a pale wall" width="1067" height="1600" loading="lazy" />
              <span className="m-reeds" aria-hidden="true" />
            </figure>
            <h3 className="m-text-3">Still deciding?</h3>
            <p className="m-text">Ravi takes calls on weekdays from eight till six. Ten minutes usually tells you which plan fits.</p>
            {" "}
            <a data-8b-placeholder="phone" className="m-btn" href="tel:+441130000000">
              <span className="m-btn__label">Call Ravi</span>
              <span className="m-btn__lamp" aria-hidden="true">
                <svg viewBox="0 0 16 16">
                  <path d="M6 3.5 10.5 8 6 12.5" />
                </svg>
              </span>
            </a>
          </aside>
        </div>
      </div>
    </section>
  );
}
