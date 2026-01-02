//   import AiReasoningCitationIcon from "../icons/AiReasoningIcon";
//   import RelevanceScoreIcon from "../../DocumentCitation/assets/RelevanceScoreIcon";

import React, { useEffect, useState } from "react";
//   import AiReasoningCitationPreview from "./AiReasoningCitationPreview";
//   import { renderAIConfidenceDisplay } from "@/RemoteWrappers/UserStoryGenerationWrapper/shared/components/CitationAIConfidenceDisplay";
import AiReasoningCitationIcon from "./AiReasoningIcon";
import AiReasonAccordion from "./AIReasonAccordion";
import ReasoningBulbIcon from "./ReasoningBulbIcon";
import { AiReasonMarkdownWrapper } from "./AiReasonMarkdownWrapper";
import AiGapIcon from "./AiGapIcon";

import "./AiPreferenceCitationContent.css";
import { renderAIConfidenceDisplay } from "./CitationAIConfidenceDisplay";
import Logo from "../../lib/assets/client-logo-black.svg";
import LogoWhite from "../../lib/assets/client-logo-white.svg";
import LogoRed from "../../lib/assets/client-logo-red.svg";
import EagleLogo from "../../lib/assets/eagle-icon.svg";
import BuckyLogo from "../../lib/assets/Buckeyes-icon.svg";
import CommandarLogo from "../../lib/assets/commandar-icon.svg";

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

const headingTitle: any = {
  classic: "Classic Membership",
  plus: "Plus Membership",
  premier: "Premier Membership",
};

const headerBackground: any = {
  classic:
    "linear-gradient(105deg, #F7F7F7 0%, #F8F7F7 24.48%, #F6F6F6 39.27%, #E9E9E9 73.94%, #F6F6F6 97.91%)",
  plus: "linear-gradient(105deg, #E9C884 0%, #D1A751 24.48%, #E0B661 39.27%, #D9AF5A 71.9%, #DEBD7B 97.91%)",
  premier:
    "linear-gradient(105deg, #FDFDFD 0%, #CCC 24.48%, #D5D5D5 39.27%, #C0C0C0 73.94%, #E5E5E5 97.91%), linear-gradient(105deg, #BA0C2F 0%, #990A2E 24.48%, #BA0C2F 39.27%, #C11237 71.9%, #BA0C2F 97.91%)",
};

const AiPreferenceCitationContent = ({ aiReason, targetId }: IProps) => {
  const [openCitationType, setOpenCitationType] =
    useState<CitationSelectionState>("noCitation");
  const [openCitationDetails, setOpenCitationDetails] = useState<any>(null);
  const [plan, setPlan] = useState<string>("");

  useEffect(() => {
    const keywords: string[] = ["classic", "plus", "premier"];
    if (
      aiReason?.customMetaData?.label?.toLocaleLowerCase()?.includes(keywords[0]?.toLocaleLowerCase() || "")
    ) {
      setPlan(keywords[0] || "");
    } else if (
      aiReason?.customMetaData?.label?.toLocaleLowerCase()?.includes(keywords[1]?.toLocaleLowerCase() || "")
    ) {
      setPlan(keywords[1] || "");
    } else if (
      aiReason?.customMetaData?.label?.toLocaleLowerCase()?.includes(keywords[2]?.toLocaleLowerCase() || "")
    ) {
      setPlan(keywords[2] || "");
    }
  }, [aiReason?.customMetaData?.label]);

  const handleCloseCitationPreview = () => {
    setOpenCitationType("noCitation");
    setOpenCitationDetails(null);
  };

  const getLogo = () => {
    if (plan === "classic") {
      return LogoRed;
    }
    return Logo;
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        border: "1px solid #003087",
        borderRadius: "12px",
      }}
      className="preference-card"
    >
      {/* <div
        style={{
          display: "flex",
          flexDirection: "row",
        }}
      >
        <span className="ai-preference-header-left">
          <div
            style={{
              background: `${headerBackground[plan]}`,
            }}
            className="heading"
          >
            <div className="name-and-price">
              <div className="title" style={{ color: `${"#003087"}` }}>
                {headingTitle[plan]}
              </div>
            </div>

            <span
              style={{ display: "flex", alignItems: "center", gap: "10px" }}
            >
              <img
                className="aaa-logo"
                src={getLogo()}
                alt="Logo"
                style={{ marginBottom: 0 }}
              />
            </span>
          </div>
        </span>

        <span className="ai-preference-header-right">
          <div
            style={{
              background: `${headerBackground[plan]}`,
            }}
            className="heading pref-heading"
          >
            <div className="name-and-price">
              <div className="title" style={{ color: `${"#003087"}` }}>
                Your preference
              </div>
            </div>
          </div>
        </span>
      </div>

      <div
        style={{
          display: "flex",
        }}
      >
        <span className="ai-preference-content-left">
          <div
            style={{
              marginLeft: "10px",
              marginBottom: "5px",
              color: "#003087",
            }}
          >
            <span>Membership Benefits</span>{" "}
            <i className="pi pi-info-circle"></i>
          </div>
          <AiReasonMarkdownWrapper
            message={aiReason.benefits}
            renderCitation={true}
            targetId={targetId}
          />
        </span>
        <span className="ai-preference-content-right">
          <AiReasonMarkdownWrapper
            message={aiReason.your_preference}
            renderCitation={true}
            targetId={targetId}
          />
        </span>
      </div> */}
      <div className="wrapper">
        {/* Right Card */}
        <div className="card right-card">
          <div className="ad-summary">
            {/* <div className="ad-title">Membership Summary</div> */}
            <div className="ad-name">{headingTitle[plan]}</div>
          </div>

          {/* <div className="details-grid">
            <div>
              <label>ORDER DATE</label>
              <div className="value">1/3/2026</div>
            </div>

            <div className="priority">
              <label>PRIORITY CODE</label>
              <div className="priority-badge">SPEC</div>
            </div>

            <div>
              <label>INV. CODE</label>
              <div className="value">M-F 6a-10a Live Read</div>
            </div>

            <div>
              <label>BREAK CODE</label>
              <div className="value">CM</div>
            </div>

            <div>
              <label>DURATION</label>
              <div className="value">60 sec</div>
            </div>

            <div>
              <label>REVENUE</label>
              <div className="value">$100</div>
            </div>
          </div> */}
          <div
            style={{
              borderBottom: "1px solid #003087",
              paddingBottom: "10px",
              marginBottom: "10px",
            }}
            className="ad-title"
          >
            Membership Benefits
          </div>
          <AiReasonMarkdownWrapper
            message={aiReason?.customMetaData?.benefits}
            renderCitation={true}
            targetId={targetId}
            scrollToMark
          />
        </div>
        {/* Left Card */}
        <div className="card left-card">
          <div className="ad-summary">
            <div className="ad-name">Your Preference</div>
            {/* <div className="ad-name">{headingTitle[plan]}</div> */}
          </div>
          <div
            style={{
              borderBottom: "1px solid #003087",
              paddingBottom: "10px",
              marginBottom: "10px",
            }}
            className="ad-title"
          >
            What you're looking for
          </div>
          <AiReasonMarkdownWrapper
            message={aiReason?.customMetaData?.your_preference}
            renderCitation={true}
            targetId={targetId}
            scrollToMark
          />
          {/* <ol className="rules">
            <li>
              <strong>HR1:</strong> Ads should be placed in segments with
              matching Break Code
            </li>
            <li>
              <strong>HR2:</strong> Ads should only be placed as per its
              Inventory Code
            </li>
          </ol>

          <div className="category">
            <strong>Category:</strong> Primary Factors
          </div>

          <ol className="rules">
            <li>
              <strong>PF1:</strong>{" "}
              <span className="highlight">
                Place ads based on Priority code order
              </span>
            </li>
            <li>
              <strong>PF2:</strong> Maximize Revenue
            </li>
            <li>
              <strong>PF3:</strong> Preference to be given to place the narrower
              time window ads first
            </li>
            <li>
              <strong>PF4:</strong> Preference to expiring ads
            </li>
          </ol>

          <div className="category">
            <strong>Category:</strong> Secondary Factors
          </div> */}
        </div>
      </div>
    </div>
  );
};

export default AiPreferenceCitationContent;
