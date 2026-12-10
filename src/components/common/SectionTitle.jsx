import React from 'react'
import './SectionTitle.css'

// Shared section heading; an optional link is rendered only with a destination.
const SectionTitle = ({ eyebrow, title, linkText, linkHref, children }) => (
  <div className="section-title">
    {eyebrow && <p className="section-title__eyebrow">{eyebrow}</p>}
    <h2 className="section-title__heading">{title}</h2>
    {children && <div className="section-title__description">{children}</div>}
    {linkText && linkHref && (
      <a className="section-title__link" href={linkHref}>
        <span>{linkText}</span>
      </a>
    )}
  </div>
)

export default SectionTitle
