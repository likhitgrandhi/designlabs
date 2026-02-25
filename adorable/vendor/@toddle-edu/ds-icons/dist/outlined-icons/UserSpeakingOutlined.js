import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgUserSpeakingOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M13.129 13.98a1 1 0 011-1h2.775a5 5 0 10-.889 2H14.13a1 1 0 01-1-1zm5.207 1a7 7 0 11-12.67-5.962 7 7 0 0112.67 5.963z", clipRule: "evenodd" }),
        React.createElement("path", { fillRule: "evenodd", d: "M2.283 22.807c2.11-3.51 5.873-5.903 10.217-5.903s8.108 2.392 10.217 5.903a3.588 3.588 0 01-.107 3.915c-.715 1.05-1.941 1.71-3.294 1.71H5.684c-1.353 0-2.578-.66-3.294-1.71a3.588 3.588 0 01-.107-3.915zm1.797 1.079C5.844 20.95 8.956 19 12.5 19c3.544 0 6.656 1.95 8.42 4.886.69 1.147-.265 2.45-1.604 2.45H5.684c-1.339 0-2.294-1.303-1.604-2.45zM21.293 15.293a4.657 4.657 0 000-6.586 1 1 0 011.414-1.414c2.6 2.6 2.6 6.814 0 9.414a1 1 0 01-1.414-1.414z", clipRule: "evenodd" }),
        React.createElement("path", { fillRule: "evenodd", d: "M25.293 17.293a7.485 7.485 0 000-10.586 1 1 0 011.414-1.414 9.485 9.485 0 010 13.414 1 1 0 01-1.414-1.414z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgUserSpeakingOutlined);
MemoForwardRef.displayName = "UserSpeaking";
export default withSystemIcon(MemoForwardRef, "SvgUserSpeakingOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=UserSpeakingOutlined.js.map