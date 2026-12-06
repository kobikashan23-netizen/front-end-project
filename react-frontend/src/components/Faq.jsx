export default function Faq() {
  return (
    <section className="section" id="faq">
        <div className="container">
            <header className="section-heading">
                <h2>Frequently Asked Questions</h2>
                <p>Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse quam nihil molestiae
                    consequatur vel illum qui dolorem</p>
            </header>
            <div className="faq-list">
                <details open>
                    <summary>Non consectetur a erat nam at lectus urna duis?</summary>
                    <p>Feugiat pretium nibh ipsum consequat. Tempus iaculis urna id volutpat lacus laoreet non curabitur gravida. Venenatis lectus magna fringilla urna porttitor rhoncus dolor purus non.</p>
                </details>
                <details>
                    <summary>Feugiat scelerisque varius morbi enim nunc faucibus?</summary>
                    <p>Dolor sit amet consectetur adipiscing elit pellentesque habitant morbi tristique senectus.</p>
                </details>
                <details>
                    <summary>Dolor sit amet consectetur adipiscing elit pellentesque?</summary>
                    <p>Eleifend mi in nulla posuere sollicitudin aliquam ultrices sagittis orci.</p>
                </details>
                <details>
                    <summary>Ac odio tempor orci dapibus. Aliquam eleifend mi in nulla?</summary>
                    <p>Quis varius quam quisque id diam vel quam elementum pulvinar etiam.</p>
                </details>
                <details>
                    <summary>Tempus quam pellentesque nec nam aliquam sem et tortor?</summary>
                    <p>Molestie a iaculis at erat pellentesque adipiscing commodo elit at.</p>
                </details>
                <details>
                    <summary>Perspiciatis quod quo quos nulla quo illum ullam?</summary>
                    <p>Accumsan lacus vel facilisis volutpat est velit egestas dui id ornare.</p>
                </details>
            </div>
        </div>
    </section>
  )
}
