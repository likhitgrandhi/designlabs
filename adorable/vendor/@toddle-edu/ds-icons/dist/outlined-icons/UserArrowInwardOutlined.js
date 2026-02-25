import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgUserArrowInwardOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M16 3a7 7 0 00-4.11 12.667c-3.74 1.285-6.801 4.312-8.148 8.074-.508 1.422-.116 2.782.748 3.746C5.335 28.43 6.627 29 8 29h8.01a1 1 0 000-2H8c-.836 0-1.575-.35-2.021-.848-.427-.477-.59-1.078-.354-1.737C7.161 20.123 11.31 17 15.855 17c2.367 0 5.64.723 8.347 3.728a1 1 0 101.486-1.338c-1.755-1.95-3.722-3.083-5.598-3.709A7 7 0 0016 3zm-5 7a5 5 0 1110 0 5 5 0 01-10 0z", clipRule: "evenodd" }),
        React.createElement("path", { d: "M19.835 26.907a.999.999 0 01-.062-.333v-.013a.997.997 0 01.301-.715l2.43-2.43a1 1 0 011.415 1.414l-.732.732h1.853a2.048 2.048 0 002.048-2.048 1 1 0 112 0 4.048 4.048 0 01-4.048 4.047h-1.853l.732.732a1 1 0 01-1.415 1.414l-2.438-2.438a.997.997 0 01-.231-.361z" })));
});
const MemoForwardRef = React.memo(SvgUserArrowInwardOutlined);
MemoForwardRef.displayName = "UserArrowInward";
export default withSystemIcon(MemoForwardRef, "SvgUserArrowInwardOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=UserArrowInwardOutlined.js.map