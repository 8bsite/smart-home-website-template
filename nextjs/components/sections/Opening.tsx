import PausedSection from '@/components/ui/PausedSection';

/** opening: dark panel with the h1 as one long statement, three facts, a booking button and two photos (animation: scene:opening) */
export default function Opening() {
  return (
    <PausedSection id="opening" data-8b-section="opening">
      <div className="op-two" data-ground="dark">
        <div className="op-dusk" aria-hidden="true">
          <div className="op-night">
            <i className="blob n1" />
            <i className="blob n2" />
            <i className="blob n3" />
          </div>
          <div className="op-day field-day">
            <i className="blob b1" />
            <i className="blob b2" />
            <i className="blob b3" />
            <i className="blob b4" />
          </div>
        </div>
        <div className="op-two-in">
          <h1 className="op-statement m-text-5"><span className="sr-only">Kelvin House, smart-home installers in Leeds and West Yorkshire. </span>One plate by the front door. Behind it, every lamp, radiator, blind and lock in the house — wired once, set up around how you live, and looked after for as long as you live there.</h1>
          <ul className="op-facts m-text">
            <li>Wired in six to ten working days</li>
            <li>Set up and explained room by room</li>
            <li>Ten years of aftercare, included</li>
          </ul>
          <p className="op-more">
            <a className="m-btn-2" href="#contact">
              <span className="m-btn__label">Book a home survey</span>
              <span className="m-btn__lamp" aria-hidden="true">
                <svg viewBox="0 0 16 16">
                  <path d="M6 3.5 10.5 8 6 12.5" />
                </svg>
              </span>
            </a>
            <a className="m-link-2" href="#process">How a job runs</a>
          </p>
          <div className="op-photos">
            <figure className="m-frame op-photo op-photo--a">
              <img fetchPriority="high" srcSet="https://images.unsplash.com/photo-1772208392422-bb2f2609097a?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fGxpdmluZyUyMHJvb20lMjBhdCUyMG5pZ2h0JTIwbGFtcHxlbnwxfDB8fHwxNzkxNDY3MDE1fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=380&q=60 380w, https://images.unsplash.com/photo-1772208392422-bb2f2609097a?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fGxpdmluZyUyMHJvb20lMjBhdCUyMG5pZ2h0JTIwbGFtcHxlbnwxfDB8fHwxNzkxNDY3MDE1fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=480&q=60 480w" sizes="(max-width: 767px) 126px, 38vw" src="https://images.unsplash.com/photo-1772208392422-bb2f2609097a?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fGxpdmluZyUyMHJvb20lMjBhdCUyMG5pZ2h0JTIwbGFtcHxlbnwxfDB8fHwxNzkxNDY3MDE1fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=480&q=60" alt="A sofa in a dark living room lit by one warm lamp" width="1600" height="1067" />
              <span className="m-reeds" aria-hidden="true" />
            </figure>
            <figure className="m-frame op-photo op-photo--b">
              <img src="https://images.unsplash.com/photo-1788160223395-29b6950664ea?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8bGlnaHQlMjBzd2l0Y2glMjB3YWxsJTIwd2FybSUyMGxpZ2h0fGVufDF8MXx8fDE3OTE0NjcxNDR8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=280&q=60" alt="A dark brown wall plate with two brass toggles on a white wall" width="1200" height="1600" />
              <span className="m-reeds" aria-hidden="true" />
            </figure>
          </div>
        </div>
      </div>
    </PausedSection>
  );
}
