import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgEyeOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M50 18.75c-16.567 0-27.524 6.667-34.307 13.874-3.364 3.574-5.683 7.258-7.17 10.285a30.686 30.686 0 00-1.658 4.025C6.532 47.964 6.25 49.09 6.25 50c0 .91.282 2.036.615 3.066a30.686 30.686 0 001.658 4.025c1.487 3.027 3.806 6.71 7.17 10.285C22.476 74.583 33.433 81.25 50 81.25c16.567 0 27.524-6.667 34.307-13.874 3.364-3.574 5.683-7.258 7.17-10.285.743-1.514 1.29-2.886 1.658-4.025.333-1.03.615-2.156.615-3.066 0-.91-.282-2.036-.615-3.066-.368-1.139-.915-2.511-1.658-4.025-1.487-3.027-3.806-6.71-7.17-10.285C77.524 25.417 66.567 18.75 50 18.75zM12.512 50.02l-.004-.02.004-.02a9.17 9.17 0 01.3-1.125c.268-.827.697-1.92 1.321-3.19 1.247-2.54 3.226-5.691 6.111-8.758a36.336 36.336 0 018.87-6.901A24.883 24.883 0 0025 43.75c0 13.807 11.193 25 25 25s25-11.193 25-25c0-5.077-1.513-9.8-4.114-13.744a36.336 36.336 0 018.87 6.901c2.885 3.067 4.864 6.219 6.111 8.758a24.501 24.501 0 011.32 3.19c.208.643.278 1.004.301 1.125l.004.02-.004.02c-.023.12-.093.482-.3 1.125-.268.827-.697 1.92-1.321 3.19-1.247 2.54-3.226 5.691-6.111 8.758C74.039 69.167 64.683 75 50 75s-24.039-5.833-29.756-11.907c-2.885-3.067-4.864-6.219-6.111-8.758-.624-1.27-1.053-2.363-1.32-3.19a9.167 9.167 0 01-.301-1.125zM50 25c-10.355 0-18.75 8.395-18.75 18.75S39.645 62.5 50 62.5s18.75-8.395 18.75-18.75S60.355 25 50 25z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgEyeOutlined);
MemoForwardRef.displayName = "Eye";
export default withSystemIcon(MemoForwardRef, "SvgEyeOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=EyeOutlined.js.map