import React, { useCallback, useEffect, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import rehypeRaw from "rehype-raw";
// import { Button } from "primereact/button"
// import { useAppContext } from "../lib/context/app-context"
// import AIhead from "./../../../images/Smile-Emoji.png"
// import AIhead from "pages.svg"
import arrow from "../lib/assets/Black Nav Arrow.svg";
import workflowIcon from "../lib/assets/workflowIcon.svg";
// import thinking from "../lib/assets/ThinkingBulbIcon.gif";
import pending from "../lib/assets/pendingFullGreyIcon.svg";
import success from "../lib/assets/successFullRedIcon.svg";
import AiLogo from "../lib/assets/ai-star.svg";
import userIcon from "../lib/assets/user.svg";
// import { Link } from "gatsby"
import MinimizedThinkingSteps from "@e-llm-studio/llmstudioui";
import parseUrl from "../lib/helper/helper";
import TextCitation from "./text-citation";
import { bookCitationTypes } from "../lib/constants/constant";
import AiReasoningCitation from "./citation/AiReasoningCitation";
import { Skeleton } from "primereact/skeleton";
import Cards from "./citation/cards";
import "./chat-citation.css";
import AiPreferenceCitation from "./citation/AiPreferenceCitation";
const ChevronUpComponent = () => {
  return <i className="pi pi-angle-up" style={{ color: "#6B7280" }}></i>;
};

const ChevronDownComponent = () => {
  return <i className="pi pi-angle-down" style={{ color: "#6B7280" }}></i>;
};

export const ChatMessageContent = React.memo(
  ({ content, isSmallScreen, setUserInput, msg, index }: any) => {
    const relativePaths = (url: any) => {
      if (url.startsWith("/") && url.length > 2) {
        // console.log("Already a relative path:", url)
        return { type: "internal", link: url };
      }
      const match = url.match(/https?:\/\/(?:\w+\.)?techolution\.com(\/.*)/);
      // console.log("match", match)
      return match
        ? { link: match[1], type: "internal" }
        : { link: url, type: "external" };
    };

    const detailsComponent = useCallback(
      ({ children, open, ...props }: any) => {
        // let accordionKey = getFirstSummaryText(children)?.trim();
        // let accordionStates = useChatStore((s) => s.resAccordianState);
        return (
          <details
            {...props}
            open={props?.node?.properties?.open}
            data-accordion-id={`${props["data-accordion-id"]}_${index}`}
            className="rounded-lg bg-transparent accordion"
            onClick={(e) => {
              let accordionState: any = {};
              setTimeout(() => {
                document
                  .querySelectorAll("details[data-accordion-id]")
                  .forEach((details: any) => {
                    // const id = details.dataset.accordionId!;
                    // if (stored[id] !== undefined) {
                    //   (details as HTMLDetailsElement).open = stored[id];
                    // }
                    const id = details?.attributes["data-accordion-id"]?.value;
                    const state = details?.open;

                    accordionState[id] = state;
                  });

                sessionStorage.setItem(
                  "accordionState",
                  JSON.stringify(accordionState)
                );
              }, 300);
            }}
            // open={isOpen}
          >
            {children}
          </details>
        );
      },
      []
    );

    // Summary: codebase or default
    const summaryComponent = useCallback(
      ({ children, className, redirect, ...props }: any) => {
        const baseSummary =
          "py-2 cursor-pointer font-semibold text-[#6932E2] flex items-center justify-between gap-2 rounded-lg break-words";
        const ref = useRef<HTMLElement | null>(null);
        const [isOpen, setIsOpen] = useState(false);
        const [isRedirect, setIsRedirect] = useState("");
        const OLD_DOMAIN = "https://cluballiance.aaa.com";
        const TARGET_DOMAIN =
          "https://aaa-cluballiance-uat-git-digdev-3699-a-df5030-aaa-club-alliance.vercel.app";
        let ShouldOpenAnotherTab = true;

        useEffect(() => {
          const el = ref.current?.parentElement as HTMLDetailsElement;
          if (!el) return;
          setIsRedirect(rewriteDomain(redirect));
          const onToggle = () => {
            if (ref.current?.textContent) {
              // setResAccordianState(
              //   ref.current.textContent.trim() as string,
              //   el.open
              // );
            }
            setIsOpen(el.open);
          };
          el.addEventListener("toggle", onToggle);
          onToggle();
          return () => el.removeEventListener("toggle", onToggle);
        }, []);

        const text = React.Children.toArray(children)
          .map((c) =>
            typeof c === "string" ? c : (c as any).props?.children || ""
          )
          .join("")
          .replace(/\*\*/g, "")
          .trim();

        const rewriteDomain = (href: string) => {
          try {
            const url = new URL(href);

            // condition: rewrite only if domain matches cluballiance.aaa.com
            if (url.origin === OLD_DOMAIN) {
              ShouldOpenAnotherTab = false;
              return `${TARGET_DOMAIN}${url.pathname}${url.search}${url.hash}`;
            }

            // otherwise return original
            return href;
          } catch {
            return href;
          }
        };

        return (
          <summary ref={ref} {...props} className={"accordion-summary"}>
            <span className="truncate">{text}</span>
            <span className="flex items-center">
              {isRedirect && (
                // <span
                //   onClick={(e) => {
                //     e.stopPropagation(); // prevent parent click
                //     e.preventDefault(); // prevent <details> toggle
                //     // handleRedirectClick({
                //     //   id: isRedirect,
                //     //   text: text,
                //     // });
                //   }}
                //   className="cursor-pointer"
                // >
                //   <i className="pi pi-external-link" />
                // </span>
                <a
                  href={isRedirect}
                  target={"_self"}
                  rel="noopener noreferrer"
                  style={{
                    marginLeft: "5px",
                    marginRight: "3px",
                    color: "#DA291C",
                  }}
                >
                  <i
                    style={{ fontSize: "16px" }}
                    className="pi pi-external-link text-sm"
                  />
                </a>
              )}
              {isOpen ? <ChevronUpComponent /> : <ChevronDownComponent />}
            </span>
          </summary>
        );
      },
      []
    );

    const test = [
      {
        ai_preference_index: 7,
        benefits:
          "-  Comprehensive roadside assistance and travel benefits\n - Towing services with extended mileage options\n - <mark>Premier membership includes home lockout services.</mark>\n - Travel insurance coverage for international trips\n - Complimentary passport photos at AAA Stores\n - Identity theft monitoring with $10,000 coverage\n - Legal defense reimbursement up to $1,000 for traffic charges",
        your_preference:
          '- tell me about "Home Lockout Services"\n - tell me about "Towing Services"\n - Lockout: <mark>"Both Vehicle & Home"</mark>',
        label: "Premier Membership",
      },
    ];

    const handleMultipleButtonClick = (
      text: string,
      isSelectedText: boolean
    ) => {
      const inputValue = document.querySelector(
        "#techo-cw-web-assistant-input"
      )?.textContent;
      let items = inputValue ? inputValue.split(", ").filter(Boolean) : [];

      if (items.includes(text)) {
        // Remove the text
        items = items.filter((item) => item !== text);
      } else {
        // Add the text
        items.push(text);
      }

      setUserInput(items.join(", "));
    };

    return (
      <>
        <ReactMarkdown
          rehypePlugins={[rehypeRaw]}
          components={
            {
              // img: props => (
              //   <Image
              //     id={props.src}
              //     src={props.src}
              //     alt={props.alt}
              //     preview={true}
              //   />
              // ),
              color: ({ node, ...props }: any) => (
                <span
                  style={{
                    color: "#1E1E1E",
                    fontWeight: "550",
                    fontSize: "16px",
                  }}
                >
                  {props.children}
                </span>
              ),
              details: detailsComponent,

              // Summary: codebase or default
              summary: summaryComponent,
              a: ({ node, ...props }: any) => {
                let testLink = relativePaths(props.href);
                // if (testLink.type === "internal") {
                //   if (!isSmallScreen)
                //     return (
                //       <span>
                //         <a
                //           {...props}
                //           target="_self"
                //           href={testLink.link}
                //           rel="noopener noreferrer"
                //           style={{ color: "#003087", fontWeight: 700 }}
                //         />
                //         <i
                //           className="pi pi-user"
                //           style={{ marginLeft: "5px", color: "#003087" }}
                //         />
                //       </span>
                //     );
                //   else return <a {...props} href={testLink.link} />;
                // } else
                //   return (
                //     <span>
                //       <a
                //         {...props}
                //         target="_self"
                //         href={testLink.link}
                //         rel="noopener noreferrer"
                //         style={{ color: "#003087", fontWeight: 700 }}
                //       />
                //       <a
                //         href={testLink.link}
                //         target="_self"
                //         rel="noopener noreferrer"
                //         style={{ marginLeft: "10px", color: "#003087" }}
                //       >
                //         <i className="pi pi-external-link" />
                //       </a>
                //     </span>
                //   );
                let isAbsoluteUrl = false;
                try {
                  isAbsoluteUrl = new URL(props.href || "").protocol.startsWith(
                    "http"
                  );
                } catch {
                  isAbsoluteUrl = false;
                }

                if (isAbsoluteUrl) {
                  const OLD_DOMAIN = "https://cluballiance.aaa.com";
                  const TARGET_DOMAIN =
                    "https://aaa-cluballiance-uat-git-digdev-3699-a-df5030-aaa-club-alliance.vercel.app";
                  let ShouldOpenAnotherTab = true;
                  const rewriteDomain = (href: string) => {
                    try {
                      const url = new URL(href);

                      // condition: rewrite only if domain matches cluballiance.aaa.com
                      if (url.origin === OLD_DOMAIN) {
                        ShouldOpenAnotherTab = false;
                        return `${TARGET_DOMAIN}${url.pathname}${url.search}${url.hash}`;
                      }

                      // otherwise return original
                      return href;
                    } catch {
                      return href;
                    }
                  };

                  const finalHref = rewriteDomain(props.href);

                  const keywords = ["classic", "premier", "plus"];
                  const cardData = msg?.citations?.find(
                    (item: any) =>
                      item?.customMetaData?.link === props?.href &&
                      keywords.some((key) =>
                        props?.children?.toLowerCase().includes(key)
                      )
                  );

                  console.log(
                    cardData?.customMetaData,
                    "cardData?.customMetaData"
                  );

                  // if (cardData?.customMetaData) {

                  //   return (
                  //     <Cards
                  //       title={props?.children}
                  //       content={cardData?.customMetaData}
                  //       finalHref={finalHref}
                  //       ShouldOpenAnotherTab={ShouldOpenAnotherTab}
                  //     />
                  //   );
                  // }

                  return (
                    <span>
                      <a
                        {...props}
                        target={ShouldOpenAnotherTab ? "_blank" : "_self"}
                        href={finalHref}
                        rel="noopener noreferrer"
                        style={{ color: "#003087", fontWeight: 700 }}
                      />
                      <a
                        href={finalHref}
                        target={ShouldOpenAnotherTab ? "_blank" : "_self"}
                        rel="noopener noreferrer"
                        style={{
                          marginLeft: "5px",
                          marginRight: "3px",
                          color: "#003087",
                        }}
                      >
                        <i className="pi pi-external-link text-sm" />
                      </a>
                    </span>
                  );
                }

                // book genie citation logic start

                // const { id, params }: any = parseUrl(props.href ?? "");
                // const extractedCitationType: string = params["citation_type"];
                // if (bookCitationTypes.includes(extractedCitationType)) {
                //   return (
                //     <TextCitation
                //       href={props.href ?? ""}
                //       children={props.children}
                //       message={content}
                //       msg={msg}
                //       id={id}
                //       extractedCitationType={extractedCitationType}
                //       citationUrlParameters={params}
                //       bookCitationTypes={bookCitationTypes}
                //     />
                //   );
                // }

                // book genie citation logic end

                // userstody citation logic start
                // const citationId = `${props?.href}`;
                // console.log("citationId", citationId);
                // const citationType = citationId.split("_")?.[1];
                // const citationNo = citationId.split("_")?.[2];

                const [route, queryString] = props?.href.split("?");

                const params = new URLSearchParams(queryString);

                const citationType = params.get("citation_type");
                const citationNo = params.get("citation_number");

                // const aiReasoning = [
                //   {
                //     citation_number: 1,
                //     title: "AI Reasoning (Source: page_section)",
                //     url: "https://cluballiance.aaa.com/about#header",
                //     description:
                //       'The user asked for general information about AAA. I synthesized information from the provided context, highlighting key offerings like roadside assistance, travel services, insurance, and discounts, and mentioned the variability of benefits and pricing by location. This aligns with the "About AAA" and "AAA Membership" sections in the context. I also included a friendly follow-up question.',
                //     metadata: {
                //       page_index: null,
                //       display_url: null,
                //       display_name: null,
                //     },
                //     customMetaData: {
                //       citation_id: "84f70383-6dac-4a8a-9f79-464b742022a5",
                //       citation_type: "page_section",
                //       gap:"1. The specific weighting or scoring model for the evaluation criteria is not defined.\n 2. The evaluation criteria are not specific enough to provide a clear understanding of the user's needs.\n 3. The evaluation criteria are not consistent with the user's expectations.",
                //       reason:
                //         'The user asked for general information about AAA. I synthesized information from the provided context, highlighting key offerings like roadside assistance, travel services, insurance, and discounts, and mentioned the variability of benefits and pricing by location. This aligns with the "About AAA" and "AAA Membership" sections in the context. I also included a friendly follow-up question.',
                //       link: "https://cluballiance.aaa.com/about#header",
                //       relevance_score: 0.7107958205959762,
                //     },
                //   },
                // ];

                //console.log("citationType", citationType);

                if (citationType === "source") {
                  const aiReason = msg?.citations?.find(
                    (item: any) => item.citation_number === Number(citationNo)
                  );
                  if (aiReason) {
                    return (
                      <AiReasoningCitation
                        title={""}
                        aiReason={aiReason as any}
                        targetId={"source" + index + "-" + citationNo}
                      />
                    );
                  } else {
                    return (
                      <span style={{ display: "inline-flex" }}>
                        <Skeleton
                          width="4.5rem"
                          height="12px"
                          style={{ background: "lightgrey" }}
                        ></Skeleton>
                      </span>
                    );
                  }
                } 

                if(citationType === "recommend") {
                  

                  const aiReason = msg?.citations?.find(
                    (item: any) => item.citation_number === Number(citationNo)
                  );
                  if (aiReason && aiReason?.customMetaData?.your_preference) {
                    return (
                    <AiPreferenceCitation
                      title={props?.children}
                      aiReason={aiReason as any}
                      targetId={"source" + index + "-" + citationNo}
                    />
                  );
                  } else {
                    return (
                      <span style={{ display: "inline-flex" }}>
                        <Skeleton
                          width="4.5rem"
                          height="12px"
                          style={{ background: "lightgrey" }}
                        ></Skeleton>
                      </span>
                    );
                  }
                }

                // else {
                //   return (
                //     <LinkWithCitation
                //       href={href ?? ""}
                //       children={children}
                //       message={message}
                //       msg={msg}
                //       selectedAnalysisSource={selectedAnalysisSource}
                //     />
                //   );
                // }
              },
              ul: ({ node, ...props }: any) => (
                <ul
                  style={{
                    listStyleType: "disc",
                    marginLeft: "30px",
                  }}
                  {...props}
                >
                  {props?.children}
                </ul>
              ),
              ol: ({ node, ...props }: any) => (
                <ol
                  style={{
                    listStyleType: "decimal",
                    marginLeft: "30px",
                  }}
                  {...props}
                >
                  {props?.children}
                </ol>
              ),

              // ol: ({ node, ...props }: any) => (
              //   <ol
              //     style={{
              //       listStyleType: "decimal",
              //       marginLeft: "1.5rem",
              //       paddingLeft: "1.5rem",
              //     }}
              //     {...props}
              //   />
              // ),
              //     li: ({ node, ...props }: any) => (
              //       console.log("props", props.children),
              //       <li
              //         style={{
              //           listStyleType: "disc",
              //         }}
              //         {...props}
              //       >
              //         <ReactMarkdown
              // rehypePlugins={[rehypeRaw]}

              // components={{

              // }}>{props?.children[2]}</ReactMarkdown>

              //       </li>
              //     ),

              button: ({ node, ...props }: any) => (
                <button
                  {...props}
                  className="chat-button"
                  onClick={() => setUserInput(props.children)}
                >
                  {props.children}
                </button>
              ),
              answerexample: ({ node, ...props }: any) => {
                const [isSelected, setIsSelected] = useState(false);
                return (
                  <span
                    className={
                      isSelected
                        ? "sugesstion-button-selected"
                        : "sugesstion-button"
                    }
                    onClick={() => {
                      if (!isSelected) {
                        setUserInput(props.children);
                        setIsSelected((prevIsSelected) => !prevIsSelected);
                        setTimeout(() => {
                          (
                            document.querySelector(
                              "#techo-cw-web-assistant-send-button"
                            ) as any
                          )?.click();
                        }, 1000);
                      } else {
                        setIsSelected((prevIsSelected) => !prevIsSelected);
                      }
                    }}
                    style={{
                      position: "relative",
                      fontSize: "0.875rem",
                      paddingLeft: "12px",
                      paddingRight: "12px",
                      paddingTop: "6px",
                      paddingBottom: "6px",
                      display: "inline-block",
                      alignItems: "center",
                      fontWeight: 500,
                      borderRadius: "8px",
                      transform: "none",
                      userSelect: "none",
                      border: "1px solid #222",
                      backdropFilter: "blur(4px)",
                      marginTop: "10px",
                      cursor: "pointer",
                      width: "fit-content",
                      // marginBottom: "5px",
                      ...(isSelected
                        ? {
                            background:
                              "linear-gradient(to right, #ECFDF5, #D1FAE5)",
                            color: "#047857",
                            border: "1px solid #047857",
                            boxShadow: "inset 0 2px 4px rgba(0,0,0,0.05)",
                            transform: "scale(0.98)",
                            opacity: 0.8,
                            // marginLeft: "-3px",
                          }
                        : {}),
                    }}
                  >
                    {/* Subtle Glow Layer */}
                    <div
                      style={{
                        position: "absolute",
                        inset: 0,
                        borderRadius: "8px",
                        transition: "all 300ms",
                        // ...(isSelected ? {
                        //   boxShadow: "0 0 10px rgba(16,185,129,0.5)",
                        // } : {}),
                        // ❌ no group-hover effect possible
                      }}
                    />

                    <div
                      style={{
                        display: "ruby",
                        alignItems: "center",
                        // justifyContent: "flex-start",
                      }}
                    >
                      {/* Checkmark icon */}
                      {isSelected ? (
                        <svg
                          style={{
                            width: "14px",
                            height: "14px",
                            marginRight: "8px",
                            color: "#059669",
                          }}
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                      ) : (
                        ""
                      )}

                      {/* Label text */}
                      <span
                        style={{
                          position: "relative",
                          zIndex: 10,
                          fontWeight: 500,
                          letterSpacing: "-0.01em",
                        }}
                      >
                        {props.children}
                      </span>
                    </div>
                  </span>
                );
              },
            } as any
          }
        >
          {content.replace(/^\s*-\s+/gm, "- ")}
        </ReactMarkdown>
        <div className="my-2">
          {/* {msg?.citations?.length > 0 && (
        <AiReasoningCitation
        title={"Cognitive Reasoning AI"}
        aiReason={msg?.citations[0] as any}
      />
      )} */}
          {/* {true && (
        <AiReasoningCitation
        title={"Cognitive Reasoning AI"}
        aiReason={test[0] as any}
      />
      )} */}
        </div>
      </>
    );
  }
);

const ChatMessages = ({
  // scrollContainerRef,
  // lastPairRef,
  messageRefs,
  messageRef,
  idx,
  message,
  messageLoading,
  isStreaming,
  chatSettings,
  // showWaitingMessage,
  responseHadLessConfidanceScore,
  expertAnswerIds,
  // welcomeMsg,
  // groupedMessages,
  truncateMessage,
  setReplyMessage,
  setIsStreaming,
  openAccordions,
  setOpenAccordions,
  setUserInput,
  isLiveChat,
  index,
}: any) => {
  const [userToggle, setUserToggled] = useState();

  const [msgHadLessConfidenceScore, setMsgHadLessConfidenceScore] = useState(
    responseHadLessConfidanceScore
  );

  const [workflowStreaming2, setWorkflowStreaming2] = useState(
    message.isEnd ? false : true
  );

  useEffect(() => {
    setMsgHadLessConfidenceScore(responseHadLessConfidanceScore);
  }, [responseHadLessConfidanceScore]);

  useEffect(() => {
    if (msgHadLessConfidenceScore) {
      const timeoutLimit = 8000;
      // parseInt(process.env.COPILOT_TIMEOUT ?? "80") * 1000 ?? 80000
      const timer = setTimeout(() => {
        setMsgHadLessConfidenceScore(false);
      }, timeoutLimit);

      return () => clearTimeout(timer);
    }
  }, [msgHadLessConfidenceScore]);
  // console.log({
  //   "is assistant:": message.role,
  //   "is end:": workflowStreaming2,
  // })
  // console.log("workflowStreaming2:", message.isEnd)
  useEffect(() => {
    setWorkflowStreaming2(message.isEnd ? false : true);
  }, [message.isEnd]);

  const formatToLocal12HourTime = (dateString: string) => {
    const date: any = new Date(dateString);
    if (isNaN(date)) return "-"; // handle invalid dates gracefully

    const formatted = date.toLocaleTimeString("en-US", {
      hour12: true,
      hour: "numeric",
      minute: "2-digit",
    });

    return formatted.replace(/am|pm/, (match: any) => match.toUpperCase());
  };
  return (
    <div
      key={idx}
      ref={messageRef} // Use the local ref here
      className="message-row-container"
    >
      {message?.role === "user" ? (
        <div
          style={{
            display: "flex",
            justifyContent: "flex-end",
          }}
        >
          <div
            className={`message-row ${message?.role} ${"timai"} ${
              message?.role !== "user"
                ? msgHadLessConfidenceScore //lowConfidenceScoreIds?.includes(message?.requestId)
                  ? "copilot-under-review-message"
                  : expertAnswerIds?.includes(message?.requestId)
                  ? "copilot-after-review-message"
                  : "copilot-review-message"
                : "copilot-review-message"
            }`}
            // ref={el => (messageRefs.current[idx] = el)}
          >
            <div className="message-sender">
              {message?.role === "user" ? (
                <img
                  src={userIcon}
                  style={{
                    height: "20px",
                    width: "20px",
                    background: "#003087",
                    padding: "2px",
                    marginTop: "3px",
                  }}
                  alt="bot-icon"
                />
              ) : (
                <img src={AiLogo} alt="bot-icon" />
              )}
              {/* <span>
          {message?.role === "user"
              ? "You"
              : "Van AI"
            }
        </span> */}
            </div>

            {/* Reply Message */}
            <div
              className={`message ${
                message?.role === "user" ? "user-message" : "chatbot-message"
              }`}
            >
              <span className="message-text">
                {
                  <ChatMessageContent
                    // content={message.content?.replace(message?.replyMessage, "")}
                    content={
                      !msgHadLessConfidenceScore
                        ? message?.content?.replace(
                            `<p style=\"font-size: 0.8rem; font-family: ui-sans-serif, system-ui, sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji', 'Segoe UI Symbol', 'Noto Color Emoji';\"><b>Note: The current response is below the confidence threshold. Please use the information carefully.</b></p>`,
                            ""
                          )
                        : message?.content
                    }
                    isSmallScreen={window.innerWidth < 1050 ? true : false}
                    setUserInput={setUserInput}
                    msg={message}
                    index={index}
                  />
                }
              </span>

              {/* {message?.role !== "user" && chatSettings.isStreamResponseOn ? (
          <Button
            title="click to reply for this message"
            disabled={messageLoading || isStreaming}
            icon="pi pi-reply"
            onClick={() => setReplyMessage(message.content)}
            className="message-reply-button"
          />
        ) : (
          ""
        )} */}
            </div>
          </div>
        </div>
      ) : (
        <div
          className={`message-row ${message?.role} ${"timai"} ${
            message?.role !== "user"
              ? msgHadLessConfidenceScore //lowConfidenceScoreIds?.includes(message?.requestId)
                ? "copilot-under-review-message"
                : expertAnswerIds?.includes(message?.requestId)
                ? "copilot-after-review-message"
                : "copilot-review-message"
              : "copilot-review-message"
          }`}
          // ref={el => (messageRefs.current[idx] = el)}
        >
          <div className="message-sender">
            {message?.role === "user" ? (
              <img
                src={userIcon}
                style={{
                  height: "20px",
                  width: "20px",
                  background: "#003087",
                  padding: "2px",
                  marginTop: "3px",
                }}
                alt="bot-icon"
              />
            ) : (
              <img src={AiLogo} alt="bot-icon" />
            )}
            {/* <span>
          {message?.role === "user"
              ? "You"
              : "Van AI"
            }
        </span> */}
          </div>

          {/* Reply Message */}
          <div
            className={`message ${
              message?.role === "user" ? "user-message" : "chatbot-message"
            }`}
          >
            {message?.role !== "user" &&
            (expertAnswerIds?.includes(message?.requestId) ||
              msgHadLessConfidenceScore) ? (
              //lowConfidenceScoreIds?.includes(message?.requestId)) ? (
              <div
                className={`copilot-review-label ${
                  msgHadLessConfidenceScore //lowConfidenceScoreIds?.includes(message?.requestId)
                    ? "copilot-under-review-label"
                    : "copilot-after-review-label"
                }`}
              >
                {/* <span className="pi pi-circle-fill blink"></span> */}
                {/* <span>
              {msgHadLessConfidenceScore //lowConfidenceScoreIds?.includes(message?.requestId)
                ? "Expert reviewing"
                : "Expert responded"}
            </span> */}
              </div>
            ) : (
              ""
            )}
            {
              // message.isAgent !== true &&
              message.content === "" && message.role === "assistant" && (
                <p style={{ paddingTop: "1px", paddingBottom: "1px" }}>
                  Okay, got it. Let me take a moment to work on this and I’ll
                  get back to you shortly.
                </p>
              )
            }
            {/* {message.role === "assistant" &&
              message?.assistantObject?.orchestratorAndAgentsMessages &&
              message?.assistantObject?.orchestratorAndAgentsMessages?.length >
                0 && (
                <div
                  style={{
                    marginBottom: "24px",
                  }}
                >
                  <MinimizedThinkingSteps
                    orchestratorAndAgentsMessages={
                      message?.assistantObject?.orchestratorAndAgentsMessages
                    }
                    isStreaming={workflowStreaming2}
                    setIsStreaming={setWorkflowStreaming2}
                    setUserToggled={setUserToggled}
                    openAccordions={openAccordions}
                    setOpenAccordions={setOpenAccordions}
                    thinkingBulbIcon={pending}
                    completeIcon={success}
                    arrowDownIcon={arrow}
                    arrowIconStyle={{ width: "14px", height: "6px" }}
                    workFlowIcon={workflowIcon}
                    containerClassName="chat-accordion-container"
                    headerText="Watch me work"
                    headerClassName="header"
                    headerMessageStyle={{ color: "#222", fontWeight: "500" }}
                  />
                </div>
              )} */}
            <span className="message-text">
              {message.replyMessage && (
                <div
                  className="reply-message-container"
                  style={{
                    width: "100%",
                    marginLeft: "0px",
                    marginRight: "0px",
                  }}
                >
                  <div className="reply-message-header">
                    <span className="">Replied to Techoversity - AI</span>
                  </div>
                  <p className="reply-message">
                    {truncateMessage(message?.replyMessage, 50)}
                  </p>
                </div>
              )}
              {message.reply && (
                <div
                  className="reply-message-container"
                  style={{
                    width: "100%",
                    marginLeft: "0px",
                    marginRight: "0px",
                  }}
                >
                  <div className="reply-message-header">
                    <span className="">Replied to Techoversity - AI</span>
                  </div>
                  <p className="reply-message">
                    {truncateMessage(message?.reply, 50)}
                  </p>
                </div>
              )}
              {
                <ChatMessageContent
                  // content={message.content?.replace(message?.replyMessage, "")}
                  content={
                    !msgHadLessConfidenceScore
                      ? message?.content?.replace(
                          `<p style=\"font-size: 0.8rem; font-family: ui-sans-serif, system-ui, sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji', 'Segoe UI Symbol', 'Noto Color Emoji';\"><b>Note: The current response is below the confidence threshold. Please use the information carefully.</b></p>`,
                          ""
                        )
                      : message?.content
                  }
                  isSmallScreen={window.innerWidth < 1050 ? true : false}
                  setUserInput={setUserInput}
                  msg={message}
                  index={index}
                />
              }
            </span>

            {/* {message?.role !== "user" && chatSettings.isStreamResponseOn ? (
          <Button
            title="click to reply for this message"
            disabled={messageLoading || isStreaming}
            icon="pi pi-reply"
            onClick={() => setReplyMessage(message.content)}
            className="message-reply-button"
          />
        ) : (
          ""
        )} */}
          </div>
        </div>
      )}

      <div
        className={`time ${
          message?.role !== "user" ? "assistant-time" : "user-time"
        }`}
      >
        {formatToLocal12HourTime(message?.time) ?? ""}
      </div>
    </div>
  );
};

export default ChatMessages;
