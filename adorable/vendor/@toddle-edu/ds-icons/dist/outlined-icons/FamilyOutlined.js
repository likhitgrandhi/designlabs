import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgFamilyOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M40.624 53.125c-13.615 0-24.978 9.678-27.57 22.533-.123.614.05 1.158.48 1.615.46.489 1.209.852 2.09.852H63.5v6.25H15.624c-4.961 0-9.855-4.204-8.696-9.953C9.308 62.62 17.73 53.006 28.83 48.952c-4.243-3.438-6.956-8.69-6.956-14.577 0-10.355 8.395-18.75 18.75-18.75 10.356 0 18.75 8.395 18.75 18.75 0 5.887-2.712 11.14-6.956 14.577a34.26 34.26 0 016.974 3.495c.352-6.589 5.806-11.822 12.482-11.822 6.904 0 12.5 5.596 12.5 12.5s-5.596 12.5-12.5 12.5c-2.157 0-4.186-.546-5.957-1.508l-2.003 1.36c-5.064-7.46-13.606-12.352-23.29-12.352zm.009-6.25h-.009c-6.903 0-12.5-5.596-12.5-12.5 0-6.903 5.597-12.5 12.5-12.5 6.904 0 12.5 5.597 12.5 12.5 0 6.9-5.592 12.496-12.491 12.5zm24.991 6.25a6.25 6.25 0 1112.5 0 6.25 6.25 0 01-12.5 0z", clipRule: "evenodd" }),
        React.createElement("path", { fillRule: "evenodd", d: "M56.56 78.125h30.627c-1.446-7.131-7.755-12.5-15.313-12.5-7.557 0-13.867 5.369-15.313 12.5zm30.943 0H87.5h.002zm-31.256 0h-.002.002zm-5.948-.502c1.73-10.355 10.728-18.248 21.575-18.248 10.848 0 19.845 7.893 21.575 18.248.662 3.961-2.669 6.752-5.95 6.752h-31.25c-3.282 0-6.612-2.79-5.95-6.752z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgFamilyOutlined);
MemoForwardRef.displayName = "Family";
export default withSystemIcon(MemoForwardRef, "SvgFamilyOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=FamilyOutlined.js.map