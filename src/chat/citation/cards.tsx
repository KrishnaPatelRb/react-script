import CitationRenderer from "@e-llm-studio/citation/CitationRenderer";

import AiReasoningCitationIcon from "./AiReasoningIcon";
import AiReasoningCitationContent from "./AiReasoningCitationContent";
import React from "react";
import { CardsContent } from "./CardsContent";

const ChevronUpComponent = () => {
  return <i className="pi pi-angle-up" style={{ color: "#003087", marginTop: "2px"  }}></i>;
};

const ChevronDownComponent = () => {
  return <i className="pi pi-angle-down" style={{ color: "#003087", marginTop: "2px" }}></i>;
};

interface IProps {
  title: string;
  content: CustomMetadata;
  ShouldOpenAnotherTab: boolean;
  finalHref: string;
}

interface CustomMetadata {
  benefits: string[];
  summary: string;
  link: string;
}

const Cards = (props: IProps) => {
  return (
    <CitationRenderer
      inLineCitation={true}
      citationTitle={props.title}
      // citationIcon={<AiReasoningCitationIcon />}
      citationComponent={
        <CardsContent content={props?.content} title={props.title} ShouldOpenAnotherTab={props?.ShouldOpenAnotherTab} finalHref={props?.finalHref} />
      }
      chevronDownComponent={
        <span
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <ChevronDownComponent />
        </span>
      }
      chevronUpComponent={
        <span
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
          onClick={() => {
            localStorage.removeItem("ai-reasoning-citation-id");
          }}
        >
          <ChevronUpComponent />{" "}
        </span>
      }
      styles={{
        pillButton: {
          margin: "0px",
          padding: "2px 6px",
          fontSize: "15px",
          color: "#003087",
          cursor: "pointer",
          verticalAlign: "middle",
          whiteSpace: "nowrap",
          display: "inline-flex",
          alignItems: "center",
          background: "transparent",
          border: "none",
          fontFamily: "var(--font-bryant-techo-cw-web-assistant)",
        },
        citationContent: {
          width: "100%",
          background: "white",
          minHeight: "10px",
          height: "fit-content",
          color: "black",
        },
        citationWrapper: {
          marginLeft: "-43px",
        },
      }}
    />
  );
};

export default Cards;
