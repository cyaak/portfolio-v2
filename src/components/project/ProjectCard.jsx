import { Link } from "react-router-dom";

function ProjectCard({nama, desc, tools, link, slug}){
    return(
        <div className="relative flex flex-col h-full p-6 bg-zinc-800 border border-zinc-600 rounded-xl hover:border-zinc-300 transition-colors">
            <h3 className="text-xl font-bold mb-3">
                <Link to={`/projects/${slug}`} className="after:absolute after:inset-0 after:rounded-xl">
                    {nama}
                </Link>
            </h3>

            <p className="text-sm text-zinc-400 leading-relaxed mb-5">
                {desc}
            </p>

            <div className="mt-auto">
                <div className="flex flex-wrap gap-2 mb-6">
                {tools.map((tool) => (
                    <span key={tool} className="text-xs px-3 py-2 bg-zinc-700 text-zinc-300 rounded-full">
                        {tool}
                    </span>

                ))}
                </div>

                {link ? (
                    <a href={link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="relative z-10 mt-auto text-base text-amber-400 hover:text-amber-200 transition-colors"
                        >
                        View project
                    </a>
                
                ) : (
                    <span className="mt-auto text-base text-zinc-500"> No link yet</span>
                )}

            </div>

        </div>
    );
}

export default ProjectCard;