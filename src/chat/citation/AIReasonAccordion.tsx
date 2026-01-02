import React, { useState } from "react";
import "./AiReasonAccordion.css";

interface AiReasonAccordionProps {
  icon: React.ReactNode;
  title: string;
  subTitle: string;
  content: React.ReactNode;
}

export default function AiReasonAccordion({
  icon,
  title,
  subTitle,
  content,
}: AiReasonAccordionProps) {
  const [isOpen, setIsOpen] = useState(true);

  const ChevronUpComponent = () => {
    return <i className="pi pi-angle-up" style={{ color: "#6B7280" }}></i>;
  };
  
  const ChevronDownComponent = () => {
    return <i className="pi pi-angle-down" style={{ color: "#6B7280" }}></i>;
  };

  return (
    <div className="ai-accordion-container">
      <div
        className="ai-accordion-header"
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="ai-accordion-left">
          {icon}
          <div className="ai-accordion-text">
            <h1 className="ai-acc-title">{title}</h1>
            <p className="ai-acc-subtitle">{subTitle}</p>
          </div>
        </div>

        <div className="ai-accordion-toggle">
          {isOpen ? <ChevronUpComponent /> : <ChevronDownComponent />}
        </div>
      </div>

      {isOpen && (
        <div className="ai-accordion-content">{content}</div>
      )}
    </div>
  );
}
