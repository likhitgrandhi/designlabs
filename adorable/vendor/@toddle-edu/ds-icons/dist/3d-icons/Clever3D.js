import * as React from "react";
function SvgClever3D(props, svgRef) {
    return (React.createElement("svg", Object.assign({ width: 104, height: 104, fill: "none", viewBox: "0 0 104 104", ref: svgRef, "aria-hidden": true }, props),
        React.createElement("g", { filter: "url(#Clever3D_svg__filter0_d)" },
            React.createElement("path", { fill: "#4374F6", d: "M52.145 30.878h16.971c2.046 0 3.416 1.252 3.887 3.166.085.364.126.736.122 1.11V68.85c0 2.459-1.556 4.27-4.024 4.271-11.314.005-22.63.005-33.945 0-2.47.002-4.281-1.807-4.281-4.266V35.16c0-2.502 1.784-4.277 4.296-4.282 5.658-.004 11.316-.004 16.974 0zm1.431 35.207c1.12.006 2.238-.094 3.34-.3 3.115-.57 5.633-2.181 7.787-4.44.19-.201.131-.302-.03-.465a294.285 294.285 0 01-3.35-3.398c-.25-.257-.382-.27-.65-.023-1.726 1.586-3.656 2.759-6.07 2.946-3.074.237-5.567-.81-7.367-3.338-1.382-1.945-1.818-4.155-1.579-6.5.202-1.984.924-3.766 2.335-5.194 2.488-2.517 5.46-2.997 8.743-1.899 1.452.485 2.672 1.373 3.81 2.375.16.142.272.233.461.01a385.663 385.663 0 013.503-4.047c.144-.166.176-.263 0-.433-1.297-1.235-2.732-2.256-4.388-2.94-2.508-1.03-5.125-1.311-7.81-1.09-3.46.287-6.522 1.549-8.942 4.052-4.046 4.19-5.118 9.21-3.52 14.725 1.765 6.125 7.244 10 13.726 9.96l.001-.001z" }),
            React.createElement("path", { fill: "#FDFEFE", d: "M53.575 66.087c-6.48.039-11.964-3.836-13.73-9.96-1.594-5.515-.522-10.535 3.526-14.722 2.42-2.504 5.484-3.765 8.942-4.052 2.681-.221 5.299.06 7.81 1.089 1.661.681 3.092 1.702 4.383 2.939.179.17.147.268 0 .433a593.265 593.265 0 00-3.503 4.047c-.19.223-.3.132-.46-.01-1.14-1.002-2.359-1.89-3.811-2.375-3.284-1.098-6.256-.618-8.743 1.9-1.413 1.427-2.134 3.209-2.335 5.193-.237 2.346.2 4.555 1.579 6.5 1.797 2.528 4.294 3.572 7.367 3.338 2.41-.187 4.343-1.36 6.07-2.946.268-.25.402-.234.649.023 1.102 1.146 2.227 2.272 3.35 3.398.166.166.222.264.03.465-2.153 2.259-4.671 3.87-7.787 4.44-1.1.206-2.217.306-3.337.3z" })),
        React.createElement("defs", null,
            React.createElement("filter", { id: "Clever3D_svg__filter0_d", width: 120, height: 120, x: -16, y: 0, colorInterpolationFilters: "sRGB", filterUnits: "userSpaceOnUse" },
                React.createElement("feFlood", { floodOpacity: 0, result: "BackgroundImageFix" }),
                React.createElement("feColorMatrix", { in: "SourceAlpha", result: "hardAlpha", values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" }),
                React.createElement("feOffset", { dx: -8, dy: 8 }),
                React.createElement("feGaussianBlur", { stdDeviation: 4 }),
                React.createElement("feColorMatrix", { values: "0 0 0 0 0.443137 0 0 0 0 0.443137 0 0 0 0 0.443137 0 0 0 0.4 0" }),
                React.createElement("feBlend", { in2: "BackgroundImageFix", result: "effect1_dropShadow" }),
                React.createElement("feBlend", { in: "SourceGraphic", in2: "effect1_dropShadow", result: "shape" })))));
}
const ForwardRef = React.forwardRef(SvgClever3D);
const MemoForwardRef = React.memo(ForwardRef);
export default MemoForwardRef;
//# sourceMappingURL=Clever3D.js.map