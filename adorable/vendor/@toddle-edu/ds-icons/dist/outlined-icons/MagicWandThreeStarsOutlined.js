import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgMagicWandThreeStarsOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { d: "M19.5 2a1 1 0 011 1v1.5H22a1 1 0 110 2h-1.5V8a1 1 0 11-2 0V6.5H17a1 1 0 010-2h1.5V3a1 1 0 011-1zM23 12.5a1 1 0 011-1h1.5V10a1 1 0 012 0v1.5H29a1 1 0 010 2h-1.5V15a1 1 0 11-2 0v-1.5H24a1 1 0 01-1-1zM4 24.5a1 1 0 011-1h1.5V22a1 1 0 012 0v1.5H10a1 1 0 010 2H8.5V27a1 1 0 11-2 0v-1.5H5a1 1 0 01-1-1z" }),
        React.createElement("path", { fillRule: "evenodd", d: "M28.293 27.121a3 3 0 000-4.242L9.121 3.707a3 3 0 00-4.242 0L3.707 4.88a3 3 0 000 4.242L22.88 28.293a3 3 0 004.242 0l1.172-1.172zm-1.414-2.828a1 1 0 010 1.414l-1.172 1.172a1 1 0 01-1.414 0L10.414 13 13 10.414 26.88 24.293zM11.586 9L7.707 5.121a1 1 0 00-1.414 0L5.121 6.293a1 1 0 000 1.414L9 11.586 11.586 9z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgMagicWandThreeStarsOutlined);
MemoForwardRef.displayName = "MagicWandThreeStars";
export default withSystemIcon(MemoForwardRef, "SvgMagicWandThreeStarsOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=MagicWandThreeStarsOutlined.js.map