import { useEffect, useRef, useState } from "react";

const faqs = [
	{
		question: "What is a completed project here?",
		answer: "A build or competition project with a concrete role, stack, and scope. It is not presented as a commercial growth result.",
	},
	{
		question: "What is an experiment?",
		answer: "A reusable workflow or a small distribution hypothesis that has not yet produced verified public results.",
	},
	{
		question: "Where do the content frameworks come from?",
		answer: "The workflow notes adapt the MIT-licensed modules in coreyhaines31/marketingskills and link back to the source.",
	},
];

export default function Faq() {
	const [openIndex, setOpenIndex] = useState<number | null>(null);
	const refs = useRef<(HTMLDivElement | null)[]>([]);
	useEffect(() => {
		refs.current.forEach((ref, i) => {
			if (ref) ref.style.maxHeight = openIndex === i ? `${ref.scrollHeight}px` : "0px";
		});
	}, [openIndex]);
	return (
		<section className="scroll-mt-24 px-8 md:px-12 pt-12 pb-22 max-w-2xl mx-auto" id="faq">
			<div className="pt-20 pb-12">
				<h2 className="text-3xl tracking-tighter font-light lg:text-4xl text-black dark:text-white text-center">A note on evidence</h2>
				<ul className="list-none text-black bg-white dark:bg-zinc-900 rounded-3xl divide-y divide-zinc-200 dark:divide-zinc-700 mt-8">
					{faqs.map((faq, index) => (
						<li key={faq.question} className="relative"><button className="w-full p-4 text-left" onClick={() => setOpenIndex(openIndex === index ? null : index)} type="button"><div className="flex items-center justify-between text-black dark:text-white"><p className="text-lg tracking-tight">{faq.question}</p><span aria-hidden="true">{openIndex === index ? "−" : "+"}</span></div></button><div ref={(el) => { refs.current[index] = el; }} className="relative overflow-hidden transition-[max-height] duration-500 ease-in-out" style={{ maxHeight: "0px" }}><div className="text-sm text-zinc-500 dark:text-zinc-300 p-8 pt-0">{faq.answer}</div></div></li>
					))}
				</ul>
			</div>
		</section>
	);
}
