import PlanTabs from '@/components/ui/PlanTabs';

/** plans: three plans in tabs, each with features, a price card and a photo */
export default function Plans() {
  return (
    <section id="plans" data-8b-section="plans" data-tabs="">
      <div className="l-wrap">
        <header className="l-head">
          <h2 className="m-text-2" data-8b-motion="rise" data-8b-enter="90%">Ways to start</h2>
          <p className="m-text">Fixed prices after the survey. Every plan grows into the next without rewiring.</p>
        </header>
        <PlanTabs />
      </div>
    </section>
  );
}
