import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgSetupOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M31.25 37.5c0-17.259 13.99-31.25 31.25-31.25 4.223 0 8.257.84 11.94 2.363a3.125 3.125 0 01.434 5.555 6.276 6.276 0 00-1.169.92L59.375 29.42v11.206H70.58l14.331-14.33c.362-.363.669-.756.92-1.169a3.125 3.125 0 015.556.434A31.166 31.166 0 0193.75 37.5c0 17.259-13.991 31.25-31.25 31.25-4.232 0-8.273-.843-11.96-2.371l-23.33 23.33c-4.673 4.673-12.248 4.673-16.92 0-4.672-4.672-4.672-12.246 0-16.919l23.33-23.33a31.165 31.165 0 01-2.37-11.96zm31.25-25c-13.807 0-25 11.193-25 25 0 4.044.958 7.856 2.657 11.229a3.125 3.125 0 01-.582 3.615L14.71 77.21a5.714 5.714 0 108.081 8.08l24.866-24.865a3.125 3.125 0 013.615-.582A24.882 24.882 0 0062.5 62.5c13.807 0 25-11.193 25-25 0-1.553-.141-3.072-.412-4.544L74.085 45.96a3.125 3.125 0 01-2.21.915H56.25a3.125 3.125 0 01-3.125-3.125V28.125c0-.829.329-1.624.915-2.21l13.004-13.004A25.166 25.166 0 0062.5 12.5z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgSetupOutlined);
MemoForwardRef.displayName = "Setup";
export default withSystemIcon(MemoForwardRef, "SvgSetupOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=SetupOutlined.js.map