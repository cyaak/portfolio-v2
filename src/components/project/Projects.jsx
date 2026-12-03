import { listProyek } from "../../data/content";
import ProjectCard from "./ProjectCard";

function Projects(){
    return(
        <section className="px-10 sm:px-8 md:px-10 max-w-6xl mx-auto py-20" id="project">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Projects</h2>
            <p className="text-zinc-400 mb-10 max-w-xl">Some Projects I've Been Working On</p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-fr">
                {listProyek.map((proyek) => (
                    <ProjectCard key={proyek.id} nama={proyek.nama} desc={proyek.desc} tools={proyek.tools} link={proyek.link} slug={proyek.slug}/>
                ))}
            </div>
        </section>
    );
}
export default Projects;