
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "How long does a typical project take?",
    answer: "Project timelines vary depending on complexity. A simple website typically takes 2-4 weeks, while more complex web applications can take 6-12 weeks. We'll provide a detailed timeline during our initial consultation."
  },
  {
    question: "Do you provide ongoing support after launch?",
    answer: "Yes! All our plans include post-launch support. We offer different support durations depending on your chosen plan, ranging from 3 months to 12 months of ongoing maintenance and updates."
  },
  {
    question: "Can you work with my existing brand guidelines?",
    answer: "Absolutely! We love working with established brands and can seamlessly integrate your existing brand guidelines, colors, fonts, and style preferences into your new digital presence."
  },
  {
    question: "What technologies do you use?",
    answer: "We use modern, industry-standard technologies including React, TypeScript, Tailwind CSS, and various backend solutions depending on your needs. We always choose the best technology stack for your specific project requirements."
  },
  {
    question: "Do you offer payment plans?",
    answer: "Yes, we offer flexible payment options. Typically, we work with a 50% deposit to start the project and 50% upon completion. For larger projects, we can arrange milestone-based payments."
  },
  {
    question: "Can you help with hosting and domain setup?",
    answer: "Definitely! We can assist with domain registration, hosting setup, SSL certificates, and all the technical aspects of getting your site live. We'll make sure everything is properly configured and secure."
  },
  {
    question: "What if I need changes after the project is complete?",
    answer: "All our projects include revision rounds as specified in your plan. After completion, we offer ongoing maintenance packages or can handle updates on an hourly basis depending on your preference."
  },
  {
    question: "Do you work with international clients?",
    answer: "Yes! We work with clients worldwide. We're experienced in managing projects across different time zones and use modern collaboration tools to ensure smooth communication throughout the project."
  }
];

export const FAQ = () => {
  return (
    <section id="faq" className="py-20 px-6 sm:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Frequently Asked Questions</h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Find answers to common questions about our services and process.
          </p>
        </div>
        
        <Accordion type="single" collapsible className="space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem 
              key={index} 
              value={`item-${index}`}
              className="bg-white/5 border-white/10 rounded-lg px-6"
            >
              <AccordionTrigger className="text-white hover:text-[#8AD30B] text-left">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-gray-400 leading-relaxed">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};
