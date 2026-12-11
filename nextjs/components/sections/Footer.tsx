import type { CSSProperties } from 'react';

/** footer: three link cards, copyright with the Design: 8B credit, a photo and the full-width wordmark (animation: scene:footer) */
export default function Footer() {
  return (
    <footer id="footer" data-8b-section="footer">
      <div className="l-wrap">
        <div className="ft-cols">
          <div className="m-surface ft-col">
            <h2 className="m-text-3">Systems</h2>
            <ul>
              <li>
                <a className="m-link" href="#systems-lighting">Lighting scenes</a>
              </li>
              <li>
                <a className="m-link" href="#systems-heating">Heating and cooling</a>
              </li>
              <li>
                <a className="m-link" href="#systems-shading">Blinds and shading</a>
              </li>
              <li>
                <a className="m-link" href="#systems-security">Security and access</a>
              </li>
              <li>
                <a className="m-link" href="#systems-sound">Sound and networks</a>
              </li>
            </ul>
          </div>
          <div className="m-surface ft-col">
            <h2 className="m-text-3">Kelvin House</h2>
            <ul>
              <li>
                <a className="m-link" href="#houses">Recent houses</a>
              </li>
              <li>
                <a className="m-link" href="#scenes">Scenes</a>
              </li>
              <li>
                <a className="m-link" href="#process">How a job runs</a>
              </li>
              <li>
                <a className="m-link" href="#care">Aftercare</a>
              </li>
              <li>
                <a className="m-link" href="#plans">Plans and prices</a>
              </li>
            </ul>
          </div>
          <div className="m-surface ft-col">
            <h2 className="m-text-3">Visit</h2>
            <address className="m-text">1 Example Street<br />Leeds LS1 0ZZ</address>
            <ul>
              <li>
                <a data-8b-placeholder="phone" className="m-link" href="tel:+441130000000">0113 000 0000</a>
              </li>
              <li>
                <a data-8b-placeholder="email" className="m-link" href="mailto:hello@kelvin-house.example">hello@kelvin-house.example</a>
              </li>
              <li>
                <a className="m-link" href="#contact">Book a survey</a>
              </li>
            </ul>
          </div>
        </div>
        <div className="ft-row m-text-7">
          <p>© 2026 Kelvin House Ltd. Smart-home installers, Leeds. · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></p>
          {" "}
          <a className="m-link" href="#opening">Back to top</a>
        </div>
        <div className="ft-mark">
          <figure className="m-frame ft-photo" data-8b-motion="clear" data-8b-enter="82%">
            <img src="https://images.unsplash.com/photo-1768037320606-5ef2c239eb96?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTF8fHdpbmRvdyUyMHNoYWRvdyUyMGludGVyaW9yJTIwd2FsbHxlbnwxfDF8fHwxNzkxNDY3MTA1fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=570&q=60" alt="Afternoon sun through blinds striping a pink wall" width="900" height="1600" loading="lazy" />
            <span className="m-reeds" aria-hidden="true" />
          </figure>
          <p className="ft-word" data-8b-motion="rise" data-8b-enter="90%">
            <span className="m-text-6" style={{ '--len': "12" } as CSSProperties}>Kelvin_House</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
