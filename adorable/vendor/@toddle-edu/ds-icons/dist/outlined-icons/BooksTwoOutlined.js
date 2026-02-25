import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgBooksTwoOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { d: "M12 21.74a1 1 0 110 2H4a1 1 0 110-2h8z" }),
        React.createElement("path", { d: "M11 5a1 1 0 00-1-1H6a1 1 0 00-1 1v22a1 1 0 001 1h4a1 1 0 001-1V5zm2 22a3 3 0 01-3 3H6a3 3 0 01-3-3V5a3 3 0 013-3h4a3 3 0 013 3v22z" }),
        React.createElement("path", { d: "M19.062 9.232a1 1 0 00-1.366-.366l-3.464 2a1 1 0 00-.366 1.366l9 15.588a1 1 0 001.366.366l3.464-2a1 1 0 00.366-1.366l-9-15.588zM29.794 23.82a3 3 0 01-1.098 4.099l-3.464 2a3 3 0 01-4.098-1.099l-9-15.588a3 3 0 011.098-4.098l3.464-2a3 3 0 014.098 1.098l9 15.588z" }),
        React.createElement("path", { d: "M26.428 20.134l.09-.047a1 1 0 01.996 1.724l-.086.055L21 25.577a1 1 0 11-1-1.732l6.428-3.711z" })));
});
const MemoForwardRef = React.memo(SvgBooksTwoOutlined);
MemoForwardRef.displayName = "BooksTwo";
export default withSystemIcon(MemoForwardRef, "SvgBooksTwoOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=BooksTwoOutlined.js.map