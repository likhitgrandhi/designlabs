import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
const SvgUserShareFilled = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("g", { fillRule: "evenodd", clipRule: "evenodd" },
            React.createElement("path", { d: "M17 21.5a3 3 0 116 0 3 3 0 01-6 0zM24 26a3 3 0 116 0 3 3 0 01-6 0z" }),
            React.createElement("path", { d: "M25.832 25.555a1 1 0 00-.277-1.387l-3-2a1 1 0 00-1.11 1.664l3 2a1 1 0 001.387-.277zM24 17a3 3 0 116 0 3 3 0 01-6 0z" }),
            React.createElement("path", { d: "M9 10a7 7 0 119.985 6.334l.157.037a5.201 5.201 0 102.324 10.12l.387.257c.09.627.293 1.218.586 1.752H7c-2.209 0-4.06-1.838-3.342-3.927a12.43 12.43 0 013.15-4.912 13.149 13.149 0 016.208-3.327A7.001 7.001 0 019 10zm18.718 13.087c.24.482.45.978.624 1.486.684 1.987-.958 3.747-3.02 3.914a3.013 3.013 0 01-1.289-2.037 3.018 3.018 0 010-.893l-2.355-1.57a2.945 2.945 0 01-.17.107l-.016.01a2.99 2.99 0 01-2.387.26 3.001 3.001 0 112.387-5.467l.015.009c.058.034.115.07.17.107l2.355-1.57c.598.377.513 1.237 1.043 1.709l-2.206 1.47A2.938 2.938 0 0123 21.5a3.01 3.01 0 01-.08.688l-.007.033a2.938 2.938 0 01-.044.157l2.109 1.406a2.99 2.99 0 012.74-.697z" }))));
});
const MemoForwardRef = React.memo(SvgUserShareFilled);
MemoForwardRef.displayName = "UserShare";
export default withSystemIcon(MemoForwardRef);
//# sourceMappingURL=UserShareFilled.js.map