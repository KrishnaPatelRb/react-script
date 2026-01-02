import React from "react";
interface AiGapIconIconProps {
    height?: number;
    width?: number;
}
const AiGapIcon = ({
    height = 24,
    width = 24
}: AiGapIconIconProps) => (
    <div>
        <svg width={width} height={height} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M4.92363 2.64844H1.93457V5.34844M1.93457 10.7484V12.5484M8.90904 2.64844H12.9601M16.9455 2.64844H19.9346V5.34844M4.92363 20.6484H1.93457V17.9484" stroke="#003087" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M18.2707 19.1183C18.7024 18.6924 19.0455 18.1852 19.2802 17.6261C19.5149 17.0669 19.6366 16.4669 19.6383 15.8605C19.6399 15.2541 19.5215 14.6533 19.2898 14.0929C19.0582 13.5325 18.7179 13.0235 18.2885 12.5953C17.8592 12.167 17.3493 11.828 16.7883 11.5978C16.2273 11.3676 15.6262 11.2507 15.0198 11.254C14.4134 11.2572 13.8137 11.3804 13.2551 11.6166C12.6966 11.8528 12.1903 12.1972 11.7656 12.6299C10.9166 13.4949 10.4438 14.6604 10.4503 15.8724C10.4567 17.0844 10.9418 18.2447 11.8 19.1006C12.6581 19.9566 13.8197 20.4387 15.0317 20.442C16.2437 20.4453 17.408 19.9695 18.2707 19.1183ZM18.2707 19.1183L21.1436 21.9987" stroke="#003087" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            <defs>
                <linearGradient id="paint0_linear_2929_73629" x1="-2.35114" y1="-1.51018" x2="19.0006" y2="8.49096" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#003087" />
                    <stop offset="1" stopColor="#003087" />
                </linearGradient>
                <linearGradient id="paint1_linear_2929_73629" x1="7.90416" y1="8.77148" x2="20.6106" y2="14.6946" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#003087" />
                    <stop offset="1" stopColor="#003087" />
                </linearGradient>
            </defs>
        </svg>
    </div>

);

export default AiGapIcon;