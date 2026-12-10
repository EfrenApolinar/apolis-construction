import Link from "next/link";

export const metadata = { title: "Services"};

const services = [
    {
        title: "Kitchen & Bathroom Remodels",
        text: "Full renovations, from layout changes and cabinetry to tile, fixtures, countertops, and lighting.",
        image:"/service/bathroom_remo.jpeg"
    },

    {
        title: "Additions & New Construction",
        text: "Room additions, ADUs, and ground-up builds to fit your property",
        image:"/service/home_addition.jpg"
    },

    {
        title: "Interior Renovations & Repairs",
        text: "Framing, drywall, flooring, doors, and trim, whether it's a whole floor plan or one room that needs fixing.",
        image:"/service/interior_renovation.jpg"
    },

    {
        title: "Interior & Exterior Painting",
        text: "Careful prep and clean finishes for walls, ceilings, trim, cabinets, and full exteriors.",
        image:"/service/interior_paint.jpg"
    },

    {
        title: "Concrete & Exterior Work",
        text: "Driveways, patios, walkways, and exterior repairs built to hold up to Southern California weather.",
        image:"/service/concrete_side.PNG"
    },

    {
        title: "Block Walls, Fencing & Iron Work",
        text: "Block walls, wood and vinyl fencing, and custom ornamental welding for gates, railings, and security features.",
        image:"/service/fencing.jpg"
    }
]

const strengths =[
    {
        title:"Licensed & Insured",
        text:"CSLB License #1159771. You're protected on every job."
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
        <main className = "#D8DFD8">
        {/*Hero Section*/}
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
            
               
            </section>

            <img
            src = "/exterior_work.jpg"
            alt = "Exterior Work"
            className = "w-full h-[50vh] md:h-[70vh] object-cover"
            />
            {/*strengths section*/}
            <section className = "px-6 lg:px-12 py-16 border-b border-white/10">
                <div className = "grid md:grid-cols-3 gap-10">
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

            {/*Services Section*/}
            <section id = "services" className = "px-6 lg:px-12 py-20">
                <h2 className = "text-2xl md:text-3xl font-light text-white">Our Services</h2>
                <div className ="mt-12 space-y-16 lg:space-y-24">
                    {services.map((service,i)=>(
                        <div
                        key={service.title}
                        className={`flex flex-col lg:flex-row lg:items-center gap-8 lg:gap-16 ${
                            i%2=== 1? "lg:flex-row-reverse" : ""
                    }`}
                    >
                        <img
                        src = {service.image}
                        alt = {service.title}
                        className = "w-full lg:w-1/2 aspect-[4/3] object-cover"
                        />

                        <div className = "lg:w-1/2">
                            <span className = "text-xs font-semibold text-zinc-500">
                                {String(i+1).padStart(2, "0")}
                            </span>

                            <h3 className = "mt-3 text-2xl font-light text-white">{service.title}</h3>
                            <p className = "mt-4 text-zinc-400 leading-relaxed">{service.text}</p>
                        </div>
                    </div>
                    ))}
                </div>
            </section>
        </main>
    );
}