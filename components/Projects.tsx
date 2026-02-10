import { projects } from "@/lib/data";

export default function Projects() {
    return(
        <section id="projects">
            <h2>Featured Projects</h2>

            <div>
                { projects.map ((project) => (
                    <div key={project.id}>
                        <h3>{project.title}</h3>
                        <p>{project.description}</p>
                        <p>{project.tech.join(' . ')}</p>
                        
                    </div>
                ))}
            </div>
        </section>
    )
}