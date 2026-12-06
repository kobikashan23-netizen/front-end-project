export default function Contact() {
  return (
    <section className="section alt" id="contact">
        <div className="container contact-grid">
            <div className="contact-copy">
                <p className="eyebrow">CONTACT</p>
                <h2>Nemo enim ipsam voluptatem quia voluptas aspernatur</h2>
                <p>Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam.</p>
                <div className="contact-line"><span>✉</span>gobi@example.com</div>
                <div className="contact-line"><span>📞</span>077 000000</div>
                <div className="contact-line"><span>📍</span>A108 Adam Street, New York, NY 53502 2</div>
            </div>
            <form className="contact-form" action="#" method="post">
                <input type="text" name="name" placeholder="Your Name" aria-label="Your Name" />
                <input type="email" name="email" placeholder="Your Email" aria-label="Your Email" />
                <input type="text" name="subject" placeholder="Subject" aria-label="Subject" />
                <textarea name="message" placeholder="Message" aria-label="Message"></textarea>
                <button type="submit">Submit Message</button>
            </form>
        </div>
    </section>
  )
}
