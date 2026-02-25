import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
const SvgUserArrowInwardFilled = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { stroke: "#707070", strokeMiterlimit: 10, strokeWidth: 2, d: "M16 16a6 6 0 100-12 6 6 0 000 12zM12.072 16.657a12.033 12.033 0 00-7.415 7.415C3.935 26.16 5.791 28 8 28h8v-8c0-2.21-1.84-4.065-3.928-3.343z" }),
        React.createElement("path", { d: "M19.746 26.907a.997.997 0 01-.061-.333v-.013a.997.997 0 01.3-.715l2.431-2.43a1 1 0 011.414 1.414l-.73.732h1.852A2.048 2.048 0 0027 23.514a1 1 0 112 0 4.048 4.048 0 01-4.048 4.047h-1.853l.731.732a1 1 0 01-1.414 1.414l-2.438-2.438a.995.995 0 01-.232-.361z" }),
        React.createElement("path", { d: "M20.156 15.687a7.013 7.013 0 10-8.263-.014c-1.432.445-3.842 1.564-5.897 4.01-1.859 2.214-2.367 3.393-2.464 5.4-.096 2.006 1.81 3.65 3.655 3.858 1.478.167 5.179.114 6.834.077h4.896c-.404-.264-1.215-1.123-1.226-2.454-.009-1.138.372-1.539.928-2.123.095-.1.195-.205.298-.32l2.21-2.228c.206-.242.88-.736 1.933-.779 1.052-.043 1.986.653 2.322 1.007.076-.166.325-.58.711-.913.387-.333.653-.425.738-.43-.967-1.3-2.435-3.259-5.401-4.579a12.782 12.782 0 00-1.274-.512z" })));
});
const MemoForwardRef = React.memo(SvgUserArrowInwardFilled);
MemoForwardRef.displayName = "UserArrowInward";
export default withSystemIcon(MemoForwardRef);
//# sourceMappingURL=UserArrowInwardFilled.js.map