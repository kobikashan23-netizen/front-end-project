export default function About() {
  return (
    <section className="section alt" id="about">
        <div className="container">
            <header className="section-heading">
                <h2>About</h2>
                <p>Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse quam nihil molestiae
                    consequatur vel illum qui dolorem</p>
            </header>
            <div className="about-grid">
                <img className="about-photo"
                    src="assets/2nd image.webp" alt="Eliot Johnson portrait" />
                <div className="about-copy">
                    <p className="eyebrow">About Me</p>
                    <h3>UI/UX Designer &amp; Web Developer</h3>
                    <p>Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia
                        consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.</p>
                    <p className="bold-line">Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet</p>
                    <div className="details">
                        <div className="detail"><span>Name</span><strong>Eliot Johnson</strong></div>
                        <div className="detail"><span>Phone</span><strong>+123 456 7890</strong></div>
                        <div className="detail"><span>Age</span><strong>26 Years</strong></div>
                        <div className="detail"><span>Email</span><strong>email@example.com</strong></div>
                        <div className="detail"><span>Occupation</span><strong>Lorem Engineer</strong></div>
                        <div className="detail"><span>Nationality</span><strong>Ipsum</strong></div>
                    </div>
                    <div className="signature">
                        <img src="assets/signature-1.webp" alt="Eliot Johnson signature" />
                        <div><strong>Eliot Johnson</strong><span>Adipiscing Elit, Lorem Ipsum</span></div>
                    </div>
                </div>
            </div>
            <div className="skills">
                <article className="skill-card">
                    <h4>HTML</h4>
                    <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem.</p><span
                        className="skill-value">90%</span>
                    <div className="track"><span style={{ width: '90%' }}></span></div>
                </article>
                <article className="skill-card">
                    <h4>CSS</h4>
                    <p>Nemo enim ipsam voluptatem quia voluptas sit aspernatur.</p><span
                        className="skill-value">90%</span>
                    <div className="track"><span style={{ width: '90%' }}></span></div>
                </article>
                <article className="skill-card">
                    <h4>JavaScript</h4>
                    <p>Neque porro quisquam est qui dolorem ipsum quia dolor.</p><span
                        className="skill-value">80%</span>
                    <div className="track"><span style={{ width: '80%' }}></span></div>
                </article>
                <article className="skill-card">
                    <h4>Photoshop</h4>
                    <p>Quis autem vel eum iure reprehenderit qui in ea voluptate.</p><span
                        className="skill-value">55%</span>
                    <div className="track"><span style={{ width: '55%' }}></span></div>
                </article>
            </div>
        </div>
    </section>
  )
}
