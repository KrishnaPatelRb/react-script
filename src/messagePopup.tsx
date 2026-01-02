import React, { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";

interface Message {
  id: number;
  text: string;
  avatar?: string;
}

interface MessagePopupProps {
  messages: Message[];
  delayBetweenMessages?: number;
  onClose?: () => void;
  toggleWidget: () => void;
  closed: boolean;
}

export function ChatBoatMessagePopup({
  messages,
  delayBetweenMessages = 2000,
  onClose,
  toggleWidget,
  closed,
}: MessagePopupProps) {
  const [visibleMessages, setVisibleMessages] = useState<Message[]>([]);

  useEffect(() => {
    if (closed) return;
    // Show messages one by one with delay
    const showMessages = async () => {
      for (let i = 0; i < messages.length; i++) {
        if (closed) break;

        // Wait for the specified delay
        await new Promise((resolve) =>
          setTimeout(resolve, i === 0 ? 500 : delayBetweenMessages)
        );

        // Add the next message to visible messages
        setVisibleMessages((prev: any) => [...prev, messages[i]]);
      }
    };

    showMessages();
  }, []);

  if (closed) return null;

  return (
    <div
      style={{
        position: "fixed",
        bottom: "95px",
        left: "1.25rem",
        zIndex: "999",
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        gap: "0.5rem" /* space-y-2 = 8px = 0.5rem */,
        maxWidth: "350px",
        cursor: "pointer",
      }}
    >
      <div
        onClick={onClose}
        // className="flex items-center justify-center w-6 h-6 ml-[2px] mr-auto text-white bg-[#BFBFBF] hover:bg-gray-800 rounded-full shadow-none cursor-pointer"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          width: "24px", // w-6
          height: "24px", // h-6
          marginLeft: "2px", // ml-[2px]
          marginRight: "auto", // mr-auto
          color: "white", // text-white
          background: "#BFBFBF",
          borderRadius: "9999px", // rounded-full
          boxShadow: "none",
          cursor: "pointer",
        }}
        aria-label="Close messages"
      >
        <i className="pi pi-times" />
      </div>

      <AnimatePresence>
        {visibleMessages.map((message) => (
          <motion.div
            key={message.id}
            initial={{ opacity: 0, y: 20, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.3 }}
            onClick={toggleWidget}
            // className="flex items-start shadow-lg overflow-hidden gap-2 p-[1px]  bg-gradient-to-r from-[#F6836C] to-[#5D9EF6] rounded-[32px]"
            style={{
              display: "flex",
              alignItems: "flex-start",
              boxShadow:
                "0 10px 15px -3px rgba(0,0,0,0.1), 0 4px 6px -4px rgba(0,0,0,0.1)", // shadow-lg
              overflow: "hidden",
              gap: "8px", // gap-2 = 0.5rem = 8px
              padding: "1px", // p-[1px]
              backgroundImage: "linear-gradient(to right, #F6836C, #5D9EF6)",
              borderRadius: "32px", // rounded-[32px]
            }}
          >
            <div
              //   className="px-3 py-2 text-xs rounded-[32px] text-gray-800 bg-white"
              style={{
                paddingLeft: "12px", // px-3 (0.75rem)
                paddingRight: "12px",
                paddingTop: "8px", // py-2 (0.5rem)
                paddingBottom: "8px",
                fontSize: "0.75rem", // text-xs
                borderRadius: "32px", // rounded-[32px]
                color: "#1F2937", // text-gray-800
                backgroundColor: "white",
              }}
              dangerouslySetInnerHTML={{ __html: message.text }}
            />
            {/* {message.text}</div> */}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
