import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgAiOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M50.875 58.25H30.562l-3.187 7.688c-.5 1.25-1.125 2.062-1.875 2.437-.708.375-1.396.563-2.063.563-1.083 0-2.02-.334-2.812-1-.75-.709-1.125-1.667-1.125-2.876 0-.333.042-.666.125-1 .083-.374.23-.812.438-1.312L36 27.312c.375-.833.77-1.5 1.188-2 .416-.5.833-.875 1.25-1.125.416-.25.833-.416 1.25-.5a6.065 6.065 0 011.187-.125c.375 0 .77.042 1.188.125.416.084.833.25 1.25.5.458.25.895.625 1.312 1.125.417.5.813 1.167 1.188 2l15.812 35.313c.208.5.333.938.375 1.313.083.374.125.687.125.937 0 1.292-.417 2.292-1.25 3-.792.708-1.73 1.063-2.813 1.063-.666 0-1.374-.188-2.124-.563-.709-.375-1.334-1.208-1.876-2.5l-3.187-7.625zm-17.5-6.75h14.75l-7.313-17.75-7.437 17.75zM78.375 64.5c0 .958-.146 1.73-.438 2.313-.291.541-.645.979-1.062 1.312a2.544 2.544 0 01-1.25.625c-.458.125-.854.188-1.188.188-.333 0-.729-.063-1.187-.188-.458-.083-.896-.292-1.313-.625-.374-.333-.708-.77-1-1.313-.291-.583-.437-1.354-.437-2.312V28c0-.917.146-1.667.438-2.25.291-.583.624-1.042 1-1.375.416-.333.854-.542 1.312-.625.458-.125.854-.188 1.188-.188.333 0 .729.063 1.187.188.458.083.875.292 1.25.625.417.333.77.792 1.063 1.375.291.583.437 1.333.437 2.25v36.5z" })));
});
const MemoForwardRef = React.memo(SvgAiOutlined);
MemoForwardRef.displayName = "Ai";
export default withSystemIcon(MemoForwardRef, "SvgAiOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=AiOutlined.js.map