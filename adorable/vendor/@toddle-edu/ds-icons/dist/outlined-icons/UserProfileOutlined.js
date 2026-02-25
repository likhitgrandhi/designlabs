import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgUserProfileOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M50 9.375c-12.081 0-21.875 9.794-21.875 21.875 0 7.277 3.553 13.724 9.02 17.7-14.072 4.691-24.718 16.87-27.213 31.811-.946 5.664 3.81 9.864 8.818 9.864h62.5c5.007 0 9.764-4.2 8.818-9.864-2.496-14.94-13.141-27.12-27.213-31.81 5.467-3.977 9.02-10.424 9.02-17.701C71.875 19.169 62.08 9.375 50 9.375zM34.375 31.25c0-8.63 6.995-15.625 15.625-15.625 8.63 0 15.625 6.996 15.625 15.625 0 8.63-6.996 15.625-15.625 15.625-8.63 0-15.625-6.995-15.625-15.625zM16.096 81.791C18.813 65.524 32.962 53.125 50 53.125c17.038 0 31.186 12.399 33.903 28.666.192 1.146-.757 2.584-2.653 2.584h-62.5c-1.897 0-2.845-1.438-2.654-2.584z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgUserProfileOutlined);
MemoForwardRef.displayName = "UserProfile";
export default withSystemIcon(MemoForwardRef, "SvgUserProfileOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=UserProfileOutlined.js.map