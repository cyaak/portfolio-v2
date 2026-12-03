import { useState } from "react";

function Contact(){
    const [nama, setNama] = useState("");
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");
    
    return(
        <section className="px-6 md:px-16 max-w-6cl mx-auto py-20" id="contact">
            <h2 className="text-3xl md:text-4xl font-bold text-center">Contact</h2>
            <p className="text-zinc-400 py-8 max-w-xl text-center mx-auto">
                hit me up!
            </p>

            <div className="max-w-2xl border border-zinc-400 rounded-lg px-8 py-10 mx-auto">
                
                <form action="https://formsubmit.co/ciaaagtm89@gmail.com"
                    method="POST"
                    className="flex flex-col gap-5 max-w-xl mx-auto">
                        <div className="flex flex-col gap-2">
                            <label htmlFor="name" className="text-base font-medium">
                                Name
                            </label>
                            <input type="text" id="nama" name="name" value={nama} onChange={(e) => setNama(e.target.value)} placeholder="Your Name"
                                className="px-4 py-3 border border-zinc-400 bg-zinc-800 rounded-xl focus:border-amber-400 focus:outline-none hover:bg-zinc-700 transition-colors"
                                required />
                        </div>

                        <div className="flex flex-col gap-2">
                            <label htmlFor="email" className="text-base font-medium">
                                Email
                            </label>
                            <input type="text" id="email" name="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Your Email"
                                className="px-4 py-3 border border-zinc-400 bg-zinc-800 rounded-xl focus:border-amber-400 focus:outline-none hover:bg-zinc-700 transition-colors"
                                required />
                        </div>

                        <div className="flex flex-col gap-2">
                            <label htmlFor="message" className="text-base font-medium">
                                Message
                            </label>
                            <input type="text" id="message" name="message" value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Type Message"
                                className="px-4 py-3 border border-zinc-400 bg-zinc-800 rounded-xl focus:border-amber-400 focus:outline-none hover:bg-zinc-700 transition-colors"
                                required />
                        </div>

                        <button type="submit" className="mt-3">
                            <span className="inline-block border border-zinc-400 px-3 py-2 text-base bg-zinc-700 hover:bg-zinc-300 hover:text-black rounded-lg active:bg-amber-500 transition-colors font-medium" >submit</span>
                        </button>

                        
                </form>
            </div>

        </section>
    );
}

export default Contact;