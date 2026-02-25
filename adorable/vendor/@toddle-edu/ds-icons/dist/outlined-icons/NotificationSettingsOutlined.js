import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgNotificationSettingsOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 101", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M46.884 10.176a3.134 3.134 0 10-6.268 0v2.998c-3.654.363-7.168 1.537-10.86 3.278l-.007.003c-10.502 4.988-17.258 15.056-17.258 26.41v32.927H9.375a3.134 3.134 0 000 6.268h19.058c1.46 7.115 7.784 12.5 15.317 12.5s13.858-5.385 15.317-12.5h19.058a3.134 3.134 0 000-6.268H75.01V66.51a3.134 3.134 0 00-6.268 0v9.282H18.759V42.865c0-8.755 5.196-16.717 13.675-20.745 3.306-1.56 6.11-2.444 8.825-2.71 2.687-.265 5.458.06 8.712 1.153a3.134 3.134 0 101.996-5.942 30.806 30.806 0 00-5.083-1.264v-3.181zM43.75 88.292c-4.046 0-7.522-2.613-8.821-6.232h17.643c-1.3 3.62-4.775 6.232-8.822 6.232z", clipRule: "evenodd" }),
        React.createElement("path", { fillRule: "evenodd", d: "M71.874 15.284a3.134 3.134 0 013.134 3.134v3.43a15.545 15.545 0 015.483 2.273l2.427-2.427a3.134 3.134 0 014.432 4.432l-2.427 2.427a15.546 15.546 0 012.271 5.48h3.43a3.134 3.134 0 010 6.27h-3.43a15.545 15.545 0 01-2.272 5.481l2.426 2.426a3.134 3.134 0 01-4.433 4.432l-2.426-2.425a15.545 15.545 0 01-5.48 2.271v3.43a3.134 3.134 0 01-6.27 0v-3.43a15.545 15.545 0 01-5.48-2.271l-2.425 2.425A3.134 3.134 0 0156.4 48.21l2.425-2.425a15.545 15.545 0 01-2.272-5.483h-3.43a3.134 3.134 0 010-6.268h3.43a15.545 15.545 0 012.271-5.48l-2.428-2.428a3.134 3.134 0 014.433-4.433l2.427 2.428a15.546 15.546 0 015.483-2.273v-3.43a3.134 3.134 0 013.134-3.134zm-6.57 28.559a2.775 2.775 0 00-.104-.104 9.366 9.366 0 116.679 2.794h-.005a9.336 9.336 0 01-6.57-2.69z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgNotificationSettingsOutlined);
MemoForwardRef.displayName = "NotificationSettings";
export default withSystemIcon(MemoForwardRef, "SvgNotificationSettingsOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=NotificationSettingsOutlined.js.map