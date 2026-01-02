import React, { useEffect, useMemo, useState } from "react";
import "./chat-citation.css";
import BookCitation from "@e-llm-studio/citation/BookCitation";

const ChevronUpComponent = () => {
  return <i className="pi pi-angle-up" style={{ color: "#000" }}></i>;
};

const ChevronDownComponent = () => {
  return <i className="pi pi-angle-down" style={{ color: "#000" }}></i>;
};

// --- Global citation tracking (persistent across renders) ---
const citationIdMap = new Map();
let nextUniqueCitationId = 1;

function getUniqueCitationId(chatId: string, citationNumber: number) {
  const key = `${chatId}-${citationNumber}`;
  if (!citationIdMap.has(key)) {
    citationIdMap.set(key, nextUniqueCitationId++);
  }
  return citationIdMap.get(key);
}

const TextCitation = ({
  message,
  href = "",
  children,
  extractedCitationType,
  bookCitationTypes,
  msg,
  id,
  citationUrlParameters,
}: {
  message: string;
  href: string;
  children: React.ReactNode;
  extractedCitationType?: string;
  bookCitationTypes?: string[];
  msg: any;
  id?: string;
  citationUrlParameters: any;
}) => {
  const noCitationText =
    "Oops, the citation for this rationale is currently unavailable, we appreciate your understanding.";

  const citationDisplayTitle: any =
    typeof children === "string" && children?.split("\n")?.length > 1
      ? children.split("\n").join(" ")
      : children;

  const citationNumberValue = Number(citationUrlParameters["citationNumber"]);
  const [paragraphs, setParagraphs] = useState([noCitationText]);
  const [textToHighlight, setTextToHighlight] = useState([]);
  const [citationHeaderTitle, setCitationHeaderTitle] =
    useState("Book Manuscript");

  useEffect(() => {
    if (!message || !href || !msg?.citations) return;

    const citationRegex =
      /\[.*?\]\(\.\/[^?]+?\?(?:citationNumber=\d+&)?citation_type=[^&]+(?:&citationSource=[^)]+)?\)/gi;
    const cleanHtml = message.replace(/&amp;/g, "&");
    const allCitations = [];
    let match;
    while ((match = citationRegex.exec(cleanHtml)) !== null) {
      allCitations.push(match[0]);
    }

    const thisOccurrenceIndex = allCitations.findIndex((c) => c.includes(href));

    const extractedCitation = msg.citations?.[thisOccurrenceIndex];

    if (!extractedCitation) {
      console.warn(`No citation found for occurrence #${thisOccurrenceIndex}`);
      return;
    }

    const customMetaData = extractedCitation.customMetaData;
    if (!customMetaData) return;

    if (customMetaData["citation_title"]?.length) {
      setCitationHeaderTitle(customMetaData["citation_title"]);
    }

    if (customMetaData["content"]) {
      const content = customMetaData["content"];
      setParagraphs(Array.isArray(content) ? content : [content]);
    }

    if (customMetaData["highlighted_text"]?.length) {
      const highlight = customMetaData["highlighted_text"];
      setTextToHighlight(
        Array.isArray(highlight) ? highlight : ([highlight] as any)
      );
    }
  }, [message, href, msg]);

  const stableHighlight = useMemo(() => textToHighlight, [textToHighlight]);

  const uniqueCitationNumber = getUniqueCitationId(msg.id, citationNumberValue);

  return (
    <BookCitation
      citationNumber={uniqueCitationNumber}
      partialMatch={true}
      citationTitle={citationDisplayTitle}
      title={citationHeaderTitle}
      paragraphs={paragraphs}
      textToHighlight={stableHighlight}
      chevronUpComponent={<ChevronUpComponent />}
      chevronDownComponent={<ChevronDownComponent />}
      customStyle={{
        citationButton: {
          display: "inline-flex",
          alignItems: "center",
          fontFamily: '"Plus Jakarta Sans", sans-serif',
          backgroundColor: "transparent",
          padding: "0",
          margin: "0",
          fontSize: "16px",
          borderRadius: "9999px",
          cursor: "pointer",
          fontWeight: 700,
          color: "black",
          border: "none",
          textDecoration: "none",
          wordBreak: "break-word",
          whiteSpace: "normal",
        },
        expandedWrapper: {
          minHeight: "0px",
        },
        expandableContainer: {
          minHeight: "0px",
          width: "fit-content",
        },
        expandableContent: {
          minHeight: "0px",
          backgroundColor: "#fff",
          border: "1px solid #60A3F8",
          height: "fit-content",
          color: "white",
          padding: "0.75rem",
          borderRadius: "8px",
          boxShadow:
            "0 1.694px 6.775px 0 rgba(0, 0, 0, 0.05), " +
            "0 37.262px 40.65px -10.162px rgba(0, 0, 0, 0.15), " +
            "0 0 20.325px 3.387px rgba(0, 0, 0, 0.05)",
        },
        bookBodyContent: {
          minHeight: "0px",
        },
        relative: {
          minHeight: "0px",
        },
        bookHeader: {
          color: "#60A3F8",
          fontFamily: "Inter, sans-serif",
          margin: "0px",
        },
        customScrollbarClass: {
          maxHeight: "38rem",
        },
      }}
    />
  );
};

export default TextCitation;
