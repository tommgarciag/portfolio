export function Sidebar() {
    return (
        // Columna lateral: identidad y datos breves
        <aside className="sidebar">
          <header className="identity">
            <div className="avatar" aria-hidden="true">TG</div>
            <h1 className="identity__name">
              <span>Tomás</span> <span>García</span>
            </h1>
            <p className="identity__role">Programador</p>
          </header>

          <section className="section" aria-labelledby="personal-title">
            <h2 id="personal-title" className="section__title">Información personal</h2>
            <ul className="plain-list">
              <li>Argentino</li>
              <li>35 años</li>
              <li>Rada Tilly, Chubut</li>
            </ul>
          </section>

          <section className="section" aria-labelledby="contact-title">
            <h2 id="contact-title" className="section__title">Contacto</h2>
            <ul className="plain-list">
              <li>
                <span className="muted">Email:</span>
                <a href="mailto:15tommgarcia@gmail.com">15tommgarcia@gmail.com</a>
              </li>
              <li>
                <span className="muted">GitHub:</span>
                <a href="https://github.com/tommgarciag" target="_blank" rel="noreferrer">tommgarciag</a>
              </li>
            </ul>
          </section>

          <section className="section" aria-labelledby="languages-title">
            <h2 id="languages-title" className="section__title">Idiomas</h2>
            <ul className="plain-list">
              <li>Español <span className="muted">· Nativo</span></li>
              <li>Inglés <span className="muted">· B2</span></li>
            </ul>
          </section>

          <section className="section" aria-labelledby="hobbies-title">
            <h2 id="hobbies-title" className="section__title">Hobbies</h2>
            <ul className="tags">
              <li className="tag tag--light">Programación</li>
              <li className="tag tag--light">Tecnología</li>
              <li className="tag tag--light">Ajedrez</li>
              <li className="tag tag--light">Gym</li>
            </ul>
          </section>
        </aside>
    )
    
}