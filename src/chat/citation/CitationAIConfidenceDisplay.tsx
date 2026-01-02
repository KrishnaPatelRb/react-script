import RelevanceScoreIcon from "./RelevanceScoreIcon";
import React from "react";
export const renderAIConfidenceDisplay = (
  relevanceScore: number | null | undefined
) => {
  console.log("relevanceScore", relevanceScore);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "row",
        gap: "0.5rem",
        padding: "0.25rem 0.75rem",
        minWidth: "9.3rem",
        color: "#247747",
        alignItems: "center",
        border: "1px solid #027A48",
        fontWeight: 500,
        borderRadius: "9999px",
        background: "#EBF7F0",
        fontSize: "13px",
      }}
    >
      <RelevanceScoreIcon size={13} />
      <span>AI Relevance: {relevanceScore}%</span>
    </div>
  );
};
