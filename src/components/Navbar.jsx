import { useNavigate } from "react-router-dom";

const menu = [
    { id: "profile", label: "Profile" },
    { id: "tools", label: "Tools" },
    { id: "project", label: "Projects" },
    { id: "contact", label: "Contact" },
];

function Navbar(){
    const navigate = useNavigate();

    function goTo(id){
        navigate(`/#${id}`);
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }

    return(
        <nav className="sticky top-0 z-50 bg-zinc-900/80 backdrop-blur border-b border-zinc-800">
            <div className="max-w-6xl mx-auto px-5 sm:px-8 md:px-10 h-16 flex items-center justify-between gap-4">
                <button onClick={() => goTo("profile")} className="font-bold text-base sm:text-lg shrink-0">
                    Patricia<span className="text-amber-400">.</span>
                </button>

                <ul className="flex gap-3 sm:gap-8">
                    {menu.map((item) => (
                        <li key={item.id}>
                            <button onClick={() => goTo(item.id)}
                                className="py-2 text-sm sm:text-base text-zinc-300 hover:text-amber-400 transition-colors">
                                {item.label}
                            </button>
                        </li>
                    ))}
                </ul>
            </div>
        </nav>
    );
}

export default Navbar;
