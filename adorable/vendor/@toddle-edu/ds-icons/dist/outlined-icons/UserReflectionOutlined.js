import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgUserReflectionOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M60.42 11.799l4.586 6.945c.572.866 1.78.924 2.445.208 7.271 5.604 9.902 15.403 6.513 23.858l-.632-.365a1.562 1.562 0 00-2.341 1.26l-.499 8.307c-.077 1.285 1.346 2.107 2.421 1.398l6.945-4.586c.97-.64.926-2.076-.08-2.657l-.358-.207c5.047-11.456 1.428-25.036-8.79-32.434l.755-1.308a1.563 1.563 0 00-1.26-2.341l-8.307-.499c-1.285-.077-2.107 1.346-1.398 2.42zM35.911 9.714l-8.307.5a1.562 1.562 0 00-1.26 2.34l.208.359c-10.1 7.398-13.755 20.968-8.605 32.484l-1.308.755a1.562 1.562 0 00-.08 2.657l6.945 4.586c1.074.71 2.498-.113 2.42-1.398l-.498-8.307a1.564 1.564 0 00-2.013-1.403c-3.495-8.489-.874-18.29 6.288-23.919l.365.632a1.563 1.563 0 002.657.08l4.586-6.945c.71-1.074-.112-2.498-1.398-2.42z" }),
        React.createElement("path", { fillRule: "evenodd", d: "M49.496 19.74c-8.629 0-15.625 6.995-15.625 15.624 0 8.63 6.996 15.625 15.625 15.625 8.63 0 15.625-6.995 15.625-15.625 0-8.63-6.995-15.625-15.625-15.625zm-9.375 15.624a9.375 9.375 0 1118.75 0 9.375 9.375 0 01-18.75 0zM49.496 54.114c-14.24 0-26.45 8.658-31.668 20.985-1.867 4.41-.728 8.712 1.957 11.756 2.613 2.961 6.669 4.76 10.962 4.76h37.5c4.292 0 8.348-1.799 10.961-4.76 2.686-3.044 3.824-7.346 1.957-11.756-5.218-12.327-17.428-20.985-31.669-20.985zM23.583 77.536c4.274-10.097 14.271-17.172 25.913-17.172 11.643 0 21.64 7.075 25.914 17.172.824 1.947.394 3.73-.888 5.184-1.355 1.535-3.664 2.644-6.276 2.644h-37.5c-2.61 0-4.92-1.109-6.275-2.644-1.282-1.453-1.712-3.237-.888-5.184z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgUserReflectionOutlined);
MemoForwardRef.displayName = "UserReflection";
export default withSystemIcon(MemoForwardRef, "SvgUserReflectionOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=UserReflectionOutlined.js.map