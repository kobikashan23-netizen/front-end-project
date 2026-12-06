export default function Socials({ href }) {
  return (
    <div className="socials" aria-label="Social links">
        <a href={href} aria-label="X">
            <span className="icon" aria-hidden="true">X</span>
        </a>
        <a href={href} aria-label="Facebook">
            <span className="icon icon-facebook" aria-hidden="true">f</span>
        </a>
        <a href={href} aria-label="Instagram">
            <span className="icon icon-instagram" aria-hidden="true"></span>
        </a>
        <a href={href} aria-label="LinkedIn">
            <span className="icon icon-linkedin" aria-hidden="true">in</span>
        </a>
    </div>
  )
}
