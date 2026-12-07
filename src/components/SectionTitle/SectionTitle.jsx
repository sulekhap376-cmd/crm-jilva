import './SectionTitle.css';

// Reusable section heading: red "—— SUBTITLE", big title, short intro text.
// align="left" / "right" for headings that sit beside other content instead of above it.
function SectionTitle({ subtitle, title, text, id, align = 'center', className = '' }) {
  return (
    <div className={`section-title section-title--${align} ${className}`.trim()}>
      {subtitle && <span className="section-title__subtitle">{subtitle}</span>}
      <h2 className="section-title__title" id={id}>
        {title}
      </h2>
      {text && <p className="section-title__text">{text}</p>}
    </div>
  );
}

export default SectionTitle;
