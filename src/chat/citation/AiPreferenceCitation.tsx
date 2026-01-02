import CitationRenderer from "@e-llm-studio/citation/CitationRenderer";

import AiReasoningCitationContent from "./AiReasoningCitationContent";
import React from "react";
import AiPreferenceCitationContent from "./AiPreferenceCitationContent";

const ChevronUpComponent = () => {
  return <i className="pi pi-angle-up" style={{ color: "#003087" }}></i>;
};

const ChevronDownComponent = () => {
  return <i className="pi pi-angle-down" style={{ color: "#003087" }}></i>;
};

interface IProps {
  title: string;
  aiReason: TAIReasoning;
  targetId: string;
}

type TAIReasoning = {
  id: number;
  reason: string;
  gap: string;
  relevance_score?: number;
};

const AiPreferenceCitation = (props: IProps) => {
  return (
    <span
      style={{
        fontFamily: "var(--font-bryant-techo-cw-web-assistant)",
        fontSize: "15px",
        color: "#003087",
        cursor: "pointer",
        fontWeight: "700",
        // display: "inline-block"
      }}
    >
      <span
        onClick={() => {
          const chevronUp: any = document.querySelector(
            `.chevron-up-${props.targetId}`
          );
          const chevronDown: any = document.querySelector(
            `.chevron-down-${props.targetId}`
          );
          if (chevronUp) {
            chevronUp.click();
          } else if (chevronDown) {
            chevronDown.click();
          }
        }}
      >
        {props.title}
      </span>
      <CitationRenderer
        inLineCitation={true}
        citationTitle={""}
        // citationIcon={<AiReasoningCitationIcon />}
        citationComponent={
          <AiPreferenceCitationContent
            aiReason={props?.aiReason}
            targetId={props?.targetId}
          />
        }
        chevronDownComponent={
          <span
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
            id={props.targetId}
            // onClick={() => {
            //   localStorage.setItem("ai-reasoning-citation-id", props.targetId);
            // }}
            className={`chevron-down-${props.targetId}`}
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
            className={`chevron-up-${props.targetId}`}
            // onClick={() => {
            //   localStorage.removeItem("ai-reasoning-citation-id");
            // }}
          >
            <ChevronUpComponent />{" "}
          </span>
        }
        styles={{
          pillButton: {
            margin: "0px",
            marginLeft: "-8px",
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
            marginLeft: "-79px",
            marginRight: "-30px",
          },
        }}
      />
    </span>
  );
};

export default AiPreferenceCitation;
