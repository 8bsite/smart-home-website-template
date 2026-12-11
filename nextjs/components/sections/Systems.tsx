/** systems: five tall columns, one per system, each with a photo, name, one sentence and tags (animation: scene:systems) */
export default function Systems() {
  return (
    <section id="systems" data-8b-section="systems">
      <div className="l-wrap sys-stage">
        <header className="l-head">
          <h2 className="m-text-2" data-8b-motion="rise" data-8b-enter="90%">Five systems, one plate</h2>
          <p className="m-text">Each works on its own and better together. We fit what the house needs now and wire for the rest.</p>
        </header>
        <div className="sys-row" data-8b-items=":scope > .sys-col">
          <article className="sys-col" id="systems-lighting">
            <span className="sys-col__haze" aria-hidden="true" />
            {" "}
            <figure className="m-frame sys-col__photo">
              <img src="https://images.unsplash.com/photo-1774437290569-4c7061cae2c9?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTR8fHNtYXJ0JTIwaG9tZSUyMGxpZ2h0aW5nJTIwbGl2aW5nJTIwcm9vbXxlbnwxfDB8fHwxNzkxNDY3MDEyfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=720&q=60" alt="A calm modern room with tall windows, a small bonsai and a strip of light on the wall" width="1600" height="1067" loading="lazy" />
            </figure>
            <h3 className="m-text-3 sys-col__title">Lighting scenes</h3>
            <p className="m-text sys-col__text">Every circuit dimmable and grouped into scenes you set once: cook, read, film, away.</p>
            <ul className="sys-col__tags">
              <li className="m-badge">Dimmers</li>
              <li className="m-badge">Scenes</li>
              <li className="m-badge">Sensors</li>
            </ul>
          </article>
          <article className="sys-col" id="systems-heating">
            <span className="sys-col__haze" aria-hidden="true" />
            {" "}
            <figure className="m-frame sys-col__photo">
              <img src="https://images.unsplash.com/photo-1786779572437-4f6ea0b75298?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8dGhlcm1vc3RhdCUyMHdhbGx8ZW58MXwxfHx8MTc5MTQ2Njk3OXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=570&q=60" alt="A wall thermostat striped with warm shadows from window blinds" width="1067" height="1600" loading="lazy" />
            </figure>
            <h3 className="m-text-3 sys-col__title">Heating and cooling</h3>
            <p className="m-text sys-col__text">Each room on its own schedule, learning how fast it warms, radiators and underfloor in one app.</p>
            <ul className="sys-col__tags">
              <li className="m-badge">Room zones</li>
              <li className="m-badge">Valves</li>
              <li className="m-badge">Underfloor</li>
            </ul>
          </article>
          <article className="sys-col" id="systems-shading">
            <span className="sys-col__haze" aria-hidden="true" />
            {" "}
            <figure className="m-frame sys-col__photo">
              <img src="https://images.unsplash.com/photo-1733449299839-5cc7bc29643c?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8d2luZG93JTIwYmxpbmRzJTIwc3VubGlnaHR8ZW58MXwxfHx8MTc5MTQ2Njk4MXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=570&q=60" alt="Low sun through a window with half-open blinds" width="974" height="1600" loading="lazy" />
            </figure>
            <h3 className="m-text-3 sys-col__title">Blinds and shading</h3>
            <p className="m-text sys-col__text">Motorised blinds and curtains that follow the sun, close at dusk and open quietly before the alarm.</p>
            <ul className="sys-col__tags">
              <li className="m-badge">Blinds</li>
              <li className="m-badge">Curtains</li>
              <li className="m-badge">Sun tracking</li>
            </ul>
          </article>
          <article className="sys-col" id="systems-security">
            <span className="sys-col__haze" aria-hidden="true" />
            {" "}
            <figure className="m-frame sys-col__photo">
              <img src="https://images.unsplash.com/photo-1697382608786-bcf4c113b86e?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8ZnJvbnQlMjBkb29yJTIwa2V5cGFkfGVufDF8MXx8fDE3OTE0NjY5ODJ8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=570&q=60" alt="A backlit keypad mounted on a wall beside a door" width="1067" height="1600" loading="lazy" />
            </figure>
            <h3 className="m-text-3 sys-col__title">Security and access</h3>
            <p className="m-text sys-col__text">Keypad and phone entry, cameras you can trust, and a house that locks itself when the last person leaves.</p>
            <ul className="sys-col__tags">
              <li className="m-badge">Locks</li>
              <li className="m-badge">Cameras</li>
              <li className="m-badge">Alarm</li>
            </ul>
          </article>
          <article className="sys-col" id="systems-sound">
            <span className="sys-col__haze" aria-hidden="true" />
            {" "}
            <figure className="m-frame sys-col__photo">
              <img src="https://images.unsplash.com/photo-1613136127040-0637229488fe?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8c3BlYWtlciUyMGxpdmluZyUyMHJvb20lMjBzaGVsZnxlbnwxfDF8fHwxNzkxNDY3MDEzfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=570&q=60" alt="A black speaker on a white wooden cabinet" width="1067" height="1600" loading="lazy" />
            </figure>
            <h3 className="m-text-3 sys-col__title">Sound and networks</h3>
            <p className="m-text sys-col__text">Ceiling and shelf speakers in any room, on a wired network with Wi-Fi that reaches the loft.</p>
            <ul className="sys-col__tags">
              <li className="m-badge">Multi-room</li>
              <li className="m-badge">Wi-Fi</li>
              <li className="m-badge">Cabling</li>
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}
