import Link from "next/link";

export const metadata = { title: "Services"};

const services = [
    {
        title: "Kitchen & Bathroom Remodels",
        text: "Full renovations, from layout changes and cabinetry to tile, fixture, countertops, and lighting.",
        image:""
    },

    {
        title: "Additions & New Construction",
        text: "Room additions, ADUs, and ground-up builds to fit your property",
        image:""
    },

    {
        title: "Interior Renovations & Repairs",
        text: "Framing, drywall, flooring, doors, and trim, whether it's a whole floor plan or one room that needs fixing.",
        image:""
    },

    {
        title: "Interior & Exterior Painting",
        text: "Careful prep and clean finishes for walls, ceilings, trim, cabinets, and full exteriors.",
        image:""
    },

    {
        title: "Concrete & Exterior Work",
        text: "Driveways, patios, walkways, and exterior repairs built to hold up to Southern California weather.",
        image:""
    },

    {
        title: "Block Walls, Fencing & Iron Work",
        text: "Block walls, wood and vinyl fencing, and custom ornamental welding for gates, railings, and security features.",
        image:""
    }
]

const strengths =[
    {
        title:"Licensed & Insured",
        text:"CSLB License #000000. You're protected on every job."
    },

    {
        title:"Family-Owned, 20+ Years",
        text:"Two decades of building trust with homeowners and businesses across Los Angeles."
    },

    {
        title:"Free Estimates",
        text:"Get a no-obligation quote for any project, big or small."
    }
]

export default function Services(){
    return (
        <main className = "bg-zinc-950">
        //Hero Section
            <section className = "bg-[#1a2421] px-6 lg:px-12 pt-40 pb-16">
                <div className= "max-w-4xl">
                    <p className = "text-xs font-semibold uppercase tracking-widest text-zinc-400">
                        Family-Owned, Serving the Greater Los Angeles Area since 2004
                    </p>
                    <h1 className = "mt-6 text-4xl md:text-6xl font-light text-white leading-tight">
                        Construction built around how you live and work
                    </h1>
                    <p className ="mt-6 max-w-2xl text-lg font-light text-zinc-300 leading-relaxed">
                        Residential and commercial work across Los Angeles and the South Bay.
                    From a single repair to a full build, one team handles it start to finish.
                    </p>
                </div>
            
                <div className = "mt-10 flex flex-wrap gap-3">
                    <Link
                        href = "/quotes"
                        className = "bg-white text-zinc-950 text-xs font-semibold uppercase tracking-widest px-8 py-4 hover:bg-zinc-200 transition-colors"
                    >
                        Request a Quote
                    </Link>
                </div>
            </section>

            <img
            src = "/exterior_work.jpg"
            alt = "Exterior Work"
            className = "w-full h-[50vh] md:h-[70vh] object-cover"
            />
            {/*strengths section*/}
            <section className = "px-6 lg:px-12 py-16 border-b boirder-white/10">
                <div className = "grid sm:grid-cols-4 gap-10">
                    {strengths.map((item)=>(
                        <div key ={item.title} className= "border-t border-white/20 pt-6">
                            <h2 className = "text-sm font-semibold uppercase tracking-widest text-white">
                                {item.title}
                            </h2>
                            <p className ="mt-3 text-sm text-zinc-400 leading-relaxed">
                                {item.text}
                            </p>
                        </div>
                    ))}
                    </div>
            
            </section>


        </main>
    );
}