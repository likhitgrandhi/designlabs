import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgSoupOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { d: "M15.928 3.629a1 1 0 10-1.856.742l.33.827c.297.742.21 1.582-.234 2.247a4.427 4.427 0 00-.427 4.1l.33.826a1 1 0 101.857-.742l-.33-.826a2.427 2.427 0 01.234-2.248 4.427 4.427 0 00.427-4.1l-.33-.826z" }),
        React.createElement("path", { fillRule: "evenodd", d: "M27.707 8.293a1 1 0 010 1.414L23.414 14H28a1 1 0 011 1v.528a13.29 13.29 0 01-8.032 12.205l-.244.105c-.13.057-.261.11-.393.162h.169a1 1 0 110 2h-10a1 1 0 110-2h.569A12.7 12.7 0 013 16.175V15a1 1 0 011-1h16.586l5.707-5.707a1 1 0 011.414 0zM5 16.175V16h21.99a11.29 11.29 0 01-6.813 9.897l-.244.105A10.7 10.7 0 015 16.175z", clipRule: "evenodd" }),
        React.createElement("path", { d: "M11.195 6.048a1 1 0 011.257.647l.177.55c.289.905.2 1.888-.247 2.726-.192.36-.23.784-.106 1.174l.176.55a1 1 0 11-1.904.61l-.177-.55c-.289-.905-.2-1.888.247-2.726.192-.36.23-.784.106-1.174l-.176-.55a1 1 0 01.647-1.257zM19.452 6.695a1 1 0 10-1.904.61l.176.55c.125.39.086.813-.106 1.174a3.514 3.514 0 00-.247 2.725l.177.55a1 1 0 101.904-.609l-.176-.55a1.514 1.514 0 01.106-1.174c.447-.838.536-1.821.247-2.725l-.177-.55z" })));
});
const MemoForwardRef = React.memo(SvgSoupOutlined);
MemoForwardRef.displayName = "Soup";
export default withSystemIcon(MemoForwardRef, "SvgSoupOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=SoupOutlined.js.map