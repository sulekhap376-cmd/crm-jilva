import { useState } from 'react';
import SectionTitle from '../SectionTitle/SectionTitle';
import { ArrowRightIcon, CheckIcon, InfoIcon } from '../Icons';
import { billingOptions, planButton, plans, pricingIntro } from '../../data/pricingData';
import './Pricing.css';

// "Building Great Customer" pricing: Monthly / Yearly switch and 4 plan cards.
function Pricing() {
  const [billing, setBilling] = useState(billingOptions[0].id);
  const caption = billingOptions.find((option) => option.id === billing).caption;
  const { subtitle, title, perks, saveNote } = pricingIntro;

  return (
    <section className="pricing" aria-labelledby="pricing-title">
      <div className="container">
        <SectionTitle id="pricing-title" className="pricing__heading" subtitle={subtitle} title={title} />

        <ul className="pricing__perks">
          {perks.map((perk) => (
            <li key={perk}>
              <CheckIcon className="pricing__perk-icon" />
              {perk}
            </li>
          ))}
        </ul>

        <div className="pricing__switch-wrap">
          <div className="pricing__switch" role="group" aria-label="Billing period">
            {billingOptions.map((option) => (
              <button
                key={option.id}
                type="button"
                className={`pricing__switch-btn${billing === option.id ? ' is-active' : ''}`}
                aria-pressed={billing === option.id}
                onClick={() => setBilling(option.id)}
              >
                {option.label}
              </button>
            ))}
          </div>

          <p className="pricing__save">
            {/* hand-drawn style curved arrow pointing up at "Yearly" */}
            <svg className="pricing__save-arrow" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M18 19c-7 0-11-4-11-11" />
              <path d="m3.5 11 3.5-3.5 3.5 3.5" />
            </svg>
            {saveNote}
          </p>
        </div>

        <div className="pricing__grid">
          {plans.map((plan) => (
            <article key={plan.id} className={`plan${plan.popular ? ' plan--popular' : ''}`}>
              {plan.popular && <span className="plan__badge">Most Popular</span>}

              <div className="plan__head">
                <h3 className="plan__name">{plan.name}</h3>
                {/* key replays the little animation when the billing period changes */}
                <p className="plan__price" key={billing}>
                  <span className="plan__currency">$</span>
                  {plan.price[billing]}
                </p>
                <p className="plan__caption">{caption}</p>
              </div>

              <div className="plan__body">
                <p className="plan__includes">
                  Everything in <strong>{plan.includes}</strong>
                </p>
                <ul className="plan__features">
                  {plan.features.map((feature) => (
                    <li key={feature}>
                      <ArrowRightIcon className="plan__arrow" />
                      <span className="plan__feature">{feature}</span>
                      {/* info dot with a small tooltip (hover / keyboard focus) */}
                      <button
                        type="button"
                        className="plan__info"
                        aria-label={`${feature} is included in the ${plan.name} plan`}
                        data-tip={`Included in ${plan.name}`}
                      >
                        <InfoIcon />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="plan__foot">
                <a href={planButton.href} className="plan__btn">
                  {planButton.label}
                  <span className="visually-hidden"> – {plan.name} plan</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Pricing;
