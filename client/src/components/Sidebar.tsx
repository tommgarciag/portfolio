import { Section } from "./Section";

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

            <Section id="personal" title="Información personal">
                <ul className="plain-list">
                <li>Argentino</li>
                <li>35 años</li>
                <li>Rada Tilly, Chubut</li>
                </ul>
            </Section>

            <Section id="contact" title="Contacto">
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
            </Section>

            <Section id="languages" title="Idiomas">
                <ul className="plain-list">
                <li>Español <span className="muted">· Nativo</span></li>
                <li>Inglés <span className="muted">· B2</span></li>
                </ul>
            </Section>

            <Section id="hobbies" title="Hobbies">
                <ul className="tags">
                <li className="tag tag--light">Programación</li>
                <li className="tag tag--light">Tecnología</li>
                <li className="tag tag--light">Ajedrez</li>
                <li className="tag tag--light">Gym</li>
                </ul>
            </Section>

        </aside>
    )
    
}