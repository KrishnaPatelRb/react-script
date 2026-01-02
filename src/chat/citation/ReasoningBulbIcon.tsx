import React from "react";
interface ReasoningBulbIconProps {
    height?: number;
    width?: number;
}
const ReasoningBulbIcon = ({
    height = 20,
    width = 20
}: ReasoningBulbIconProps) => (
    <div>
        <svg width={width} height={height} viewBox="0 0 14 19" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M4.99968 17.4987H8.33301M3.33301 11.6654H9.99968M0.83301 6.66536C0.83301 5.11827 1.44759 3.63454 2.54155 2.54057C3.63552 1.44661 5.11925 0.832031 6.66634 0.832031C8.21344 0.832031 9.69717 1.44661 10.7911 2.54057C11.8851 3.63454 12.4997 5.11827 12.4997 6.66536C12.5004 7.60462 12.2733 8.53003 11.8378 9.36226C11.4024 10.1945 10.7717 10.9087 9.99968 11.4437L9.54801 13.582C9.48821 13.9762 9.28912 14.3358 8.98685 14.5957C8.68458 14.8557 8.29916 14.9986 7.90051 14.9987H5.43218C5.03352 14.9986 4.6481 14.8557 4.34583 14.5957C4.04357 14.3358 3.84447 13.9762 3.78468 13.582L3.33301 11.4529C2.56075 10.916 1.92997 10.2001 1.49461 9.36637C1.05925 8.53265 0.832248 7.60591 0.83301 6.66536Z" stroke="#003087" strokeWidth="1.66667" strokeLinecap="round" strokeLinejoin="round" />
            <defs>
                <linearGradient id="paint0_linear_2927_71239" x1="-1.94477" y1="-3.01854" x2="13.2925" y2="1.97745" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#003087" />
                    <stop offset="1" stopColor="#003087" />
                </linearGradient>
            </defs>
        </svg>
    </div>

);

export default ReasoningBulbIcon;