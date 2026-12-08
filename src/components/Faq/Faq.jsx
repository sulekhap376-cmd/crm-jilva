import { useState } from 'react';
import SectionTitle from '../SectionTitle/SectionTitle';
import { ChevronDownIcon } from '../Icons';
import { faqIntro, faqs } from '../../data/faqData';
import './Faq.css';

// "Frequently Asked Questions": accordion, one answer open at a time (the first one to start with).
// Clicking the open question closes it.
function Faq() {
  const [open, setOpen] = useState(0);

  return (
    <section className="faq" aria-labelledby="faq-title">
      <div className="container">
        <SectionTitle id="faq-title" className="faq__heading" {...faqIntro} />

        <div className="faq__card">
          {faqs.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={item.question} className={`faq-item${isOpen ? ' is-open' : ''}`}>
                <h3 className="faq-item__heading">
                  <button
                    type="button"
                    id={`faq-q-${i}`}
                    className="faq-item__btn"
                    aria-expanded={isOpen}
                    aria-controls={`faq-a-${i}`}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                  >
                    <span className="faq-item__icon" aria-hidden="true">
                      <ChevronDownIcon />
                    </span>
                    <span className="faq-item__question">{item.question}</span>
                  </button>
                </h3>

                {/* the answer slides open (grid rows 0fr → 1fr); inert keeps closed answers out of reach */}
                <div id={`faq-a-${i}`} className="faq-item__panel" inert={!isOpen}>
                  <div className="faq-item__panel-inner">
                    <p className="faq-item__answer">{item.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Faq;
