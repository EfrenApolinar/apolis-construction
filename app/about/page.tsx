import Link from "next/link"
export const metadata ={ title: "About Us" };

const values =[
    {
        title:"Honest Pricing",
        text:"Clear, itemized estimates before work starts. THe price we agre on is the price you pay,  with no surprise charges at the end."
    },

    {
        title:"Built to last",
        text:"We do it right the first time, with the prep and materials the job actually needs, so you're not caling someone back in a year."
    },
    
    {
        title:"Clean jobsites",
        text:"We treat your home or busines like our own: covering floors, protecting what's around the work, and cleaning up everyday"
    },
];

export default function AboutPage(){
    return (
        <main className = "bg-zinc-950">
            {/*Hero */}
            <section className = "bg-[#1a2421] px-6 lg:px-12 pt-40 pb-20">
                <div className = "max-w-4xl">
                    <p className = "text-xs font-semibold uppercase tracking-widest text-zinc-400">
                        Family-owned · Two generations
                    </p>

                    <h1 className="mt-6 text-4xl md:text-6xl font-light text-white leading-tight">
                        A family trade, built one job at a time
                    </h1>
                    <p className="mt-6 max-w-2xl text-lg font-light text-zinc-300 leading-relaxed">
                        Apolis COnstruction grew out of a father's painting business and the 
                        skils he passed dwon. TOday we take on everything from repairs to 
                        full builds across Los Angeles and the South Bay.
                    </p>
                </div>
            </section>
            {/*Our Story */}
            <section className="px-6 lg:px-12 py-20 border-b border-white/10">
                <div className="grid lg:grid-cols-3 gap-10 lg:gap-16">
                    <div>
                        <p className="text-xs font-semibold uppercase tracking-widest text-zinc-500">
                            Our beginning
                        </p>
                        <h2 className="mt-4 text-2xl md:text-3xl font-light text-white">
                            It started with a paintbrush
                        </h2>
                    </div>

                    <div className="lg:col-span-2 spoace-y-6 text-zinc-400 leading-relaxed">
                        <p className="text-xl md:text-2xl font-light text-zinc-200 leading-relaxed">
                            Before there was Apolis Construction, there was a man, a painter who spent 20 years in the trade
                        </p>
                        <p>
                            When his sons were old enough to work, he brought them onto his jobs. He
                            taught them the fundamentals first; patching, repairing wals, and doing
                            the careful prep that makes a finish last. Those leassons are still how 
                            we appreoach every project.
                        </p>
                    </div>

                    {/*Values */}
                    <section className="px-6 lg:px-12 py-20">
                        <p className="text-xs font-semibold uppercase tracking-widest text-zinc-500">
                            What guides the work
                        </p>

                        <h2 className="mt-4 text-2xl md:text-3xl font-light text-white">
                            How we work
                        </h2>
                        
                        <ol className="mt-12 grid md:grid-cols-3 gap-10">
                            {values.map((values,i)=>(
                                <li key = {values.title} className="border-t border-white/20 pt-6">
                                    <span className="text-xs font-semibold text-zinc-500">
                                        {String(i+1).padStart(2, "0")}
                                    </span>
                                    <h3 className="mt-3 text-xl font-light text-white">{values.title}</h3>
                                    <p className="mt-3 textr-sm text-zinc-400 leading-relaxed">{values.text}</p>
                                </li>
                            ))}
                        </ol>
                    </section>
                    

                    {/*Cal to action */}
                    <section className="bg-[#1a2421] px-6 lg:px-12 py-20">
                        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">
                            <h2 className="text-2xl md:text-3xl font-light text-white">
                                Let's talk about your project
                            </h2>
                            <p className="mt-3 text-zinc-400">
                                Free estimates for residential and commercial work, big or small.
                            </p>
                        </div>
                        <Link
                        href="quotes"
                        className="shink-0 bg-white text-zinc-950 text-xs font-semibold uppercase tracking-widest px-8 py-4 hover:bg-zinc-200 transition-colors"
                        >
                            Request a Quote
                        </Link>
                    </section>
                </div>
            </section>
            
        </main>
    );
}