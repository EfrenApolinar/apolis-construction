import QuoteForm from "@/components/QuoteForm";

export const metadata ={ title: "Contact Us" };

const steps = [
    {
        title: "Tell us about your project",
        text: "Share the basics below: what you're building or fixing, where, and your rough timeline.",
    },
    {
        title: "We reach out",
        text: "We'll contact you to talk through the scope and set up a time to see the site.",
    },
    {
        title: "On-Site Walkthrough",
        text:"We visit, take measurements, and go over materials, options, and any concerns"
    },
    {
        title: "Written Estimate",
        text: "You get a clear, itemixed estimate so you know what to expect and can make an informed decision.",
    }
]

export default function Quote(){
    return (
        <main className="min-h-screen grid lg:grid-cols-2 bg-zinc-950">
            <div className="hidden lg:grid grid-rows-2 sticky top-0 h-screen">
                <img src= "/quote_left.jpg" alt ="" className= "w-full h-full object-cover" />
                <img src ="/quote_right.jpg" alt="" className= "w-full h-full object-cover"/>
            </div>

            {/*right side*/}
            <section className="bg-[#1a2421]">
                <div className= "max-w-xl md:px-12 pt-32 pb-20">
                    <h1 className= "text2xl md:text-3xl font-semibold uppercase text-white">
                        Book an Estimate
                    </h1>
                    <p className="mt-4 text-lg md:text-xl font-light text-zinc-300 leading-relaxed">
                        Every project starts with a conversation. Tell us what you have in mind and we'll walk with you through the rest.
                    </p>

                    <ol className ="mt-10 border-t border-white/15">
                        {steps.map((step,i) => (
                            <li key ={step.title} className="flex gap-6 py-5 border-b border-white/15">
                                <span className="text-xs font-semibold text-zinc-400 pt-1">
                                    {String(i+1).padStart(2,"0")}
                                </span>
                                <h2 className="text-white font-medium">{step.title}</h2>
                                <p className="mt-1 text-sm text-zinc-400">{step.text}</p>
                            </li>
                        ))}
                    </ol>
                    <div className = "mt-12">
                        <QuoteForm />
                    </div>
                    
                </div>
            </section>

        </main>
    );
}