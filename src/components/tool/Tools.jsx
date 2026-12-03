import { listTools} from "../../data/content";
import ToolCard from "./ToolCard";

function Tools(){
    return(
        <section className="px-10 sm:px-20 md:px-10 max-w-6xl mx-auto py-20" id="tools">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Tools</h2>
            <p className="text-zinc-400 mb-10 max-w-xl">
                Technology Stack
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {listTools.map((tool) => (
                    <ToolCard key={tool.id} nama={tool.nama} ket={tool.ket} kategori={tool.kategori}/>
                ))}
            </div>
        </section>
    );
}

export default Tools;