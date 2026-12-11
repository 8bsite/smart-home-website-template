/** houses: four recent installs as wide photo cards that stack on a sticky top (animation: scene:houses) */
export default function Houses() {
  return (
    <section id="houses" data-8b-section="houses">
      <div className="l-wrap">
        <header className="l-head">
          <h2 className="m-text-2" data-8b-motion="rise" data-8b-enter="90%">Recent houses</h2>
          <p className="m-text">Four of the 320. Every one is still on our aftercare list.</p>
        </header>
        <ol className="houses__list" data-8b-items=":scope > .house" data-8b-fixed="4">
          <li className="house">
            <article className="house__card">
              <figure className="m-frame house__photo">
                <img src="https://images.unsplash.com/photo-1563174378-eb133ffacecd?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8YmFybiUyMGNvbnZlcnNpb24lMjBpbnRlcmlvcnxlbnwxfDB8fHwxNzkxNDY3MDQ3fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1220&q=60" alt="A bright converted mill with white walls, a glass balustrade and a teal armchair" width="1600" height="1067" loading="lazy" />
                <span className="m-reeds" aria-hidden="true" />
              </figure>
              <div className="house__bar">
                <span className="house__year m-text-7">2025</span>
                {" "}
                <h3 className="m-text-3 house__name">Mill House, Ilkley</h3>
                {" "}
                <span className="house__line" aria-hidden="true" />
                {" "}
                <ul className="house__tags">
                  <li>Lighting</li>
                  <li>Heating</li>
                  <li>Blinds</li>
                  <li>Sound</li>
                </ul>
              </div>
              {" "}
              <span className="house__shade" aria-hidden="true" />
            </article>
          </li>
          <li className="house">
            <article className="house__card">
              <figure className="m-frame house__photo">
                <img src="https://images.unsplash.com/photo-1748063578185-3d68121b11ff?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8bW9kZXJuJTIwaG91c2UlMjBleHRlcmlvciUyMGR1c2t8ZW58MXwwfHx8MTc5MTQ2NzAzNnww&ixlib=rb-4.1.0&auto=format&fit=crop&w=1220&q=60" alt="A low modern house at dusk with every room lit behind full-height glass" width="1600" height="1244" loading="lazy" />
                <span className="m-reeds" aria-hidden="true" />
              </figure>
              <div className="house__bar">
                <span className="house__year m-text-7">2024</span>
                {" "}
                <h3 className="m-text-3 house__name">Larch Rise, Harrogate</h3>
                {" "}
                <span className="house__line" aria-hidden="true" />
                {" "}
                <ul className="house__tags">
                  <li>Lighting</li>
                  <li>Security</li>
                  <li>Heating</li>
                  <li>Networks</li>
                </ul>
              </div>
              {" "}
              <span className="house__shade" aria-hidden="true" />
            </article>
          </li>
          <li className="house">
            <article className="house__card">
              <figure className="m-frame house__photo">
                <img src="https://images.unsplash.com/photo-1780245992587-384e2b166d18?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8dmljdG9yaWFuJTIwdGVycmFjZSUyMGhvdXNlJTIwaW50ZXJpb3J8ZW58MXwwfHx8MTc5MTQ2NzA1MHww&ixlib=rb-4.1.0&auto=format&fit=crop&w=1220&q=60" alt="A warmly lit Victorian sitting room with a fireplace and old furniture" width="1600" height="1200" loading="lazy" />
                <span className="m-reeds" aria-hidden="true" />
              </figure>
              <div className="house__bar">
                <span className="house__year m-text-7">2025</span>
                {" "}
                <h3 className="m-text-3 house__name">Cardigan Road, Headingley</h3>
                {" "}
                <span className="house__line" aria-hidden="true" />
                {" "}
                <ul className="house__tags">
                  <li>Heating</li>
                  <li>Lighting</li>
                  <li>Sound</li>
                </ul>
              </div>
              {" "}
              <span className="house__shade" aria-hidden="true" />
            </article>
          </li>
          <li className="house">
            <article className="house__card">
              <figure className="m-frame house__photo">
                <img src="https://images.unsplash.com/photo-1704383014594-01bc24b6b840?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8a2l0Y2hlbiUyMHBlbmRhbnQlMjBsaWdodHMlMjBldmVuaW5nfGVufDF8MHx8fDE3OTE0NjcwNTJ8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1220&q=60" alt="A pale green kitchen with three globe pendants over a stone island" width="1600" height="1067" loading="lazy" />
                <span className="m-reeds" aria-hidden="true" />
              </figure>
              <div className="house__bar">
                <span className="house__year m-text-7">2023</span>
                {" "}
                <h3 className="m-text-3 house__name">The Old Dairy, Otley</h3>
                {" "}
                <span className="house__line" aria-hidden="true" />
                {" "}
                <ul className="house__tags">
                  <li>Lighting</li>
                  <li>Blinds</li>
                  <li>Sound</li>
                  <li>Networks</li>
                </ul>
              </div>
              {" "}
              <span className="house__shade" aria-hidden="true" />
            </article>
          </li>
        </ol>
      </div>
    </section>
  );
}
