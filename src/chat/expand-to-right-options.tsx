import React, { useState } from "react";
import { Button } from "primereact/button";
import {
  ThirtyPercentIcon,
  FiftyPercentIcon,
  SeventyFivePercentIcon,
  HundredPercentIcon,
  RightCustomIcon,
  LeftCustomIcon,
  TwentyPercentIcon,
} from "../lib/constants/constant";

type ExpandToRightOptionsProps = {
  panelRef: React.RefObject<{ resize: (percent: number) => void }>;
  expandToRightSelectedPercentage: number | null;
  setExpandToRightSelectedPercentage: (value: number | null) => void;
  setExpandToLeftSelectedPercentage: (value: number | null) => void;
  movingTowards: "left" | "right";
  setMovingTowards: (value: "left" | "right") => void;
};

const percentageIcons: { [key: number]: any } = {
  25: <TwentyPercentIcon />,
  30: <ThirtyPercentIcon />,
  40: <FiftyPercentIcon />,
  75: <SeventyFivePercentIcon />,
  100: <HundredPercentIcon />,
};

const RESIZE_OPTIONS = [25, 30, 40, 75, 100];

const ExpandToRightOptions = ({
  panelRef,
  expandToRightSelectedPercentage,
  setExpandToRightSelectedPercentage,
  setExpandToLeftSelectedPercentage,
  movingTowards,
  setMovingTowards,
}: ExpandToRightOptionsProps) => {
  const [showOptions, setShowOptions] = useState(false);

  const handleResize = (percent: number) => {
    const prev = expandToRightSelectedPercentage;
    if (prev !== null) {
      setMovingTowards(
        prev > percent ? "left" : prev < percent ? "right" : movingTowards
      );
    }
    panelRef.current?.resize(percent);
    setExpandToRightSelectedPercentage(percent);
    setExpandToLeftSelectedPercentage(null);
  };

  const getNextResizeValue = () => {
    const map: Record<number, number> = {
      25: 30,
      30: movingTowards === "left" ? 25 : 40,
      40: movingTowards === "left" ? 30 : 75,
      75: 40,
      100: 75,
    };
    if (expandToRightSelectedPercentage === null) return 25;
    return map[expandToRightSelectedPercentage] ?? 25;
  };

  const getIconDirection = () => {
    if (movingTowards === "left") {
      return expandToRightSelectedPercentage === null ||
        expandToRightSelectedPercentage === 25 ? (
        <RightCustomIcon />
      ) : (
        <LeftCustomIcon />
      );
    }
    return expandToRightSelectedPercentage === 75 ||
      expandToRightSelectedPercentage === 100 ? (
      <LeftCustomIcon />
    ) : (
      <RightCustomIcon />
    );
  };

  return (
    <div
      className="relative inline-block"
      style={{
        position: "relative",
        display: "inline-block",
      }}
      onMouseEnter={() => setShowOptions(true)}
      onMouseLeave={() => setShowOptions(false)}
    >
      <Button
        aria-label="Expand to right"
        icon={getIconDirection}
        onClick={() => handleResize(getNextResizeValue())}
        className="expandToRight"
        rounded
      />

      {showOptions && (
        <div className="expand-to-right">
          {RESIZE_OPTIONS.map((percent) => (
            <div
              key={percent}
              className={`
                                flex flex-col gap-2 hover:bg-gray-100 p-1 rounded cursor-pointer
                                ${
                                  expandToRightSelectedPercentage === percent
                                    ? "bg-gray-200 border border-gray-300"
                                    : ""
                                }
                            `}
              onClick={() => handleResize(percent)}
              style={{
                display: "flex",
                flexDirection: "column",
                padding: "5px",
              }}
            >
              {percentageIcons[percent]}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ExpandToRightOptions;
