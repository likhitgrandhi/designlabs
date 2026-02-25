import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgUserArrowOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M28.126 31.25c0-12.081 9.793-21.875 21.875-21.875 12.081 0 21.875 9.794 21.875 21.875S62.082 53.125 50 53.125c-15.04 0-27.831 9.66-32.493 23.124-.717 2.072-.197 3.968 1.155 5.468 1.41 1.563 3.726 2.658 6.338 2.658h15.625a3.125 3.125 0 110 6.25H25c-4.292 0-8.327-1.78-10.98-4.723-2.71-3.006-3.96-7.247-2.419-11.698 4.115-11.885 13.593-21.27 25.543-25.253-5.466-3.977-9.02-10.424-9.02-17.701zM50 15.625c-8.63 0-15.625 6.995-15.625 15.625 0 8.63 6.995 15.625 15.625 15.625 8.63 0 15.625-6.996 15.625-15.625 0-8.63-6.996-15.625-15.625-15.625z", clipRule: "evenodd" }),
        React.createElement("path", { fillRule: "evenodd", d: "M75.648 50.915a3.125 3.125 0 00-5.335 2.21v7.813h-1.562c-12.082 0-21.875 9.793-21.875 21.874a3.125 3.125 0 106.25 0c0-1.725 1.399-3.124 3.125-3.124h14.062V87.5a3.125 3.125 0 005.335 2.21l17.188-17.188a3.125 3.125 0 000-4.42L75.647 50.916zM56.25 73.438h17.188a3.126 3.126 0 013.125 3.124v3.394l9.643-9.643-9.643-9.644v3.394a3.126 3.126 0 01-3.125 3.125h-4.687c-5.112 0-9.65 2.454-12.501 6.25z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgUserArrowOutlined);
MemoForwardRef.displayName = "UserArrow";
export default withSystemIcon(MemoForwardRef, "SvgUserArrowOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=UserArrowOutlined.js.map