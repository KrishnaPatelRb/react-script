// // src/index.js
// import React from 'react';
// import ReactDOM from 'react-dom/client'; // React 18
// import ChatWidget from './ChatWidget.jsx';

// // Global initialization function
// const initChatWidget = (config = {}) => {
//   const defaultConfig = {
//     position: 'bottom-right',
//     primaryColor: '#1976d2',
//     title: 'Chat Support',
//     subtitle: "We're here to help!",
//     agentName: 'Support Agent',
//     showAgentAvatar: true,
//     autoOpen: false,
//     openDelay: 0,
//     greetingMessage: 'Hello! How can we help you today?',
//     onMessageSend: null,
//     onWidgetToggle: null,
//     ...config
//   };

//   // Check if container already exists
//   const existingContainer = document.getElementById('react-chat-widget');
//   if (existingContainer) return null;

//   // Create container div
//   const container = document.createElement('div');
//   container.id = 'react-chat-widget';
//   document.body.appendChild(container);

//   try {
//     const root = ReactDOM.createRoot(container);
//     root.render(<ChatWidget {...defaultConfig} />);

//     return {
//       open: () => console.log('Open method called'),
//       close: () => console.log('Close method called'),
//       destroy: () => {
//         root.unmount();
//         if (document.body.contains(container)) container.remove();
//         console.log('Chat widget destroyed');
//       }
//     };
//   } catch (error) {
//     console.error('❌ Chat widget render error:', error);
//     return null;
//   }
// };

// // Auto-initialize
// document.addEventListener('DOMContentLoaded', () => {
//   window.chatWidgetInstance = initChatWidget({
//     position: 'bottom-left',
//     primaryColor: '#1976d2',
//     title: 'Customer Support',
//     subtitle: 'How can we help you?',
//     autoOpen: false,
//     openDelay: 0,
//     greetingMessage: 'Hello! Welcome to our support chat.'
//   });
// });

// window.initChatWidget = initChatWidget;
// window.ChatWidget = ChatWidget;

// export default initChatWidget;
import 'primeicons/primeicons.css';
// import "primereact/resources/primereact.min.css";
// import 'primereact/resources/themes/lara-light-blue/theme.css';


// // src/index.js
import React from "react";
import ReactDOM from "react-dom/client"; // React 18

import { PrimeReactProvider } from "primereact/api";

import ChatWidget from "./ChatWidget";

type AnyObject = Record<string, any>;

declare global {
  interface Window {
    chatWidgetInstance?: any;
    initChatWidget?: any;
    ChatWidget?: any;
  }
}



// Global initialization function
const initChatWidget = (config: AnyObject = {}) => {
  const defaultConfig:any = {
    // position: 'bottom-right',
    // primaryColor: '#1976d2',
    // title: 'Chat Support',
    // subtitle: "We're here to help!",
    // agentName: 'Support Agent',
    // showAgentAvatar: true,
    // autoOpen: false,
    // openDelay: 0,
    // greetingMessage: 'Hello! How can we help you today?',
    // onMessageSend: null,
    // onWidgetToggle: null,
    layoutOpen: false,
    ...config,
  };

  // Check if container already exists
  const existingContainer = document.getElementById(
    "techo-cw-web-assistant-react-chat-widget"
  );
  if (existingContainer) return null;

  // Create container div
  const container = document.createElement("div");
  container.id = "techo-cw-web-assistant-react-chat-widget";
  container.style.width = "30dvw";
  document.body.appendChild(container);

  try {
    const root = ReactDOM.createRoot(container);
    root.render(
      // <PrimeReactProvider>
        <ChatWidget {...defaultConfig} />
      // </PrimeReactProvider>
    );

    return {
      open: () => console.log("Open method called"),
      close: () => console.log("Close method called"),
      destroy: () => {
        root.unmount();
        if (document.body.contains(container)) container.remove();
        console.log("Chat widget destroyed");
      },
      reload: (newConfig = {}) => {
        // merge previous config with newConfig
        const mergedConfig = { ...defaultConfig, ...newConfig };
        root.render(<ChatWidget {...mergedConfig} />);
      },
    };
  } catch (error) {
    console.error("❌ Chat widget render error:", error);
    return null;
  }
};


  const script = document?.currentScript as HTMLScriptElement | null;
const layoutOpen = script?.getAttribute("data-layout-open") === "true";
console.log("reload");

// Auto-initialize
// document.addEventListener('DOMContentLoaded', () => {
//   window.chatWidgetInstance = initChatWidget({
//     layoutOpen: layoutOpen
//   });
// });

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", () => {
    window.chatWidgetInstance = initChatWidget({ layoutOpen });
  });
} else {
  // DOM already loaded
  window.chatWidgetInstance = initChatWidget({ layoutOpen });
}

window.initChatWidget = initChatWidget;
window.ChatWidget = ChatWidget;

export default initChatWidget;
