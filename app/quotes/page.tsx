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

            {/*left side*/}
            
                <QuoteForm/>
            </div>

        </main>
    );
}