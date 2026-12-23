import React from 'react'
import './SectionTitle.css'
import Button from './Button'

const SectionTitle = ({ eyebrow, title, linkText, linkHref, children }) => {
  const lines = Array.isArray(title) ? title : String(title).split('\n')

  return (
    <div className="section-title">
      {eyebrow && <p className="section-title__eyebrow">{eyebrow}</p>}
      <h2 className="section-title__heading">
        {lines.map((line, index) => (
          <React.Fragment key={index}>
            {index > 0 && <br />}
            {line}
          </React.Fragment>
        ))}
      </h2>
      {children && <div className="section-title__description">{children}</div>}
      {linkText && linkHref && (
        <Button href={linkHref} className="section-title__link">
          {linkText}
        </Button>
      )}

    </div>
  )
}

export default SectionTitle
