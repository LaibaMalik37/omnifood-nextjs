export default function HomePage() {
  return (
    <>
      {/* HEADER */}
      <header className="header">
        <img src="/img/logo.png" alt="Omnifood logo" className="logo" />

        <nav className="main-nav">
          <ul className="main-nav-list">
            <li><a className="main-nav-link" href="#">How it works</a></li>
            <li><a className="main-nav-link" href="#">Meals</a></li>
            <li><a className="main-nav-link" href="#">Testimonials</a></li>
            <li><a className="main-nav-link" href="#">Pricing</a></li>
            <li>
              <a className="main-nav-link nav-cta" href="#">Try for free</a>
            </li>
          </ul>
        </nav>
      </header>

      {/* HERO SECTION */}
      <section className="section-hero">
        <div className="hero">
          <div className="hero-text-box">
            <h1 className="heading-primary">
              A healthy meal delivered to your door, every single day.
            </h1>

            <p className="hero-description">
              The smart 365-days-per-year food subscription that makes you eat healthy again.
            </p>

            <a href="#" className="btn btn--full margin-right-sm">
              Start eating well
            </a>
            <a href="#" className="btn btn--outline">
              Learn more ↓
            </a>

            <div className="delivered-meals">
              <div className="delivered-imgs">
                <img src="/img/customers/customer-1.jpg" alt="" />
                <img src="/img/customers/customer-2.jpg" alt="" />
                <img src="/img/customers/customer-3.jpg" alt="" />
                <img src="/img/customers/customer-4.jpg" alt="" />
                <img src="/img/customers/customer-5.jpg" alt="" />
                <img src="/img/customers/customer-6.jpg" alt="" />
              </div>
              <p className="delivered-text">
                <span>250,000+</span> meals delivered last year!
              </p>
            </div>
          </div>

          <div className="hero-img-box">
            <img
              src="/img/hero.png"
              className="hero-img"
              alt="Healthy food"
            />
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="section-how">
        <div className="container">
          <span className="subheading">How it works</span>
          <h2 className="heading-secondary">
            Your daily dose of health in 3 simple steps
          </h2>

          <div className="grid grid--2-cols">
            <div>
              <p className="step-number">01</p>
              <h3 className="heading-tertiary">Tell us what you like</h3>
              <p className="step-description">
                Choose your favorite meals from our menu.
              </p>
            </div>

            <div className="step-img-box">
              <img src="/img/app/app-screen-1.png" className="step-img" alt="" />
            </div>

            <div className="step-img-box">
              <img src="/img/app/app-screen-2.png" className="step-img" alt="" />
            </div>

            <div>
              <p className="step-number">02</p>
              <h3 className="heading-tertiary">Approve your plan</h3>
              <p className="step-description">
                Confirm your weekly meal plan.
              </p>
            </div>

            <div>
              <p className="step-number">03</p>
              <h3 className="heading-tertiary">Meals at your doorstep</h3>
              <p className="step-description">
                Fresh meals delivered daily.
              </p>
            </div>

            <div className="step-img-box">
              <img src="/img/app/app-screen-3.png" className="step-img" alt="" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
