import { Button } from "primereact/button";
import React, { useEffect, useState } from "react";
import "./CardsContent.css";
import Logo from "../../lib/assets/client-logo-black.svg";
import LogoWhite from "../../lib/assets/client-logo-white.svg";
import LogoRed from "../../lib/assets/client-logo-red.svg";
import EagleLogo from "../../lib/assets/eagle-icon.svg";
import BuckyLogo from "../../lib/assets/Buckeyes-icon.svg";
import CommandarLogo from "../../lib/assets/commandar-icon.svg";

interface CardContentProps {
  content: { benefits: string[]; summary: string; link: string };
  title: string;
  ShouldOpenAnotherTab: boolean;
  finalHref: string;
}

const addOns = [
  {
    id: "eagle",
    name: "Eagle MVP",
    logo: EagleLogo,
    className: "eagle",
    everydaySavings: ["15% off merchandise at Eagles Pro Shop"],
    chancesToWin: [
      "Game tickets",
      "Access to exclusive MVP events",
      "MVP away game trip",
      "Meet & greet with Eagles alumni",
      "And more!",
    ],
  },
  {
    id: "buckeyes",
    name: "Buckeyes MVP",
    logo: BuckyLogo,
    className: "buckeyes",
    everydaySavings: [
      "Discounts to OSU sporting events",
      "15% off merchandise at the Buckeyes Team Shop",
    ],
    chancesToWin: [
      "Tickets to Buckeyes games including football, basketball, hockey and baseball",
      "MVP experiences like OSU Football pre-game sideline passes",
      "MVP stadium tours",
      "Access to exclusive MVP events",
      "And more!",
    ],
  },
  {
    id: "commander",
    name: "Commander MVP",
    logo: CommandarLogo,
    className: "commander",
    everydaySavings: ["15% off merchandise at Commanders Online Pro Shop"],
    chancesToWin: [
      "Game tickets",
      "Access to exclusive MVP events",
      "MVP road trip to an away game",
      "Private dinner with Commanders alumni",
      "And more!",
    ],
  },
];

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

const addonsBackground: any = {
  eagle:
    "linear-gradient(105deg, #2A6B73 0%, #004851 24.48%, #2A6B73 39.27%, #1E5E66 71.9%, #2A6B73 97.91%)",
  buckeyes:
    "linear-gradient(105deg, #BA0C2F 0%, #990A2E 24.48%, #BA0C2F 39.27%, #C11237 71.9%, #BA0C2F 97.91%)",
  commander:
    "linear-gradient(105deg, #5A1414 0%, #430E0E 24.48%, #5A1414 39.27%, #521212 71.9%, #5A1414 97.91%)",
};

const addedLogo: any = {
  eagle: EagleLogo,
  buckeyes: BuckyLogo,
  commander: CommandarLogo,
};

// REVISIT: Adding static price for now
const pricing: any = {
  premier: "$125",
  plus: "$100",
  classic: "$65",
};

export const CardsContent = ({
  content,
  title,
  ShouldOpenAnotherTab,
  finalHref,
}: CardContentProps) => {
  const [isBenifitsOpen, setIsBenifitsOpen] = useState<boolean>(false);
  const [isSummaryOpen, setIsSummaryOpen] = useState<boolean>(false);
  const [isAddonsOpen, setIsAddonsOpen] = useState<boolean>(false);
  const [addon, setAddon] = useState<string>("");
  const [selectedAddon, setSelectedAddon] = useState<string | null>(null);
  const [plan, setPlan] = useState<string>("");
  const [showAllBenifits, setShowAllBenefits] = useState(false);
  const visibleBenefits = showAllBenifits
    ? content?.benefits
    : content?.benefits.slice(0, 3);
  console.log("content", content, title, ShouldOpenAnotherTab, finalHref);

  useEffect(() => {
    const keywords: string[] = ["classic", "plus", "premier"];
    if (
      title.toLocaleLowerCase().includes(keywords[0]?.toLocaleLowerCase() || "")
    ) {
      setPlan(keywords[0] || "");
    } else if (
      title.toLocaleLowerCase().includes(keywords[1]?.toLocaleLowerCase() || "")
    ) {
      setPlan(keywords[1] || "");
    } else if (
      title.toLocaleLowerCase().includes(keywords[2]?.toLocaleLowerCase() || "")
    ) {
      setPlan(keywords[2] || "");
    }
  }, [title]);

  console.log("plan", headerBackground[plan]);

  const handleOpenAddon = (name: string) => {
    if (selectedAddon === name) {
      setSelectedAddon(null);
    } else setSelectedAddon(name);
  };

  const getLogo = () => {
    if (addon) {
      return LogoWhite;
    } else if (plan === "classic") {
      return LogoRed;
    }
    return Logo;
  };

  return (
    <div className="aaa-web-assistant-card-container">
      <div
        style={{
          background: !addon
            ? `${headerBackground[plan]} `
            : `${addonsBackground[addon]}`,
        }}
        className="heading"
      >
        <div className="name-and-price">
          <div
            className="title"
            style={{ color: `${!addon ? "#003087" : "white"}` }}
          >
            {headingTitle[plan]}
          </div>

          <div className="price-row">
            <span
              className="price"
              style={{ color: `${!addon ? "#222" : "white"}` }}
            >
              {pricing[plan] ?? ""}
            </span>
            {/* REVISIT: commenting for now, we can uncomment when it is implemented from BE */}
            {/* <span className="old-price-wrap">
              <span className="old-price" style={{ color: `${!addon ? "rgba(34, 34, 34, 0.5)" : "white"}` }}>$148.00</span>
              <span className="strike"></span>
            </span> */}
          </div>
        </div>

        <span style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <img
            className="aaa-logo"
            src={getLogo()}
            alt="Logo"
            style={{ marginBottom: 0 }}
          />
          {addon && (
            <span
              style={{
                width: "2px",
                height: "39px",
                background: "rgba(255, 255, 255, 0.50)",
              }}
            ></span>
          )}
          {addon && (
            <img
              className="membership-logo"
              src={addedLogo[addon]}
              alt="Logo"
              style={{ marginBottom: 0 }}
            />
          )}
        </span>
      </div>
      <div className="content-container">
        <div className="card-accordion">
          <div
            onClick={() => setIsBenifitsOpen(!isBenifitsOpen)}
            className="header"
          >
            <span>Membership Benefits</span>
            <i
              className={`pi ${
                isBenifitsOpen ? "pi-angle-up" : "pi-angle-down"
              }`}
              style={{ color: "#22222280" }}
            ></i>
          </div>
          {isBenifitsOpen && (
            <div className="list-container">
              <ul
                style={{
                  listStyleType: "disc",
                  marginLeft: "0.1rem",
                  paddingLeft: "1rem",
                }}
              >
                {visibleBenefits?.map((benefit: string, index: number) => (
                  <li key={index}>{benefit}</li>
                ))}
              </ul>
              {content?.benefits.length > 3 && (
                <div
                  style={{
                    paddingTop: "14px",
                    marginTop: "8px",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    borderTop: "1px solid rgba(34, 34, 34, 0.20)",
                    width: "100%",
                  }}
                >
                  <button
                    onClick={() => setShowAllBenefits(!showAllBenifits)}
                    className="view-more-cta"
                  >
                    {showAllBenifits ? "View Less" : "View More"}
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* <div className="card-accordion">
          <div
            onClick={() => setIsSummaryOpen(!isSummaryOpen)}
            className="header"
          >
            <span>Summary</span>
            <i
              className={`pi ${
                isSummaryOpen ? "pi-angle-up" : "pi-angle-down"
              }`}
              style={{ color: "#22222280" }}
            ></i>
          </div>

          {isSummaryOpen && (
            <div className="summary-container">{content?.summary}</div>
          )}
        </div> */}

        <div className="card-accordion">
          <div
            onClick={() => setIsAddonsOpen(!isAddonsOpen)}
            className="header"
          >
            <span>Addons</span>
            <i
              className={`pi ${isAddonsOpen ? "pi-angle-up" : "pi-angle-down"}`}
              style={{ color: "#22222280" }}
            ></i>
          </div>

          {isAddonsOpen && (
            <div className="addon-container">
              {addOns?.map((item: any) => (
                <div className={`addon-item ${item?.className}`}>
                  <div
                    className="header"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleOpenAddon(item?.name);
                    }}
                  >
                    <span>
                      <span>{item?.name}</span>
                      <span className="free">(Free)</span>
                    </span>
                    <img
                      className="addon-logo"
                      src={item?.logo}
                      alt="Addon Logo"
                    />
                  </div>
                  {selectedAddon === item?.name && (
                    <div className="addon-content">
                      <div className="addon-content-header">
                        <button
                          onClick={() => {
                            if (item?.id !== addon) {
                              setAddon(item?.id);
                            } else {
                              setAddon("");
                            }
                          }}
                          className="add-cta"
                        >
                          Add{" "}
                          {item?.id === addon ? (
                            <span>
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="20"
                                height="20"
                                viewBox="0 0 20 20"
                                fill="none"
                              >
                                <path
                                  d="M16.6663 5L7.49967 14.1667L3.33301 10"
                                  stroke="white"
                                  stroke-width="2"
                                  stroke-linecap="round"
                                  stroke-linejoin="round"
                                />
                              </svg>
                            </span>
                          ) : (
                            ""
                          )}
                        </button>
                        <span style={{ display: "flex", alignItems: "center" }}>
                          <a
                            target={ShouldOpenAnotherTab ? "_blank" : "_self"}
                            href={finalHref}
                            rel="noopener noreferrer"
                            style={{
                              color: "#003087",
                              fontWeight: 500,
                              fontSize: "14px",
                            }}
                          >
                            Know more
                          </a>
                          <a
                            href={finalHref}
                            target={ShouldOpenAnotherTab ? "_blank" : "_self"}
                            rel="noopener noreferrer"
                            style={{
                              marginLeft: "5px",
                              marginRight: "3px",
                              color: "#003087",
                              fontSize: "14px",
                              fontWeight: "500",
                            }}
                          >
                            <i
                              className="pi pi-external-link"
                              style={{ fontSize: "12px", fontWeight: "500" }}
                            />
                          </a>
                        </span>
                      </div>
                      <div className="addon-text">
                        <div>
                          <span style={{ marginBottom: "4px" }}>
                            Everyday Savings:
                          </span>
                          <ul
                            style={{
                              listStyleType: "disc",
                              marginLeft: "0.1rem",
                              paddingLeft: "1rem",
                            }}
                          >
                            {item?.everydaySavings.map(
                              (savings: string, index: number) => (
                                <li key={index}>{savings}</li>
                              )
                            )}
                          </ul>
                        </div>
                        <div>
                          <span style={{ marginBottom: "4px" }}>
                            Chances to Win:
                          </span>
                          <ul
                            style={{
                              listStyleType: "disc",
                              marginLeft: "0.1rem",
                              paddingLeft: "1rem",
                            }}
                          >
                            {item?.chancesToWin.map(
                              (chances: string, index: number) => (
                                <li key={index}>{chances}</li>
                              )
                            )}
                          </ul>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
        <a
          className="card-action-cta"
          href={finalHref}
          target={ShouldOpenAnotherTab ? "_blank" : "_self"}
          rel="noopener noreferrer"
        >
          <span className="link-text">Join the AAA Family</span>
          <i className="pi pi-external-link link-icon" />
        </a>
      </div>
    </div>
  );
};
