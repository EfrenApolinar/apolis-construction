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
                        <h2 className="mt-4 text-2xl md:text-3xl font-light text-white"></h2>
                    </div>

                </div>
            </section>
            
        </main>
    );
}