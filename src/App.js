import { useState } from 'react';
import './App.css';

function App() {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    { question: "What is IRC?", answer: "IRC stands for Internet Relay Chat. It's a protocol for real-time text messaging between clients." },
    { question: "What is the medium of instruction?", answer: "The medium of instruction is English. All lectures, materials, and assessments are in English." },
    { question: "How long is the course duration?", answer: "The course is 6 months long with 3 hours of daily classes, Monday to Friday." },
    { question: "What are the eligibility criteria?", answer: "10+2 with minimum 50% marks in Physics, Chemistry, and Mathematics." }
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="app">
      <div className="faq-container">
        <div className="faq-header">
          <h1>FAQs</h1>
        </div>
        
        <div className="faq-list">
          {faqs.map((faq, index) => (
            <div key={index} className="faq-item">
              <div 
                className="faq-question"
                onClick={() => toggleFAQ(index)}
              >
                <span className="question-text">{faq.question}</span>
                <span className={`icon ${openIndex === index ? 'minus' : 'plus'}`}>
                  {openIndex === index ? '−' : '+'}
                </span>
              </div>
              
              {openIndex === index && (
                <div className="faq-answer">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
