import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgUserTickOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M28.125 31.25c0-12.081 9.794-21.875 21.875-21.875s21.875 9.794 21.875 21.875S62.08 53.125 50 53.125c-15.04 0-27.831 9.66-32.493 23.124-.717 2.072-.197 3.968 1.155 5.468 1.41 1.563 3.726 2.658 6.338 2.658h25a3.125 3.125 0 110 6.25H25c-4.292 0-8.327-1.78-10.98-4.723-2.71-3.006-3.96-7.247-2.419-11.698 4.115-11.885 13.593-21.27 25.543-25.253-5.466-3.977-9.02-10.424-9.02-17.701zM50 15.625c-8.63 0-15.625 6.995-15.625 15.625 0 8.63 6.995 15.625 15.625 15.625 8.63 0 15.625-6.996 15.625-15.625 0-8.63-6.996-15.625-15.625-15.625z", clipRule: "evenodd" }),
        React.createElement("path", { d: "M70.96 77.21l21.875-21.875a3.125 3.125 0 10-4.42-4.42L68.75 70.581l-7.166-7.166a3.125 3.125 0 10-4.419 4.42l9.375 9.375a3.125 3.125 0 004.42 0z" })));
});
const MemoForwardRef = React.memo(SvgUserTickOutlined);
MemoForwardRef.displayName = "UserTick";
export default withSystemIcon(MemoForwardRef, "SvgUserTickOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=UserTickOutlined.js.map