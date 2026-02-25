import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
const SvgUserArrowsFilled = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { d: "M16 18c4.944 0 9.125 3.262 10.511 7.75l.059.216c.256 1.083-.086 2.096-.748 2.823-.691.758-1.726 1.211-2.823 1.211H9c-1.097 0-2.131-.453-2.822-1.21-.706-.776-1.049-1.877-.69-3.04l.14-.418C7.136 21.062 11.208 18 15.998 18zm4.408-13.247a1 1 0 011.275-.412l.09.047.238.138c3.685 2.127 5.178 6.563 3.754 10.396l.889.514a.3.3 0 01.015.51l-3.76 2.482a.3.3 0 01-.464-.269l.27-4.496a.3.3 0 01.45-.242l.834.482a6.572 6.572 0 00-2.987-7.646l-.238-.138-.087-.054a1.002 1.002 0 01-.28-1.312zM16 7a5 5 0 110 10 5 5 0 010-10zm-3.515-3.482a.3.3 0 01.268.465l-2.482 3.76a.3.3 0 01-.51-.016l-.483-.836a6.573 6.573 0 00-1.236 8.116l.138.238.048.091a1.001 1.001 0 01-1.724.995l-.054-.085-.138-.239C4.184 12.322 5.109 7.733 8.259 5.125l-.513-.887a.3.3 0 01.243-.45l4.496-.27z" })));
});
const MemoForwardRef = React.memo(SvgUserArrowsFilled);
MemoForwardRef.displayName = "UserArrows";
export default withSystemIcon(MemoForwardRef);
//# sourceMappingURL=UserArrowsFilled.js.map