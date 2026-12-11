/** stories: dark band with five households as portrait cards on a horizontal track (animation: scene:stories) */
export default function Stories() {
  return (
    <section id="stories" data-8b-section="stories" data-ground="dark">
      <div className="st-stage">
        <div className="l-wrap">
          <header className="l-head">
            <h2 className="m-text-2" data-8b-motion="rise" data-8b-enter="90%">Living with it</h2>
            <p className="m-text">Five households, a year or more after handover.</p>
          </header>
        </div>
        <div className="l-wrap st-viewport">
          <ul className="st-track" data-8b-items=":scope > .st-card">
            <li className="st-card">
              <figure className="m-frame">
                <img src="https://images.unsplash.com/photo-1770319675762-7f7e45fcdfd6?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8d29tYW4lMjBwb3J0cmFpdCUyMGF0JTIwaG9tZSUyMHdpbmRvd3xlbnwxfDF8fHwxNzkxNDY3MDk5fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=450&q=60" alt="Hannah Bell in glasses, relaxing in a lounge chair at home" width="1067" height="1600" loading="lazy" />
                <span className="m-reeds" aria-hidden="true" />
              </figure>
              <div className="st-band">
                <blockquote className="st-quote m-text-5">“We set the evening scene once. Two winters on, nobody touches a switch after six.”</blockquote>
                <p className="st-who m-text-7">
                  <strong>Hannah Bell</strong>
                  <span>Chapel Allerton</span>
                </p>
              </div>
            </li>
            <li className="st-card">
              <figure className="m-frame">
                <img src="https://images.unsplash.com/photo-1671725501835-afb7bd1f21ed?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8bWFuJTIwcG9ydHJhaXQlMjBraXRjaGVufGVufDF8MXx8fDE3OTE0NjcxMDB8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=450&q=60" alt="Marcus Odell cooking at a counter in his kitchen" width="1067" height="1600" loading="lazy" />
                <span className="m-reeds" aria-hidden="true" />
              </figure>
              <div className="st-band">
                <blockquote className="st-quote m-text-5">“The survey found three things our builder had missed. The quote never moved.”</blockquote>
                <p className="st-who m-text-7">
                  <strong>Marcus Odell</strong>
                  <span>Roundhay</span>
                </p>
              </div>
            </li>
            <li className="st-card">
              <figure className="m-frame">
                <img src="https://images.unsplash.com/photo-1625690988276-0a7b0cdf3d5d?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8b2xkZXIlMjBjb3VwbGUlMjBwb3J0cmFpdCUyMGhvbWV8ZW58MXwxfHx8MTc5MTQ2NzEwM3ww&ixlib=rb-4.1.0&auto=format&fit=crop&w=450&q=60" alt="Pat and Ian Firth embracing outside in autumn" width="1067" height="1600" loading="lazy" />
                <span className="m-reeds" aria-hidden="true" />
              </figure>
              <div className="st-band">
                <blockquote className="st-quote m-text-5">“Ian wanted fewer remotes. Now there are none, and the heating bill fell by a third.”</blockquote>
                <p className="st-who m-text-7">
                  <strong>Pat and Ian Firth</strong>
                  <span>Otley</span>
                </p>
              </div>
            </li>
            <li className="st-card">
              <figure className="m-frame">
                <img src="https://images.unsplash.com/photo-1638570536868-ce6b60163800?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8d29tYW4lMjBwb3J0cmFpdCUyMGF0JTIwaG9tZSUyMHdpbmRvd3xlbnwxfDF8fHwxNzkxNDY3MDk5fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=450&q=60" alt="Sofia Varga standing by a sunny window in her flat" width="1067" height="1600" loading="lazy" />
                <span className="m-reeds" aria-hidden="true" />
              </figure>
              <div className="st-band">
                <blockquote className="st-quote m-text-5">“They wired a rented flat without chasing a wall, and moved it all when I left.”</blockquote>
                <p className="st-who m-text-7">
                  <strong>Sofia Varga</strong>
                  <span>Headingley</span>
                </p>
              </div>
            </li>
            <li className="st-card">
              <figure className="m-frame">
                <img src="https://images.unsplash.com/photo-1760776194700-eb1e5db8a702?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8bWFuJTIwcG9ydHJhaXQlMjBraXRjaGVufGVufDF8MXx8fDE3OTE0NjcxMDB8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=500&q=60" alt="Tom Reyes in a patterned jumper wrapping a parcel in his kitchen" width="1280" height="1600" loading="lazy" />
                <span className="m-reeds" aria-hidden="true" />
              </figure>
              <div className="st-band">
                <blockquote className="st-quote m-text-5">“The mill walls are a metre thick. Theirs is the first Wi-Fi that works upstairs.”</blockquote>
                <p className="st-who m-text-7">
                  <strong>Tom Reyes</strong>
                  <span>Ilkley</span>
                </p>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
