import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgHeadGearOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M17.518 16.778c-.457.294-.97.51-1.518.629v.94a1 1 0 01-2 0v-.942a4.637 4.637 0 01-1.516-.629l-.667.667a1 1 0 11-1.414-1.414l.667-.668a4.638 4.638 0 01-.627-1.514h-.94a1 1 0 110-2h.94a4.64 4.64 0 01.627-1.514l-.668-.668a1 1 0 111.414-1.415l.668.668A4.64 4.64 0 0114 8.288v-.941a1 1 0 112 0v.94a4.64 4.64 0 011.518.629l.665-.665a1 1 0 111.415 1.414l-.665.665c.293.457.51.969.629 1.517h.938a1 1 0 110 2h-.938a4.64 4.64 0 01-.63 1.517l.665.665a1 1 0 01-1.414 1.414l-.665-.665zm-5.182-3.931a2.667 2.667 0 015.333-.062 1.062 1.062 0 000 .124 2.658 2.658 0 01-.812 1.854 2.657 2.657 0 01-1.845.75h-.022a2.667 2.667 0 01-2.654-2.666z", clipRule: "evenodd" }),
        React.createElement("path", { fillRule: "evenodd", d: "M15.191 1.847c4.696 0 7.965 3.052 9.114 5.925.982 2.454 1.032 4.452 1.034 5.505l1.266 3.797a2.926 2.926 0 01-1.85 3.7l-.378.127v2.168a3.889 3.889 0 01-3.89 3.889H18.32l-.467 1.398a1.963 1.963 0 01-2.247 1.304l-7.911-1.582a1.963 1.963 0 01-1.56-2.184l.78-5.854c-1.416-1.574-2.361-3.652-2.735-5.764C3.777 12 4.02 9.573 5.186 7.628c2.078-3.463 5.269-5.781 10.005-5.781zm7.257 6.667c-.884-2.21-3.478-4.667-7.257-4.667-3.93 0-6.517 1.854-8.29 4.81-.856 1.427-1.095 3.333-.752 5.27.343 1.933 1.247 3.784 2.527 5.064a1 1 0 01.284.84l-.839 6.293 7.845 1.569.684-2.051a1 1 0 01.949-.684h2.889a1.889 1.889 0 001.889-1.89V20.18a1 1 0 01.683-.949l1.062-.354a.926.926 0 00.586-1.17l-1.317-3.952a1 1 0 01-.051-.316c0-.925 0-2.697-.892-4.925z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgHeadGearOutlined);
MemoForwardRef.displayName = "HeadGear";
export default withSystemIcon(MemoForwardRef, "SvgHeadGearOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=HeadGearOutlined.js.map