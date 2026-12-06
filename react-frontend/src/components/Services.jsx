export default function Services() {
  return (
    <section className="section" id="services">
        <div className="container">
            <header className="section-heading">
                <h2>Services</h2>
                <p>Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse quam nihil molestiae consequatur vel illum qui dolorem</p>
            </header>
            <div className="services-layout">
                <div className="service-intro">
                    <h3>Consectetur adipiscing elit sed do eiusmod tempor</h3>
                    <p>Nulla metus ullamcorper vel tincidunt sed euismod nibh volutpat velit class aptent taciti sociosqu ad litora.</p>
                    <a className="small-button" href="#contact">See all services</a>
                </div>
                <div className="service-grid">
                    <article className="service-card"><span className="service-icon">⌁</span>
                        <h4>Eget nulla facilisi etiam</h4>
                        <p>Vestibulum morbi blandit cursus risus at ultrices mi tempus imperdiet nulla.</p>
                    </article>
                    <article className="service-card"><span className="service-icon">▱</span>
                        <h4>Duis aute irure dolor</h4>
                        <p>Auctor neque vitae tempus quam pellentesque nec nam aliquam sem et tortor.</p>
                    </article>
                    <article className="service-card"><span className="service-icon">◉</span>
                        <h4>Excepteur sint occaecat</h4>
                        <p>At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium.
                        </p>
                    </article>
                    <article className="service-card"><span className="service-icon">□</span>
                        <h4>Tempor incididunt ut labore</h4>
                        <p>Ullamco laboris nisi ut aliquip ex ea commodo consequat duis aute irure dolor.</p>
                    </article>
                </div>
            </div>
        </div>
    </section>
  )
}
