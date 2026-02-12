'use client';

import { useState } from 'react';

const faqs = [
  {
    question: 'How do I know if therapy is right for me?',
    answer: 'Therapy can benefit anyone seeking support, personal growth, or tools to navigate life challenges. If you\'re experiencing stress, uncertainty, or simply want to better understand yourself, therapy can help.',
  },
  {
    question: 'What can I expect in our first session?',
    answer: 'Our first session is about getting to know each other. We\'ll discuss what brought you to therapy, your goals, and any questions you have. It\'s a judgment-free space where you can share at your own pace.',
  },
  {
    question: 'Do you accept insurance?',
    answer: 'I work with most major insurance providers. Please contact me directly to verify your specific coverage and discuss payment options.',
  },
  {
    question: 'How long is each session?',
    answer: 'Standard therapy sessions are 50-60 minutes. Extended sessions may be available depending on your needs and treatment goals.',
  },
];

function FAQItem({ question, answer, isOpen, onClick }) {
  return (
    <div className="border-b border-neutral-200 last:border-0">
      <button
        onClick={onClick}
        className="w-full py-6 flex justify-between items-start text-left hover:text-primary transition-colors group"
      >
        <span className="text-xl text-neutral-900 pr-8 group-hover:text-primary">
          {question}
        </span>
        <span className={`text-3xl text-primary transform transition-transform flex-shrink-0 ${isOpen ? 'rotate-45' : ''}`}>
          +
        </span>
      </button>
      {isOpen && (
        <div className="pb-6 text-neutral-700 leading-relaxed pr-12">
          {answer}
        </div>
      )}
    </div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section id="faq" className="py-24 bg-[#F9F7F2] flex items-center justify-center"> {/* Added justify-center */}
      <div className="max-w-4xl mx-auto px-6 w-full"> {/* mx-auto centers the container */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif text-gray-900 mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-neutral-700">
            Common questions about starting therapy with Dr. Maya Reynolds
          </p>
        </div>

        <div className="bg-white rounded-2xl p-8 md:p-12 shadow-sm border border-gray-100">
          {faqs.map((faq, index) => (
            <FAQItem
              key={index}
              question={faq.question}
              answer={faq.answer}
              isOpen={openIndex === index}
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}