// src/ChatWidget.tsx
import React, { useState, useRef, useEffect } from "react";
import { Button } from "primereact/button";
import { Badge } from "primereact/Badge";

import { NewChatComponentOld } from "./chat/chat";
import "./ChatWidget.css";
import { ChatBoatMessagePopup } from "./messagePopup";
import AiStartIcon from "./lib/assets/ai-star.svg";
import { v4 as uuid } from "uuid";

function setCookie(name: string, value: any, days: number) {
  const expires = new Date(Date.now() + days * 864e5).toUTCString();
  document.cookie = `${name}=${encodeURIComponent(
    value
  )}; expires=${expires}; path=/`;
}

function getCookie(name: string) {
  return (
    document.cookie
      .split("; ")
      ?.find((row: any) => row.startsWith(name + "="))
      ?.split("=")[1] || null
  );
}

function navigateTo(url: string) {
  history.pushState({}, "", url);
  window.dispatchEvent(new PopStateEvent("popstate", { state: history.state }));
}

interface ChatWidgetProps {
  position?: string;
  primaryColor?: string;
  title?: string;
  subtitle?: string;
  showAgentAvatar?: boolean;
  autoOpen?: boolean;
  openDelay?: number;
  greetingMessage?: string;
  onMessageSend?: any;
  onWidgetToggle?: any;
  layoutOpen?: boolean;
}

const floatingPopupMessages = [
  {
    text: "Hey there! I am your AAA Assistant",
    id: 1,
  },
  {
    text: "Click here to ask me anything",
    id: 2,
  },
];

export const ChatWidget: React.FC<ChatWidgetProps> = (props) => {
  const {
    position = "bottom-left",
    primaryColor = "#003087",
    title = "Chat Support",
    subtitle = "We're here to help!",
    showAgentAvatar = true,
    autoOpen = false,
    openDelay = 0,
    greetingMessage = "Hello! How can we help you today?",
    onMessageSend = null,
    onWidgetToggle = null,
    layoutOpen = false,
  } = props;

  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [messages, setMessages] = useState<any[]>([]);
  const [inputValue, setInputValue] = useState<string>("");
  const [isInitialized, setIsInitialized] = useState<boolean>(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const [floatingChat, setFloatingChat] = useState<boolean>(!layoutOpen);
  const [count, setCount] = useState<number>(0);
  const isResizing = useRef<boolean>(false);
  const [sidebarWidth, setSidebarWidth] = useState<number>(30);
  const [avoidScrollToTop, setAvoidScrollToTop] = useState<boolean>(false);
  const [expandToRightSelectedPercentage, setExpandToRightSelectedPercentage] =
    useState<number | null>(30);
  const [showFloatingMessagePopup, setShowFloatingMessagePopup] =
    useState<boolean>(true);

  const [idToScroll, setIdToScroll] = useState<string | null>(null);

  useEffect(() => {
    const handleChange = () => {
      if (count > 0 && isOpen) {
        setTimeout(() => {
          console.log("action", count, isOpen);
          detectSecondLayout();
          setSidebarWidth(30);
          setExpandToRightSelectedPercentage(30);
        }, 1000);
      }
    };

    window.addEventListener("popstate", handleChange);
    window.addEventListener("hashchange", handleChange);

    const originalPushState = history.pushState;
    const originalReplaceState = history.replaceState;

    history.pushState = function (...args: any) {
      originalPushState.apply(this, args);
      handleChange();
    };

    history.replaceState = function (...args: any) {
      originalReplaceState.apply(this, args);
      handleChange();
    };

    return () => {
      window.removeEventListener("popstate", handleChange);
      window.removeEventListener("hashchange", handleChange);
      history.pushState = originalPushState;
      history.replaceState = originalReplaceState;
    };
  }, [count, isOpen]);

  useEffect(() => {
    const nav = performance.getEntriesByType("navigation")[0] as any;
    if (nav && nav.type === "reload") {
      setCookie("iswidgetopen", "false", 7);
      console.log("action", "🔁 User manually reloaded the page");
    } else {
      console.log("action", "🚀 Normal navigation");

      //highlight all
      setTimeout(() => {
        requestAnimationFrame(() => {
          const params = new URLSearchParams(window.location.search);
          const section = params.get("section")?.toLowerCase();
      
          const highlightAndScrollToText = (textToHighlight: string) => {
            if (!textToHighlight) return;
      
            const searchLower = textToHighlight.toLowerCase();
      
            // Chat widget / excluded areas
            const EXCLUDED_SELECTORS = [
              "#techo-cw-web-assistant-react-chat-widget",
              "#menu-panel-1",
              "#menu-panel-2",
              "#menu-panel-3",
              "#menu-panel-4",
              "#menu-panel-5",
              "#menu-panel-6",
            ];
      
            const walker = document.createTreeWalker(
              document.body,
              NodeFilter.SHOW_TEXT,
              {
                acceptNode(node: any) {
                  const parentEl = node.parentElement;
                  if (!parentEl) return NodeFilter.FILTER_REJECT;
      
                  // ❌ Exclude chat widget content
                  if (
                    EXCLUDED_SELECTORS.some(selector =>
                      parentEl.closest(selector)
                    )
                  ) {
                    return NodeFilter.FILTER_REJECT;
                  }
      
                  // ✅ Case-insensitive match
                  if (
                    node.nodeValue?.toLowerCase().includes(searchLower)
                  ) {
                    return NodeFilter.FILTER_ACCEPT;
                  }
      
                  return NodeFilter.FILTER_REJECT;
                }
              }
            );
      
            const textNodes: Text[] = [];
            let node;
      
            // STEP 1: collect nodes (avoid TreeWalker break)
            while ((node = walker.nextNode())) {
              textNodes.push(node as Text);
            }
      
            let hasScrolled = false;
      
            // STEP 2: highlight all safely
            textNodes.forEach((textNode) => {
              const parent = textNode.parentElement;
              if (!parent) return;
      
              const originalText = textNode.nodeValue!;
              const lowerText = originalText.toLowerCase();
      
              let startIndex = 0;
              let matchIndex;
      
              const fragment = document.createDocumentFragment();
      
              while (
                (matchIndex = lowerText.indexOf(searchLower, startIndex)) !== -1
              ) {
                // before match
                fragment.appendChild(
                  document.createTextNode(
                    originalText.slice(startIndex, matchIndex)
                  )
                );
      
                // highlighted text (original case preserved)
                const highlightSpan = document.createElement("span");
                highlightSpan.textContent = originalText.slice(
                  matchIndex,
                  matchIndex + textToHighlight.length
                );
                highlightSpan.style.backgroundColor = "yellow";
                highlightSpan.style.padding = "0 2px";
                highlightSpan.style.borderRadius = "4px";
                highlightSpan.classList.add("highlighted-text");
      
                fragment.appendChild(highlightSpan);
      
                // Scroll ONLY first occurrence
                if (!hasScrolled) {
                  hasScrolled = true;
                  setAvoidScrollToTop(true);
      
                  setTimeout(() => {
                    const rect = highlightSpan.getBoundingClientRect();
                    const scrollY = window.scrollY + rect.top - 150;
                    window.scrollTo({ top: scrollY, behavior: "smooth" });
                  }, 1000);
                }
      
                startIndex = matchIndex + textToHighlight.length;
              }
      
              // remaining text
              fragment.appendChild(
                document.createTextNode(originalText.slice(startIndex))
              );
      
              parent.replaceChild(fragment, textNode);
            });
          };
      
          highlightAndScrollToText(section || "");
        });
      }, 1000);
    }
  }, []);




  useEffect(() => {
    const token = getCookie("iswidgetopen");
    const timer = setInterval(() => {
      const floatingButton = document.getElementById(
        "techo-cw-web-assistant-floating-chat-icon"
      );
      if (floatingButton) {
        if (token === "true") {
          (floatingButton as any).click();
        }
        clearInterval(timer);
      }
    }, 100);

    return () => clearInterval(timer);
  }, []);

  const detectRouteChange = (floatingButton: any) => {
    const currentPath = location.pathname + location.search;

    // get previous URL from sessionStorage
    const prevPath = sessionStorage.getItem("prevPath");
    console.log("prevPath", prevPath);
    console.log("currentPath", currentPath);

    if (prevPath !== currentPath) {
      floatingButton.click();
    }

    if (!prevPath) {
      // no previous path stored → first load or manual reload
      console.log("🔁 Manual reload or first visit");
      // 👉 put your reload-only logic here
    } else if (prevPath !== currentPath) {
      // URL changed → user navigated to another route in SPA
      console.log("🚀 SPA route change");
      // 👉 do nothing or handle route change logic
    }

    // store current path for next time
    sessionStorage.setItem("prevPath", currentPath);
  };

  const startResizing = (e: any) => {
    e.preventDefault(); // stop native drag/select behavior
    isResizing.current = true;
  };

  const stopResizing = () => {
    isResizing.current = false;
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isResizing.current) return;
    const newWidth = e.clientX;
    if (
      newWidth > 200 &&
      newWidth < window.innerWidth - 200 &&
      newWidth > 450
    ) {
      // setSidebarWidth(newWidth);
      // const contentDiv: any = document.querySelector("#content");
      // Object.assign(contentDiv?.style, {
      //   width: "calc(100vw - " + Number(newWidth + 15) + "px)",
      // });
      // const footerContent: any = document.querySelector("#footer");
      // Object.assign(footerContent?.style, {
      //   width: "calc(100vw - " + Number(newWidth + 15) + "px)",
      // });
      // if (!contentDiv) {
      //   const mainContent: any = document.querySelector(
      //     "techo-cw-web-assistant-half-width"
      //   );
      //   Object.assign(mainContent?.style, {
      //     width: "calc(100vw - " + Number(newWidth + 15) + "px)",
      //   });
      // }
    }
  };

  useEffect(() => {
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", stopResizing);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", stopResizing);
    };
  }, []);

  useEffect(() => {
    if (autoOpen && openDelay > 0 && !isInitialized) {
      const timer = setTimeout(() => {
        setIsOpen(true);
        setIsInitialized(true);
        onWidgetToggle?.(true);
      }, openDelay);
      return () => clearTimeout(timer);
    }
  }, [autoOpen, openDelay, isInitialized, onWidgetToggle]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSendMessage = () => {
    if (inputValue.trim() === "") return;

    const newMessage = {
      id: Date.now(),
      text: inputValue,
      sender: "user",
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, newMessage]);
    onMessageSend?.(newMessage);
    setInputValue("");

    setTimeout(() => {
      const botResponse = {
        id: Date.now() + 1,
        text: getBotResponse(inputValue),
        sender: "bot",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botResponse]);
    }, 1000);
  };

  const getBotResponse = (userMessage: string) => {
    const message = userMessage.toLowerCase();

    if (message.includes("hello") || message.includes("hi")) {
      return "Hello! How can I assist you today?";
    } else if (message.includes("price") || message.includes("cost")) {
      return "Our pricing starts at $29/month. Would you like to know more about our plans?";
    } else if (message.includes("support")) {
      return "Our support team is available 24/7. What specific issue are you facing?";
    } else if (message.includes("thank")) {
      return "You're welcome! Is there anything else I can help you with?";
    } else {
      return "Thank you for your message. Our team will get back to you shortly with more information.";
    }
  };

  const handleKeyPress = (e: any) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const toggleWidget = () => {
    if (window.innerWidth < 950 && !isOpen) return;

    if (!floatingChat) {
      setCookie("iswidgetopen", !isOpen, 7);
    }

    if (isOpen) {
      setShowFloatingMessagePopup(true);
      const chatContainer: HTMLCollectionOf<Element> =
        document.getElementsByClassName(
          "techo-cw-web-assistant-content-chat-wrapper"
        );
      if (chatContainer?.length && chatContainer?.[0]) {
        chatContainer[0].classList.add(
          "techo-cw-web-assistant-chat-widget-closed"
        );
        chatContainer[0].classList.remove(
          "techo-cw-web-assistant-chat-widget-opened"
        );
      }
      const footerContent: HTMLElement | null =
        document.querySelector("#footer");
      if (footerContent) {
        Object.assign(footerContent.style, {
          width: "100%",
        });
        footerContent.classList.remove("techo-cw-web-assistant-root-footer");
      }

      const contentDiv: HTMLElement | null = document.querySelector("#content");
      if (contentDiv) {
        contentDiv?.classList.remove("techo-cw-web-assistant-root-content");
        Object.assign(contentDiv?.style, {
          width: "100%",
        });
      }
      const mainContent: any = document.querySelector(
        ".techo-cw-web-assistant-half-width"
      );
      if (mainContent) {
        Object.assign(mainContent?.style, {
          width: "unset",
        });
      }
      handleWidthChangeForSecondLayout();
    } else {
      setShowFloatingMessagePopup(false);
      const chatContainer: HTMLCollectionOf<Element> =
        document.getElementsByClassName(
          "techo-cw-web-assistant-chat-widget-closed"
        );
      if (chatContainer.length && chatContainer?.[0]) {
        chatContainer[0].classList.add(
          "techo-cw-web-assistant-chat-widget-opened"
        );
        chatContainer[0].classList.remove(
          "techo-cw-web-assistant-chat-widget-closed"
        );
      }
    }
    const newState = !isOpen;
    setIsOpen(newState);
    onWidgetToggle?.(newState);

    if (!floatingChat && !count) {
      // console.log("Floating chat");
      // // Add app-root class to visible divs
      // const divs = document.querySelectorAll("body > div");

      // // filter for known framework root containers
      // const rootDivs = Array.from(divs).filter(
      //   (div) =>
      //     ["__next", "root", "app"].includes(div.id) ||
      //     div.tagName.toLowerCase() === "app-root"
      // );
      // const visibleDivs = Array.from(divs).filter(
      //   (div) => !div.hasAttribute("hidden") && div.id !== "react-chat-widget"
      // );

      // if(rootDivs.length === 1) {
      //   rootDivs[0].classList.add("app-root");
      // }else if(visibleDivs.length === 1) {
      //   visibleDivs[0].classList.add("app-root");
      // }else {
      //   setFloatingChat(true);
      //   console.warn("No root div found with id 'app' or 'root', if you have a custom root container, please add the 'app or root' id to it, fallback to floating chat");
      // }

      const wrapper = document.createElement("div");
      wrapper.className =
        "techo-cw-web-assistant-content-chat-wrapper techo-cw-web-assistant-chat-widget-opened";

      // wrapper.style.opacity = "0";
      wrapper.style.transition = "opacity 0.4s ease";
      wrapper.style.width = "30%";

      const resizer = document.createElement("div");
      resizer.className = "techo-cw-web-assistant-resizer";
      resizer.addEventListener("mousedown", startResizing);

      // Append wrapper to body
      document.body.appendChild(wrapper);

      // const main = document.getElementsByClassName("app-root");
      const updatedWrapper: any = document.getElementsByClassName(
        "techo-cw-web-assistant-content-chat-wrapper"
      );
      const widgetEl = document.getElementById(
        "techo-cw-web-assistant-react-chat-widget"
      );
      if (
        // main.length > 0 &&
        updatedWrapper.length > 0 &&
        widgetEl
      ) {
        // requestAnimationFrame(() => {
        //   updatedWrapper[0].appendChild(widgetEl);
        //   updatedWrapper[0].appendChild(resizer);
        //   console.log('main component', document.getElementsByTagName("main"));
        //   const main = document.getElementsByTagName("main");
        //   if(main.length > 0) {
        //     main[0].appendChild(updatedWrapper[0]);
        //   }

        //   // updatedWrapper[0].appendChild(main[0]);
        // });
        // requestAnimationFrame(() => {
        const scrollY = window.scrollY;
        updatedWrapper[0].appendChild(widgetEl);
        updatedWrapper[0].appendChild(resizer);
        // updatedWrapper[0].appendChild(main[0]);
        if (!avoidScrollToTop) {
          console.log("scroll");
          window.scrollTo(0, scrollY);
        }
        handleHeightChange();
        handleWidthChange();

        // const main = document.getElementsByTagName("main");
        // if (main.length > 0) {

        //   main[0].appendChild(updatedWrapper[0]);
        // }

        // Fade-in after DOM insert

        // void wrapper.offsetWidth; // triggers reflow
        // wrapper.style.opacity = "1";
        // });
      }
      setCount(count + 1);
    } else if (!floatingChat && count > 0 && !isOpen) {
      handleWidthChange();
      handleHeightChange();
    }

    // Add greeting message when opening for the first time
    if (newState && messages.length === 0 && greetingMessage) {
      const greeting = {
        id: Date.now(),
        text: greetingMessage,
        sender: "bot",
        timestamp: new Date(),
      };
      setMessages([greeting]);
    }
  };

  function showToast(message: string) {
    console.log("message", message);
    const toast = document.createElement("div");
    toast.innerText = message;

    toast.style.position = "fixed";
    toast.style.top = "20px";
    toast.style.right = "20px";
    toast.style.padding = "12px 16px";
    toast.style.background = "#fff8eb";
    toast.style.borderRadius = "6px";
    toast.style.opacity = "0";
    toast.style.transition = "opacity 0.3s ease";
    toast.style.zIndex = "9999";

    document.body.appendChild(toast);

    setTimeout(() => (toast.style.opacity = "1"), 10);
    setTimeout(() => {
      toast.style.opacity = "0";
      setTimeout(() => toast.remove(), 300);
    }, 3000);
  }

  useEffect(() => {
    function handleResize() {
      if (window.innerWidth < 950 && isOpen) {
        toggleWidget();

        showToast("Web Assistant is not available on mobile devices");
      }
    }

    window.addEventListener("resize", handleResize);

    // run on first load also
    handleResize();

    return () => window.removeEventListener("resize", handleResize);
  }, [isOpen]);

  const detectSecondLayout = () => {
    const main = document.querySelector("main");
    const contentDiv = main?.querySelector<HTMLElement>("#content") ?? null;
    const root = document.querySelector<HTMLElement>("#__next");

    if (!root) return; // avoid null crash

    if (!contentDiv) {
      root.style.width = "70vw";
      root.classList.add("techo-cw-web-assistant-half-width");
      handleHeightChange();
    } else {
      root.style.width = "unset";
      root.classList.remove("techo-cw-web-assistant-half-width");
      handleHeightChange();
      handleWidthChange();
    }
  };

  const handleWidthChange = () => {
    console.log("handleWidthChange called");
    const main = document.querySelector<HTMLElement>("main");
    const contentDiv = main?.querySelector<HTMLElement>("#content") ?? null;

    const header = document.querySelector<HTMLElement>("#header"); // kept for your logic

    if (contentDiv) {
      contentDiv.className = "techo-cw-web-assistant-root-content";

      Object.assign(contentDiv.style, {
        width: "calc(100% - 30%)",
      });

      const footerContent = document.querySelector<HTMLElement>("#footer");

      if (footerContent) {
        footerContent.className = "techo-cw-web-assistant-root-footer";

        Object.assign(footerContent.style, {
          width: "calc(100% - 30%)",
        });
      }
    } else {
      console.log("❌ No div with id='content' inside <main>");
      handleWidthChangeForSecondLayout();
    }
  };

  const handleHeightChange = () => {
    console.log("handleHeightChange called");

    const wrapper = document.querySelector<HTMLElement>(
      ".techo-cw-web-assistant-content-chat-wrapper"
    );

    const header = document.querySelector<HTMLElement>("#header");

    if (wrapper) {
      console.log("wrapper", wrapper);

      Object.assign(wrapper.style, {
        height: `calc(100vh - ${header?.offsetHeight ?? 0}px)`,
        top: `${header?.offsetHeight ?? 0}px`,
      });
    }
  };

  const handleWidthChangeForSecondLayout = () => {
    const root = document.querySelector("#__next");
    if (root) {
      if (isOpen) {
        root.classList.remove("techo-cw-web-assistant-half-width");
      } else {
        root.classList.add("techo-cw-web-assistant-half-width");
      }
    }
  };

  const getPositionStyles = (): React.CSSProperties => {
    const positions: Record<string, any> = {
      "bottom-right": { bottom: 20, right: 20 },
      "bottom-left": { bottom: 20, left: 20 },
      "top-right": { top: 20, right: 20 },
      "top-left": { top: 20, left: 20 },
    };
    return positions[position] || positions["bottom-right"];
  };

  return (
    <div
      className={
        !floatingChat && isOpen
          ? "techo-cw-web-assistant-chat-container-in-layout"
          : "techo-cw-web-assistant-chat-container-without-layout"
      }
      style={{
        position: "fixed",
        zIndex: 9999,
        // minHeight: "500px",
        width: sidebarWidth + "vw",
        ...getPositionStyles(),
      }}
    >
      {/* Floating Chat Icon - Always visible when chat is closed */}
      {showFloatingMessagePopup && (
        <ChatBoatMessagePopup
          messages={floatingPopupMessages}
          toggleWidget={toggleWidget}
          closed={closed}
          delayBetweenMessages={1000}
          onClose={() => setShowFloatingMessagePopup(false)}
        />
      )}
      {/* {!isOpen && (
        <div className={`techo-floating-chat-icon ${isOpen ? "fade-in" : ""}`}>
          <Button
            id="techo-cw-web-assistant-floating-chat-icon"
            className="techo-cw-web-assistant-floating-chat-icon"
            onClick={toggleWidget}
            style={{
              position: "fixed",
              zIndex: 9999,
              ...getPositionStyles(),
            }}
          >
            {" "}
            <div className="relative">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                height="25"
                width="25"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M4 2h16c1.1 0 2 .9 2 2v14c0 1.1-.9 2-2 2H6l-4 4V4c0-1.1.9-2 2-2z" />
              </svg>

              <Badge
                severity="danger"
                size={"normal"}
                className="techo-chat-icon-badge"
              />
            </div>{" "}
          </Button>
        </div>
      )} */}

      {!isOpen && (
        <div>
          <Button
            id="techo-cw-web-assistant-floating-chat-icon"
            className="techo-cw-web-assistant-floating-chat-icon"
            onClick={toggleWidget}
            style={{
              position: "fixed",
              zIndex: 9999,
              ...getPositionStyles(),
            }}
          >
            <img src={AiStartIcon} alt="bot-icon" />
          </Button>
        </div>
      )}

      {/* Chat Window - Slides in when opened */}

      {isOpen && (
        <div
          className="techo-chat-container"
          style={{
            width: "100%",
            height: "100%",
            minHeight: "500px",
            minWidth: "20%",
            display: "flex",
            flexDirection: "column",
            boxShadow: floatingChat ? "0 10px 40px rgba(0,0,0,0.3)" : "none",
            borderRadius: floatingChat ? "12px" : "0px",
            overflow: "hidden",
            borderRight: floatingChat ? "none" : "1px solid #ccc",
            // ...(sidebarWidth ? { width: sidebarWidth + "%" } : {}),
          }}
        >
          <NewChatComponentOld
            setShowChatWindow={toggleWidget}
            expandToRightSelectedPercentage={expandToRightSelectedPercentage}
            setExpandToRightSelectedPercentage={
              setExpandToRightSelectedPercentage
            }
          />
        </div>
      )}
    </div>
  );
};

export default ChatWidget;
