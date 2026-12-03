import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { listProyek } from "../../data/content";

function ProjectDetail(){
    const { slug } = useParams();
    const proyek = listProyek.find((p) => p.slug === slug);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [slug]);

    if (!proyek) {
        return(
            <section className="px-10 sm:px-8 md:px-10 max-w-6xl mx-auto py-20">
                <h1 className="text-3xl font-bold mb-4">Project not found</h1>
                <Link to="/#project" className="inline-flex items-center gap-2 px-4 py-2 border border-amber-400 rounded-full text-amber-400 hover:bg-amber-400 hover:text-zinc-900 transition-colors">
                    ← Back to projects
                </Link>
            </section>
        );
    }

    return(
        <section className="px-10 sm:px-8 md:px-10 max-w-6xl mx-auto py-20">
            <Link to="/#project" className="inline-flex items-center gap-2 px-4 py-2 border border-amber-400 rounded-full text-amber-400 hover:bg-amber-400 hover:text-zinc-900 transition-colors">
                ← Back to projects
            </Link>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-8 mb-3">
                {proyek.nama}
            </h1>

            {(proyek.peran || proyek.tanggal) && (
                <p className="text-zinc-400 mb-6">
                    {[proyek.peran, proyek.tanggal].filter(Boolean).join(" · ")}
                </p>
            )}

            <p className="text-zinc-300 leading-relaxed max-w-3xl mb-6">
                {proyek.desc}
            </p>

            <div className="flex flex-wrap gap-2 mb-10">
                {proyek.tools.map((tool) => (
                    <span key={tool} className="text-xs px-3 py-2 bg-zinc-700 text-zinc-300 rounded-full">
                        {tool}
                    </span>
                ))}
            </div>

            {proyek.video && (
                <video src={proyek.video} controls playsInline
                    className="w-full max-h-[70vh] bg-black rounded-xl border border-zinc-700 mb-6" />
            )}

            {proyek.gambar.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {proyek.gambar.map((src, i) => (
                        <img key={src} src={src} alt={`${proyek.nama} ${i + 1}`} loading="lazy"
                            className="w-full h-full object-cover rounded-xl border border-zinc-700" />
                    ))}
                </div>
            ) : (
                !proyek.video && <p className="text-zinc-500">Images coming soon.</p>
            )}

            {proyek.link && (
                <a href={proyek.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block mt-10 px-6 py-3 bg-amber-400 text-zinc-900 font-semibold rounded-lg hover:bg-amber-300 transition-colors"
                    >
                    View project
                </a>
            )}
        </section>
    );
}

export default ProjectDetail;
