/* ============================================================
   AI Guide for Companies — Getting Started Page
   Static, informational — no Store data, purely orientation content.
   Two sections: AI Strategy, What is the AI Guide for Companies? (incl. features).
   ============================================================ */

function renderGettingStarted(params, container) {
  container.innerHTML = `
    <div class="page-header">
      <div class="page-header__left">
        <h1 class="page-header__title">Getting Started</h1>
        <p class="page-header__subtitle">Your path from A to B</p>
      </div>
    </div>

    <div class="section mb-6">
      <div class="section__header"><div><h2 class="section__title">AI Strategy</h2></div></div>
      <div class="card">
        <div class="ab-path">
          <div class="ab-path__node ab-path__node--a">
            <div class="ab-path__icon">A</div>
            <div class="ab-path__desc">Where you are today with AI</div>
          </div>
          <div class="ab-path__connector">
            <div class="ab-path__line"></div>
            ${Icons.arrowRight}
          </div>
          <div class="ab-path__node ab-path__node--b">
            <div class="ab-path__icon">B</div>
            <div class="ab-path__desc">Where you want to be with AI</div>
          </div>
        </div>

        <p class="text-sm text-secondary mb-3">An <strong class="text-primary">AI strategy</strong> is a plan for getting from A to B.</p>
        <p class="text-sm text-secondary mb-3"><strong class="text-primary">A</strong> is where you are today — for example, not using AI at all yet, or already experimenting with early prototypes.</p>
        <p class="text-sm text-secondary"><strong class="text-primary">B</strong> is where you want to be — for example, bringing a new AI-powered product to market, or implementing three use cases that reduce cost using AI.</p>
      </div>
    </div>

    <div class="section">
      <div class="section__header"><div><h2 class="section__title">What is the AI Guide for Companies?</h2></div></div>
      <div class="card">
        <p class="text-sm text-secondary mb-6">AI Guide for Companies helps you structure your AI initiatives and get from A to B.</p>

        <h3 class="card__title mb-3">Supported functionality</h3>
        <ul class="text-list">
          <li>Enter your <strong class="text-primary">company profile</strong> and <strong class="text-primary">industry</strong>.</li>
          <li>
            <strong class="text-primary">Identify use cases.</strong>
            <ul class="text-list text-list--nested">
              <li>Either for new products containing AI, like intelligent cameras supporting pedestrian detection.</li>
              <li>Internal savings, e.g. using AI code generation (incl. proposals for your industry).</li>
            </ul>
          </li>
          <li>For use cases there is <strong class="text-primary">business case support</strong>, to check if an initiative makes sense.</li>
          <li>An <strong class="text-primary">assessment wizard</strong> helping you with the EU AI Act.</li>
          <li>Track the <strong class="text-primary">governance status</strong>, needed <strong class="text-primary">data sources</strong>, <strong class="text-primary">competencies</strong>, and <strong class="text-primary">KPIs</strong>.</li>
          <li><strong class="text-primary">Tips</strong> from practical experience. <img src="images/tipps.png" class="tips-icon" alt=""/></li>
        </ul>
      </div>
    </div>
  `;
}
