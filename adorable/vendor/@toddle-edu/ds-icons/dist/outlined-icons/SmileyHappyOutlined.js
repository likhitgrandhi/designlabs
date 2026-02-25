import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgSmileyHappyOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M32.08 53.237a3.126 3.126 0 00-3.955 3.013c0 12.081 9.794 21.875 21.875 21.875s21.875-9.794 21.875-21.875a3.125 3.125 0 00-3.956-3.013l-.004.002-.02.005-.089.024-.354.094a122.658 122.658 0 01-5.93 1.39C57.8 55.527 53.375 56.25 50 56.25c-3.374 0-7.8-.724-11.523-1.497a122.658 122.658 0 01-5.93-1.39 57.803 57.803 0 01-.353-.095l-.088-.024-.02-.005-.005-.002zm30.715 7.635c.808-.168 1.573-.336 2.28-.496C63.264 67.003 57.2 71.875 50 71.875s-13.265-4.872-15.075-11.499c.707.16 1.472.328 2.28.496C41.002 61.661 45.952 62.5 50 62.5c4.05 0 8.998-.839 12.794-1.628z", clipRule: "evenodd" }),
        React.createElement("path", { d: "M64.063 46.875a4.687 4.687 0 100-9.375 4.687 4.687 0 000 9.375zM40.625 42.188a4.687 4.687 0 11-9.375 0 4.687 4.687 0 019.375 0z" }),
        React.createElement("path", { fillRule: "evenodd", d: "M50 6.25C25.837 6.25 6.25 25.837 6.25 50c0 24.162 19.587 43.75 43.75 43.75 24.162 0 43.75-19.588 43.75-43.75C93.75 25.837 74.162 6.25 50 6.25zM12.5 50c0-20.71 16.79-37.5 37.5-37.5S87.5 29.29 87.5 50 70.71 87.5 50 87.5 12.5 70.71 12.5 50z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgSmileyHappyOutlined);
MemoForwardRef.displayName = "SmileyHappy";
export default withSystemIcon(MemoForwardRef, "SvgSmileyHappyOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=SmileyHappyOutlined.js.map