import { Section } from "./Section";
import { Timeline } from "./Timeline";
import { skills, experience, education } from "../data"

export function MainContent() {
    return (
        // Columna principal: perfil, experiencia, formación y habilidades
        <main className="main">
            <Section id="about" title="Sobre mí">
                <p>
                Proactivo, colaborativo y con gusto por el trabajo en equipo. Busco seguir creciendo en la
                industria IT, adquirir nuevas herramientas y enfrentarme a nuevos desafíos.
                </p>
            </Section>

            <Section id="experience" title="Experiencia laboral">
                <Timeline items={experience} />
            </Section>

            <Section id="education" title="Formación">
                <Timeline items={education} />
            </Section>

            <Section id="skills" title="Tecnologías">
                <ul className="tags">
                    {skills.map((skill) => 
                        <li key={skill} className="tag">{skill}</li>                    
                    )}

                </ul>
            </Section>

        </main>


    )
}