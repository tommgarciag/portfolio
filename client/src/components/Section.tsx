import type { ReactNode } from "react";

type SectionProps = {
    id: string
    title: string
    children: ReactNode
}

export function Section({ id, title, children}: SectionProps) {
    const titleId = `${id}-title`

    return (
        <section className="section" aria-labelledby={titleId}>
            <h2 id={titleId} className="section__title">{title}</h2>
            {children}
        </section>
    )
    
}