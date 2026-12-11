import SurveyForm from '@/components/ui/SurveyForm';

/** contact: rounded panel with a porch photo and details beside a survey request form (animation: scene:contact) */
export default function Contact() {
  return (
    <section id="contact" data-8b-section="contact">
      <div className="l-wrap">
        <h2 className="ct-title m-text-2">Let’s walk your house</h2>
        <p className="ct-sub m-text">Tell us a little about the house. Ravi or one of the team will call to book a survey, usually within a working day.</p>
        <div className="ct-panel">
          <div className="ct-day" aria-hidden="true">
            <i className="glow g1" />
            <i className="glow g2" />
          </div>
          <div className="ct-night" aria-hidden="true" />
          <div className="ct-info" data-ground="dark">
            <figure className="m-frame" data-8b-motion="clear" data-8b-enter="82%">
              <img src="https://images.unsplash.com/photo-1765612897070-9953f9097314?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8ZnJvbnQlMjBkb29yJTIwcG9yY2glMjBsaWdodCUyMG5pZ2h0fGVufDF8MXx8fDE3OTE0NjcxMDR8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=520&q=60" alt="A front door at night under a warm porch light" width="1067" height="1600" loading="lazy" />
              <span className="m-reeds" aria-hidden="true" />
            </figure>
            <dl className="ct-details">
              <div>
                <dt className="m-text-4">Phone</dt>
                <dd>
                  <a data-8b-placeholder="phone" className="m-link-2" href="tel:+441130000000">0113 000 0000</a>
                </dd>
              </div>
              <div>
                <dt className="m-text-4">Email</dt>
                <dd>
                  <a data-8b-placeholder="email" className="m-link-2" href="mailto:hello@kelvin-house.example">hello@kelvin-house.example</a>
                </dd>
              </div>
              <div>
                <dt className="m-text-4">Workshop</dt>
                <dd>1 Example Street, Leeds LS1 0ZZ</dd>
              </div>
              <div>
                <dt className="m-text-4">Hours</dt>
                <dd>Mon–Fri 8:00–18:00, Sat by appointment</dd>
              </div>
            </dl>
          </div>
          <SurveyForm />
        </div>
      </div>
    </section>
  );
}
