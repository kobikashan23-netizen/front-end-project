export default function Hero() {
  return (
    <section className="hero" id="home">
        <div className="container hero-grid">
            <div className="hero-copy">
                <h1>Crafting Digital<br />Experiences with Passion</h1>
                <p>Transforming ideas into elegant solutions through creative design and innovative development</p>
                <div className="button-row">
                    <a className="button primary" href="#portfolio">View My Work</a>
                    <a className="button outline" href="#contact">Let's Connect</a>
                </div>
                <div className="stats">
                    <div className="stat"><strong>5+</strong><span>Years Experience</span></div>
                    <div className="stat"><strong>100+</strong><span>Projects Completed</span></div>
                    <div className="stat"><strong>50+</strong><span>Happy Clients</span></div>
                </div>
            </div>
            <div className="hero-art">
                <img src="assets/1.1.png" alt="Designer working at a desk" />
            </div>
        </div>
    </section>
  )
}
