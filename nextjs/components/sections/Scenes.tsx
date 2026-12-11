/** scenes: dark section with one living-room photo and four timed scenes; an orange marker walks the list while colour layers regrade the room (animation: scene:scenes) */
export default function Scenes() {
  return (
    <section id="scenes" data-8b-section="scenes" data-ground="dark">
      <div className="l-wrap sc-stage">
        <figure className="m-frame sc-photo">
          <img src="https://images.unsplash.com/photo-1721932423849-e9033192b190?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8YnJpZ2h0JTIwbGl2aW5nJTIwcm9vbSUyMGxhcmdlJTIwd2luZG93fGVufDF8MHx8fDE3OTE0NjcwNTN8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=800&q=60" alt="A living room with a sofa, armchairs and two large windows onto a garden" width="1600" height="1067" loading="lazy" />
          {" "}
          <span className="sc-grade sc-grade--1" aria-hidden="true" />
          {" "}
          <span className="sc-grade sc-grade--2" aria-hidden="true" />
          {" "}
          <span className="sc-grade sc-grade--3" aria-hidden="true" />
          {" "}
          <span className="sc-grade sc-grade--4" aria-hidden="true" />
        </figure>
        <div className="sc-copy">
          <h2 className="m-text-2" data-8b-motion="rise" data-8b-enter="90%">One plate, four scenes</h2>
          <p className="m-text">The same room, set by one press. We build each scene with you, then the house runs it on time.</p>
          <ol className="sc-list" data-8b-items=":scope > .sc-item">
            <li className="sc-item">
              <span className="sc-item__time m-text-4">06:45</span>
              <h3 className="sc-item__name m-text-3">Morning</h3>
              <p className="sc-item__text m-text">Blinds lift to half, the bathroom floor is already warm, kitchen lights come up cool and bright.</p>
            </li>
            <li className="sc-item">
              <span className="sc-item__time m-text-4">08:30</span>
              <h3 className="sc-item__name m-text-3">Away</h3>
              <p className="sc-item__text m-text">One press by the door: lights off, heating to eco, south blinds down, alarm set.</p>
            </li>
            <li className="sc-item">
              <span className="sc-item__time m-text-4">18:40</span>
              <h3 className="sc-item__name m-text-3">Evening</h3>
              <p className="sc-item__text m-text">Lamps warm to amber, the hall dims to a glow, blinds close as the street lights come on.</p>
            </li>
            <li className="sc-item">
              <span className="sc-item__time m-text-4">23:15</span>
              <h3 className="sc-item__name m-text-3">Night</h3>
              <p className="sc-item__text m-text">Everything off but a low path to the landing, doors locked, heating down to seventeen.</p>
            </li>
          </ol>
          {" "}
          <span className="sc-marker" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
