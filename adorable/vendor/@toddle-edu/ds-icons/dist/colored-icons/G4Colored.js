import * as React from "react";
import withColoredIcon from "../utils/withColoredIcon";
const SvgG4Colored = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { fill: "#016273", d: "M15.783 16.395v4.535c0 .79-.32 1.223-1.11 1.487-1.148.376-2.409.583-3.914.583-4.29 0-7.282-2.879-7.282-7.038C3.477 11.691 6.6 9 10.702 9c1.75 0 3.162.452 4.065 1.11.49.358.583.697.583.998 0 .64-.451 1.11-1.053 1.11-.226 0-.509-.057-.829-.283a4.901 4.901 0 00-2.747-.846c-2.804 0-4.629 2.126-4.629 4.873 0 2.842 1.807 4.912 4.742 4.912.997 0 1.882-.15 2.653-.47v-3.388h-1.881c-.922 0-1.092-.658-1.092-.978 0-.32.17-.979 1.092-.979h2.841c.903 0 1.336.414 1.336 1.336zM23.75 17.957v-5.551h-.037l-3.876 5.551h3.914zm2.221 0h.922c.979 0 1.11.677 1.11.96 0 .3-.131.978-1.11.978h-.922v1.713c0 1.034-.733 1.223-1.11 1.223-.376 0-1.11-.189-1.11-1.223v-1.713h-4.855c-1.242 0-1.468-.865-1.468-1.26 0-.302.094-.678.414-1.13l5.194-7.376c.583-.828 1.11-.96 1.524-.96.452 0 1.411.226 1.411 1.675v7.113z" })));
});
const MemoForwardRef = React.memo(SvgG4Colored);
MemoForwardRef.displayName = "G4";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=G4Colored.js.map