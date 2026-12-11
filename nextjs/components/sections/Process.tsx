/** process: four steps as cards with photos that descend like a staircase (animation: scene:process) */
export default function Process() {
  return (
    <section id="process" data-8b-section="process">
      <div className="l-wrap">
        <header className="l-head">
          <h2 className="m-text-2" data-8b-motion="rise" data-8b-enter="90%">How a job runs</h2>
          <p className="m-text">Four steps from the first visit to the day the house runs itself. One team the whole way.</p>
        </header>
        <ol className="pr-stair" data-8b-items=":scope > .pr-cell" data-8b-fixed="4">
          <li className="pr-cell">
            <div className="pr-step">
              <div className="m-surface pr-step__card">
                <h3 className="m-text-3">Survey</h3>
                <p className="m-text">A free walk round the house with an engineer: rooms, routines, the wiring and where the Wi-Fi gives up.</p>
                <p className="m-text-7 pr-step__meta">Step 1 · 90 minutes on site</p>
              </div>
              <figure className="m-frame pr-step__photo">
                <img src="https://images.unsplash.com/photo-1735795798441-89cb505e1970?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8Zmxvb3IlMjBwbGFuJTIwZHJhd2luZ3xlbnwxfDB8fHwxNzkxNDY3MDk3fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=570&q=60" alt="House plans spread on a wooden table" width="1600" height="1067" loading="lazy" />
              </figure>
            </div>
          </li>
          <li className="pr-cell">
            <div className="pr-step">
              <div className="m-surface pr-step__card">
                <h3 className="m-text-3">Design</h3>
                <p className="m-text">Drawings, a device schedule and a fixed quote within five working days. Change anything before we start.</p>
                <p className="m-text-7 pr-step__meta">Step 2 · five working days</p>
              </div>
              <figure className="m-frame pr-step__photo">
                <img src="https://images.unsplash.com/photo-1721244653580-79577d2822a2?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8Zmxvb3IlMjBwbGFuJTIwZHJhd2luZ3xlbnwxfDB8fHwxNzkxNDY3MDk3fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=570&q=60" alt="A line drawing of a four-storey house front and its floor plans" width="1600" height="1036" loading="lazy" />
              </figure>
            </div>
          </li>
          <li className="pr-cell">
            <div className="pr-step">
              <div className="m-surface pr-step__card">
                <h3 className="m-text-3">Install</h3>
                <p className="m-text">First fix while walls are open, second fix and setting up after. Our own engineers, no subcontractors.</p>
                <p className="m-text-7 pr-step__meta">Step 3 · six to ten days</p>
              </div>
              <figure className="m-frame pr-step__photo">
                <img src="https://images.unsplash.com/photo-1676630656246-3047520adfdf?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8ZWxlY3RyaWNpYW4lMjBpbnN0YWxsaW5nJTIwd2lyaW5nfGVufDF8MHx8fDE3OTE0NjcwNTZ8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=570&q=60" alt="An engineer fixing a fitting into a wall with a screwdriver" width="1600" height="1082" loading="lazy" />
              </figure>
            </div>
          </li>
          <li className="pr-cell">
            <div className="pr-step">
              <div className="m-surface pr-step__card">
                <h3 className="m-text-3">Handover</h3>
                <p className="m-text">We set the scenes with you, room by room, and leave the house learning your week.</p>
                <p className="m-text-7 pr-step__meta">Step 4 · one afternoon together</p>
              </div>
              <figure className="m-frame pr-step__photo">
                <img src="https://images.unsplash.com/photo-1758523417185-5d46089b870a?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8Y291cGxlJTIwdXNpbmclMjB0YWJsZXQlMjBhdCUyMGhvbWV8ZW58MXwwfHx8MTc5MTQ2NzA5OHww&ixlib=rb-4.1.0&auto=format&fit=crop&w=600&q=60" alt="A couple in their kitchen looking at a tablet together" width="1600" height="900" loading="lazy" />
              </figure>
            </div>
          </li>
        </ol>
      </div>
    </section>
  );
}
