import './Footer.css'

const repositories = [
  ['Consumer', 'https://github.com/ferpinan/wikimedia-eu-consumer'],
  ['Stream', 'https://github.com/ferpinan/wikimedia-eu-stream'],
  ['Api', 'https://github.com/ferpinan/wikimedia-eu-api'],
  ['Web', 'https://github.com/ferpinan/wikimedia-eu-web'],
]

function IconLink({ href, icon, children }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      <svg className="button-icon" aria-hidden="true">
        <use href={`/icons.svg#${icon}`} />
      </svg>
      {children}
    </a>
  )
}

function Footer() {
  return (
    <>
      <div className="ticks" aria-hidden="true" />
      <footer className="site-footer">
        <section className="footer-section" id="docs">
          <svg className="icon" aria-hidden="true">
            <use href="/icons.svg#documentation-icon" />
          </svg>
          <h2>Dokumentazioa eta kodea</h2>
          <p>Bota galdera, edo bertsoa hobe</p>
          <ul>
            {repositories.map(([label, href]) => (
              <li key={href}>
                <IconLink href={href} icon="github-icon">{label}</IconLink>
              </li>
            ))}
          </ul>
        </section>
        <section className="footer-section" id="social">
          <svg className="icon" aria-hidden="true">
            <use href="/icons.svg#social-icon" />
          </svg>
          <h2>Egilea</h2>
          <p>@ferpinan</p>
          <ul>
            <li>
              <IconLink href="https://github.com/ferpinan" icon="github-icon">GitHub</IconLink>
            </li>
            <li>
              <IconLink href="https://discord.gg/KMSwy7tDXv" icon="discord-icon">Discord</IconLink>
            </li>
          </ul>
        </section>
      </footer>
      <div className="ticks" aria-hidden="true" />
      <div className="footer-spacer" aria-hidden="true" />
    </>
  )
}

export default Footer
