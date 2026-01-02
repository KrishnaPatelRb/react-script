//   import AiReasoningCitationIcon from "../icons/AiReasoningIcon";
//   import RelevanceScoreIcon from "../../DocumentCitation/assets/RelevanceScoreIcon";

import React, { useState } from "react";
//   import AiReasoningCitationPreview from "./AiReasoningCitationPreview";
//   import { renderAIConfidenceDisplay } from "@/RemoteWrappers/UserStoryGenerationWrapper/shared/components/CitationAIConfidenceDisplay";
import AiReasoningCitationIcon from "./AiReasoningIcon";
import AiReasonAccordion from "./AIReasonAccordion";
import ReasoningBulbIcon from "./ReasoningBulbIcon";
import { AiReasonMarkdownWrapper } from "./AiReasonMarkdownWrapper";
import AiGapIcon from "./AiGapIcon";

import "./AiReasoningCitationContent.css";
import { renderAIConfidenceDisplay } from "./CitationAIConfidenceDisplay";

interface IProps {
  aiReason: any;
  targetId: string;
}

type CitationSelectionState =
  | "document"
  | "stormee"
  | "rca"
  | "image"
  | "file"
  | "searchwave"
  | "noCitation";

type TAIReasoning = {
  id: number;
  reason: string;
  gap: string;
  relevance_score?: number;
};

const AiReasoningCitationContent = ({ aiReason, targetId }: IProps) => {
  const [openCitationType, setOpenCitationType] =
    useState<CitationSelectionState>("noCitation");
  const [openCitationDetails, setOpenCitationDetails] = useState<any>(null);

  const handleCloseCitationPreview = () => {
    setOpenCitationType("noCitation");
    setOpenCitationDetails(null);
  };

  console.log("aiReason", aiReason);

  return (
    <div className="ai-reasoning-container">
      <div className="ai-reasoning-body">
        <div
          className={`ai-left-section ${
            openCitationType !== "noCitation" && openCitationDetails !== null
              ? "shrink"
              : ""
          }`}
        >
          <AiReasonAccordion
            icon={
              <div className="ai-reasoning-icon-wrapper">
                <ReasoningBulbIcon />
              </div>
            }
            title={"Reasoning"}
            subTitle={"Why is this suggested?"}
            content={
              <AiReasonMarkdownWrapper
                message={aiReason.customMetaData.reason}
                customMetaData={aiReason.customMetaData}
                renderCitation={true}
                targetId={targetId}
                //   setOpenCitationType={setOpenCitationType}
                //   setOpenCitationDetails={setOpenCitationDetails}
              />
            }
          />

          {aiReason?.customMetaData?.gap !== "No gap identified" && (
            <AiReasonAccordion
            icon={
              <div className="ai-reasoning-icon-wrapper">
                <AiGapIcon />
              </div>
            }
            title={"Gap"}
            subTitle={"What's Missing or Unclear"}
            content={
              <AiReasonMarkdownWrapper
                message={aiReason.customMetaData.gap}
                targetId={targetId}
                //   setOpenCitationType={setOpenCitationType}
                //   setOpenCitationDetails={setOpenCitationDetails}
              />
            }
          />
          )}

          

          {/* <AiReasonAccordion
            icon={
              <div className="ai-reasoning-icon-wrapper">
                <AiGapIcon />
              </div>
            }
            title={"Source"}
            subTitle={"Reference Metadata"}
            content={
              <AiReasonMarkdownWrapper
                message={`Citation Id - ${aiReason?.customMetaData?.citation_id}\n
Citation Type - ${aiReason?.customMetaData?.citation_type}\n
Relevance score - ${aiReason?.customMetaData?.relevance_score}`}
                //   setOpenCitationType={setOpenCitationType}
                //   setOpenCitationDetails={setOpenCitationDetails}
              />
            }
          /> */}
        </div>
        {/* {openCitationType !== "noCitation" && openCitationDetails !== null && (
            <AiReasoningCitationPreview 
              openCitationType={openCitationType}
              openCitationDetails={openCitationDetails}
              handleCloseCitationPreview={handleCloseCitationPreview}
            />
          )} */}
      </div>
      <div className="ai-reasoning-header">
        <div className="ai-reasoning-header-left">
          <AiReasoningCitationIcon />
          <p style={{ color: "#003087" }}>Cognitive Decisioning AI</p>
        </div>
        {!isNaN(aiReason?.customMetaData?.relevance_score) &&
          renderAIConfidenceDisplay(
            aiReason?.customMetaData?.relevance_score < 1
              ? (aiReason?.customMetaData?.relevance_score * 100).toFixed(0)
              : aiReason?.customMetaData?.relevance_score
          )}
      </div>
    </div>
  );
};

export default AiReasoningCitationContent;
