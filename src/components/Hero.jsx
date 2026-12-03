function Hero(){
    return(
        <section id="profile" className="min-h-screen flex flex-col md:flex-row items-center justify-center md:justify-between gap-10 py-20 md:py-0 px-10 sm:px-8 md:px-10 max-w-6xl mx-auto">
            <div className="flex flex-col gap-6">
                <p className="text-amber-400 font-mono text-sm tracking-widest">
                    Hi, I'm
                </p>

                <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold leading-tight">
                    Patricia Putri Gautama
                </h1>

                <p className="text-xl md:text-2xl text-zinc-400">
                    Computer Science student & iOS developer
                </p>

                <p className="text-zinc-400 leading-relaxed max-w-xl">
                    7th semester Computer Science student at Bina Nusantara University, currently
                    interning at Apple Developer Academy @ BINUS, Tangerang, where I build iOS apps
                    with Swift and SwiftUI. I'm looking to apply this experience to frontend development!
                </p>

                <img src="/projects-web/profile.jpg"
                    alt="Patricia Putri Gautama at Apple Developer Academy @ BINUS"
                    className="md:hidden w-64 sm:w-72 aspect-square object-cover object-right-bottom rounded-3xl border border-zinc-700 self-center"
                    />

                <div className="flex flex-wrap gap-4 mt-4">
                    <a href="https://github.com/cyaak"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-6 py-3 bg-amber-400 text-zinc-900 font-semibold rounded-lg hover:bg-amber-300 transition-colors"
                        >
                        GitHub
                    </a>

                    <a href="/projects-web/resume%20latest%20revision.pdf"
                        download="Patricia-Putri-Gautama-CV.pdf"
                        className="px-6 py-3 bg-amber-400 text-zinc-900 font-semibold rounded-lg hover:bg-amber-300 transition-colors"
                        >
                        Download CV
                    </a>

                    <a href="#contact"
                        className="px-6 py-3 border border-zinc-600 rounded-lg hover:border-zinc-400 transition-colors"
                        >
                        Contact Me!
                    </a>

                </div>

            </div>

            <img src="/projects-web/profile.jpg"
                alt="Patricia Putri Gautama at Apple Developer Academy @ BINUS"
                className="hidden md:block w-64 sm:w-72 lg:w-96 aspect-square object-cover object-right-bottom rounded-3xl border border-zinc-700 shrink-0"
                />
        </section>
    );
}

export default Hero;