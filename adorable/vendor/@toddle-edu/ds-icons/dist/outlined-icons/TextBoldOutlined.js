import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgTextBoldOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M18.75 10.938a4.688 4.688 0 00-4.688 4.687v68.75a4.688 4.688 0 004.688 4.688h45.313c12.08 0 21.874-9.794 21.874-21.876 0-8.545-4.9-15.945-12.043-19.546a21.796 21.796 0 005.793-14.828c0-12.082-9.793-21.876-21.874-21.876H18.75zm39.063 34.374c6.903 0 12.5-5.596 12.5-12.5 0-6.903-5.597-12.5-12.5-12.5H23.437v25h34.376zm-34.376 9.376v25h40.626c6.903 0 12.5-5.597 12.5-12.5 0-6.904-5.597-12.5-12.5-12.5H23.437z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgTextBoldOutlined);
MemoForwardRef.displayName = "TextBold";
export default withSystemIcon(MemoForwardRef, "SvgTextBoldOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=TextBoldOutlined.js.map