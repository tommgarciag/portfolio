function App() {
  return (
      <div className="cv">
        {/*Columna lateral: identidad y datos breves*/}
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

        {/*Columna principal: perfil, experiencia, formación y habilidades*/}
        <main className="main">
          <section className="section" aria-labelledby="about-title">
            <h2 id="about-title" className="section__title">Sobre mí</h2>
            <p>
              Proactivo, colaborativo y con gusto por el trabajo en equipo. Busco seguir creciendo en la
              industria IT, adquirir nuevas herramientas y enfrentarme a nuevos desafíos.
            </p>
          </section>

          <section className="section" aria-labelledby="experience-title">
            <h2 id="experience-title" className="section__title">Experiencia laboral</h2>
            <ol className="timeline">
              <li className="timeline__item">
                <div className="timeline__header">
                  <h3>Mantenimiento de aplicaciones HMI/SCADA</h3>
                  <span className="badge">Actual</span>
                </div>
                <p className="muted">SEIP - Innovision S.A. · Comodoro Rivadavia · Enero 2022 – Actualidad</p>
                <p>
                  Mantenimiento de aplicaciones HMI/SCADA y de servidores, modificaciones y desarrollo de
                  pantallas, y trabajos en la base de datos de proceso. Uso Proficy HMI/SCADA - iFIX 5.8 de GE.
                </p>
              </li>
              <li className="timeline__item">
                <h3>Ejecutivo de ventas</h3>
                <p className="muted">AEG Soluciones Tecnológicas · Comodoro Rivadavia</p>
              </li>
              <li className="timeline__item">
                <h3>Operario en línea de montaje</h3>
                <p className="muted">ProGlove - Workaround GmbH · Alemania · 2018 – 2019</p>
              </li>
              <li className="timeline__item">
                <h3>Instrumentista calibrador</h3>
                <p className="muted">Instrumental CR · Comodoro Rivadavia</p>
              </li>
            </ol>
          </section>

          <section className="section" aria-labelledby="education-title">
            <h2 id="education-title" className="section__title">Formación</h2>
            <ol className="timeline">
              <li className="timeline__item">
                <h3>Certified Tech Developer (Professional Developer)</h3>
                <p className="muted">Digital House · 2022</p>
              </li>
              <li className="timeline__item">
                <h3>Desarrollo Web con Python</h3>
                <p className="muted">2021</p>
              </li>
              <li className="timeline__item">
                <div className="timeline__header">
                  <h3>Tecnicatura en Mecatrónica</h3>
                  <span className="badge badge--muted">Incompleta</span>
                </div>
                <p className="muted">Escuela Manuel Belgrano · Comodoro Rivadavia</p>
              </li>
              <li className="timeline__item">
                <h3>Bachillerato en Administración de Empresas</h3>
                <p className="muted">Abraham Lincoln School · Comodoro Rivadavia</p>
              </li>
            </ol>
          </section>

          <section className="section" aria-labelledby="skills-title">
            <h2 id="skills-title" className="section__title">Tecnologías</h2>
            <ul className="tags">
              <li className="tag">GE iFIX 5.8</li>
              <li className="tag">Historian</li>
              <li className="tag">Python</li>
              <li className="tag">JavaScript</li>
              <li className="tag">React</li>
              <li className="tag">HTML</li>
              <li className="tag">CSS</li>
              <li className="tag">SQL</li>
              <li className="tag">Java</li>
              <li className="tag">Spring Boot</li>
              <li className="tag">Hibernate</li>
              <li className="tag">Git</li>
              <li className="tag">GitLab</li>
              <li className="tag">GitHub</li>
              <li className="tag">CI/CD</li>
              <li className="tag">AWS</li>
              <li className="tag">Postman</li>
              <li className="tag">Jest</li>
              <li className="tag">Scrum</li>
            </ul>
          </section>
        </main>
      </div>
  )
}

export default App
