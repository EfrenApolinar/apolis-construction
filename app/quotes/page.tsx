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
        title: "ONn-Site Walkthrough",
        text:"We visit, take measurements, and go over materials, options, and any concerns"
    },
    {
        title: "Written Estimate",
        text: "You get a clear, itemixed estimate so you know what to expect and can make an informed decision.",
    }
]

export default function Quote(){
    return (
        <main className="min-h-screen bg-olive-50 pt-32 px-6">
            <h1 className="text-4xl font-bold text-black uppercase">
                Book an Estimate
                <QuoteForm/>
            </h1>

        </main>
    );
}