function ToolCard({nama, ket, kategori}){
    return(
        <div className="p-5 bg-zinc-800 border border-zinc-700 rounded-xl hover:border-zinc-500 transition-colors">
            <h3 className="font-semibold text-lg mb-2">{nama}</h3>
            <p className="text-sm text-zinc-400 leading-relaxed">{ket}</p>
            {kategori && (
                <span className="inline-block text-xs mt-2 px-2 py-2 bg-zinc-600 text-zinc-300 rounded-xl">{kategori}</span>
            )}
            
        </div>
    );
}

export default ToolCard;