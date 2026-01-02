import CitationRenderer from "@e-llm-studio/citation/CitationRenderer";
import { OverlayPanel } from "primereact/overlaypanel";
import { Tooltip } from "primereact/tooltip";
import React, { useEffect, useMemo, useRef } from "react";
import ReactMarkdown from "react-markdown";
import rehypeRaw from "rehype-raw";
import AiReasoningCitationIcon from "./AiReasoningIcon";
// const DocumentCitation = lazy(() => import('../../DocumentCitation/DocumentCitation'));
// const WaveFromCitation = lazy(() => import('../../SearchWaveForm/SearchwavefromCitation'));
// const ImageCitation = lazy(() => import('../../ImageCitation/ImageCitation'));
// import { Info } from 'lucide-react';
// import { Tooltip } from '@mui/material';
// import StormeeCitation from '../../StormeeCitation/StormeeCitation';
// import useProjectDetails from '../../../shared/hooks/useProjectDetails';
// import RcaCitation from '../../RcaCitation/RcaCitation';
// import WebCitation from '../../WebCitations/WebCitation';
// import { useUserStoryGenerationContext } from '@/RemoteWrappers/UserStoryGenerationWrapper/context/UserStoryGeneration.context';
// import { CitationSelectionState } from '@/RemoteWrappers/UserStoryGenerationWrapper/shared/interfaces';
// const FileCitation = lazy(() => import('../../FileCitation/FileCitation'));

export const AiReasonMarkdownWrapper = ({
  message,
  customMetaData,
  renderCitation,
  targetId,
  scrollToMark
}: {
  message: string;
  customMetaData?: any;
  renderCitation?: boolean;
  targetId: string;
  scrollToMark?: boolean;
  // setOpenCitationType?: Dispatch<SetStateAction<CitationSelectionState>>,
  // setOpenCitationDetails?: Dispatch<SetStateAction<any>>
}) => {
  const markdownRef = useRef<HTMLDivElement | null>(null);
  // const { userStoryCitations } = useUserStoryGenerationContext();
  // const { projectDetails } = useProjectDetails();

  const ChevronUpComponent = () => {
    return <i className="pi pi-angle-up" style={{ color: "#4B5563" }}></i>;
  };

  const ChevronDownComponent = () => {
    return <i className="pi pi-angle-down" style={{ color: "#4B5563" }}></i>;
  };

  useEffect(() => {
    if (!markdownRef.current || !scrollToMark) return;

    // Prefer scrolling to specific mark if targetId exists
    const selector = "mark";

    const markEl:any = markdownRef?.current?.querySelector(selector);
    const scrollTop =
    markEl?.offsetTop - markdownRef?.current?.offsetTop - 8;

    if (markEl) {
      markdownRef?.current?.scrollTo({
        top: scrollTop,
        behavior: "smooth",
      });
    }
  }, [message]);

  const components = useMemo(() => {
    return {
      h1: ({ node, ...props }: any) => (
        <h1 className="text-2xl text-black m-0 mt-3 mb-1 p-0 font-inter">
          {props?.children}
        </h1>
      ),
      h2: ({ node, ...props }: any) => (
        <h2 className="text-xl text-black m-0 mt-[10px] p-0 font-inter">
          {props?.children}
        </h2>
      ),
      h3: ({ node, ...props }: any) => (
        <h2 className="text-lg text-black m-0 mt-[10px] p-0 font-inter">
          {props?.children}
        </h2>
      ),
      b: ({ node, ...props }: any) => (
        <b className="font-bold font-inter">{props?.children}</b>
      ),
      p: ({ node, ...props }: any) => {
        return (
          <p
            {...props}
            className="max-w-full flex-wrap break-words text-sm leading-6 overflow-hidden overflow-x-hidden font-inter text-left"
            style={{
              wordWrap: "break-word",
              overflowWrap: "break-word",
              wordBreak: "break-word",
              whiteSpace: "normal",
              overflow: "hidden",
              display: "block",
            }}
          >
            {props?.children}
          </p>
        );
      },
      // Rendering ordered list with numbering
      // ol: ({ node, ...props }: any) => {
      //   return (
      //     <ol className=" list-decimal ml-4 font-inter">{props?.children}</ol>
      //   );
      // },
      // // Rendering un-ordered list with bullet points
      // ul: ({ node, ...props }: any) => {
      //   return (
      //     <ul className=" list-disc ml-4 font-inter">{props?.children}</ul>
      //   );
      // },
      ul: ({ node, ...props }: any) => (
        <ul
          style={{
            listStyleType: "disc",
            marginLeft: "0.1rem",
            paddingLeft: "1.5rem",
            cursor: "text",
          }}
          {...props}
        />
      ),
      ol: ({ node, ...props }: any) => (
        <ol
          style={{
            listStyleType: "decimal",
            marginLeft: "0.1rem",
            paddingLeft: "1.5rem",
          }}
          {...props}
        />
      ),
      citation: ({ node, ...props }: any) => {
        return (
          <CitationRenderer
            inLineCitation={true}
            citationTitle={"Metadata"}
            // citationIcon={<AiReasoningCitationIcon />}
            citationComponent={
              <div>
                <div>{`Citation Id - ${customMetaData?.citation_id}`}</div>
                <div>{`Citation Type - ${customMetaData?.citation_type}`}</div>
                <div>{`Citation Source - ${customMetaData?.citation_source}`}</div>
              </div>
            }
            chevronDownComponent={<ChevronDownComponent />}
            chevronUpComponent={<ChevronUpComponent />}
            styles={{
              pillButton: {
                margin: "0px",
                padding: "2px 6px",
                fontSize: "12px",
                color: "#101828",
                cursor: "pointer",
                verticalAlign: "middle",
                whiteSpace: "nowrap",
                display: "inline-flex",
                alignItems: "center",
                background: "#E9ECFD",
                border: "1px solid #D4DBFF",
              },
              citationContent: {
                width: "100%",
                background: "white",
                minHeight: "10px",
                height: "fit-content",
                color: "black",
                border: "1px solid #D4DBFF",
              },
            }}
          />
        );
      },
      a: ({ inline, children, node, ...props }: any) => {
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

        const handleAnchorClick = () => {
          console.log(targetId, "props?.targetId");
          localStorage.setItem("ai-reasoning-citation-id", targetId);
        };

        return (
          <span>
            <a
              {...props}
              href={finalHref}
              target={ShouldOpenAnotherTab ? "_blank" : "_self"}
              rel="noopener noreferrer"
              style={{ color: "#003087", fontWeight: 700 }}
              onClick={handleAnchorClick}
            >
              {children}
            </a>
            <a
              {...props}
              href={finalHref}
              target={ShouldOpenAnotherTab ? "_blank" : "_self"}
              rel="noopener noreferrer"
              style={{
                marginLeft: "5px",
                marginRight: "3px",
                color: "#003087",
              }}
              onClick={handleAnchorClick}
            >
              <i className="pi pi-external-link text-sm" />
            </a>
          </span>
        );
      },
      // a: ({ inline, children, node, ...props }: any) => {
      //     const citationId = `${props?.href}`;
      //     const citationType = citationId.split("$")?.[0];
      //     const citationNo = citationId.split("$")?.[1];

      //     const citationList = citationType === "appmode_citation" ? userStoryCitations?.appmod_citations || [] :
      //     citationType === "image_citation" ? userStoryCitations?.image_citations || [] :
      //     citationType === "audio_citation" ? userStoryCitations?.audio_citations || [] :
      //     citationType === "document_citation" ? userStoryCitations?.file_citations || [] :
      //     citationType === "rca_citation" ? userStoryCitations?.rca_citations || [] :
      //     citationType === "web_citation" ? userStoryCitations?.web_citations || [] :
      //     citationType === "code_generated"?userStoryCitations?.code_generated || []
      //     :[];

      //     const citation = citationList.find((item) => (item.citation_number === citationNo));

      //     if(citationType === "image_citation" && !citation) {
      //         return;
      //     }
      //     else if(citation?.customMetadata.type ==="web_citation") {
      //         return <WebCitation label={children} url={citation.customMetadata.link} />
      //     }
      //     else if (citation?.customMetadata?.type === "rca_citation") {
      //         return <Suspense fallback={<></>}>
      //             <RcaCitation title={`${children}`} citation={citation} setOpenCitationType={setOpenCitationType} setOpenCitationDetails={setOpenCitationDetails} />
      //         </Suspense>
      //     }
      //     else if (citation?.customMetadata.type === 'app_mod_rag_question') { // removed taskId check
      //         const citationtaskId=citation.customMetadata.task_id;
      //         const citationProject = projectDetails?.find(project => project.taskId === citationtaskId); //selectedProject to support previous Appmod citations
      //         console.log("testing::citationProject", projectDetails, citationProject, citationtaskId);
      //         return <Suspense fallback={<></>}>
      //             <DocumentCitation
      //                 title={`${children}`}
      //                 citation={citation}
      //                 citationProject={citationProject??undefined}
      //                 setOpenCitationType={setOpenCitationType}
      //                 setOpenCitationDetails={setOpenCitationDetails}
      //             />
      //         </Suspense>
      //     }
      //     else if (citation?.customMetadata?.type === 'audio_transcript') {
      //         if (citation?.customMetadata.audio_citation_mode === "stormee") {
      //             return <Suspense fallback={<></>}>
      //                 <StormeeCitation title={`${children}`} citation={citation} setOpenCitationType={setOpenCitationType} setOpenCitationDetails={setOpenCitationDetails} />
      //             </Suspense >
      //         }
      //         return <Suspense fallback={<></>}>
      //             <WaveFromCitation title={`${children}`} citation={citation} setOpenCitationType={setOpenCitationType} setOpenCitationDetails={setOpenCitationDetails} />
      //         </Suspense >
      //     }
      //     else if (citation?.customMetadata.type === 'image_citation') {
      //         return <Suspense fallback={<></>}>
      //             <ImageCitation title={`${children}`} citation={citation} setOpenCitationType={setOpenCitationType} setOpenCitationDetails={setOpenCitationDetails} />
      //         </Suspense>
      //     }
      //     else if (citation?.customMetadata?.type === "book_citation_doc" || citation?.customMetadata.type === "book_citation_pdf") {
      //         return <Suspense fallback={<></>}>
      //             <FileCitation title={`${children}`} citation={citation} setOpenCitationType={setOpenCitationType} setOpenCitationDetails={setOpenCitationDetails} />
      //         </Suspense>
      //     }

      //     return null;
      // },
      code: ({ inline, children, className, node, ...props }: any) => {
        const match = /language-(\w+)/.exec(className || "");
        if (!match && !className?.includes("language-")) {
          return (
            <code
              className="text-[#d63384]"
              style={{
                backgroundColor: "rgba(214,51,132,0.05)",
                padding: "0.2rem 0.5rem",
                borderRadius: "0.3rem",
                fontFamily: "'Source Code Pro', monospace",
                fontSize: "0.95em",
                overflowWrap: "break-word",
                wordBreak: "break-word",
                whiteSpace: "pre-wrap",
                width: "100%",
                boxSizing: "border-box",
              }}
            >
              {children}
            </code>
          );
        }

        // Only use block for actual code blocks with language syntax
        return (
          <div>
            <code className="block break-words whitespace-pre-wrap overflow-hidden text-[#d63384]">
              {children}
            </code>
          </div>
        );
      },
      // learned: ({ children }: any) => {
      //     return <>
      //         <Tooltip title={children} placement='top'>
      //             <Info
      //                 size={16}
      //                 className="inline-block mx-1 text-blue-500 hover:text-blue-700 cursor"
      //             />
      //         </Tooltip>
      //     </>
      // }
    };
  }, [message]);

  // Always render ReactMarkdown, but with empty components object when no citations
  return (
    <div
      ref={markdownRef}
      style={{
        ...(scrollToMark && { maxHeight: "200px",
          overflow: "auto", }),
      }}
      className={`w-full`}
    >
      <ReactMarkdown components={components} rehypePlugins={[rehypeRaw]}>
        {/* {`${message} ${renderCitation &&  "<citation>Metadata</citation>"}`} */}
        {/* {`${message} ${renderCitation && " [Citation Source](link)"}`} */}
        {`${message}`}
      </ReactMarkdown>
    </div>
  );
};
