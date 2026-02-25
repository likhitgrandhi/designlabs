import * as React from "react";
function SvgPowerschool3D(props, svgRef) {
    return (React.createElement("svg", Object.assign({ width: 104, height: 104, fill: "none", viewBox: "0 0 104 104", ref: svgRef, "aria-hidden": true }, props),
        React.createElement("g", { filter: "url(#Powerschool3D_svg__filter0_d)" },
            React.createElement("g", { filter: "url(#Powerschool3D_svg__filter1_i)" },
                React.createElement("path", { fill: "#53B9EC", d: "M56.24 29.25h-7.708a.928.928 0 00-.535.172.928.928 0 00-.442.786v42.675h-3.277v-42.65a.918.918 0 00-.919-.944h-5.065a.92.92 0 00-.918.944v43.53a.947.947 0 00.83.982.92.92 0 001.012-.938v-42.68h3.218v42.68a.923.923 0 00.923.919h5.12a.918.918 0 00.918-.919V31.785a.693.693 0 01.693-.693h6.15c8.096 0 14.438 6.465 14.438 14.738S64.336 60.568 56.24 60.568h-1.783v-2.825h.825a11.957 11.957 0 0011.972-11.741c.088-6.666-5.482-12.134-12.168-12.134h-1.548a.924.924 0 00-.933.918v4.854a1.13 1.13 0 001.036 1.007h.929a5.05 5.05 0 015.09 4.78 4.977 4.977 0 01-4.967 5.163h-1.106a.948.948 0 00-.982.83.926.926 0 00.919.983h1.046a6.907 6.907 0 006.931-6.578 6.825 6.825 0 00-6.808-7.02h-.236V35.71h.639c5.654 0 10.4 4.623 10.316 10.277a10.115 10.115 0 01-10.13 9.933h-1.744a.924.924 0 00-.933.924v4.618a.924.924 0 00.923.918h2.702c9.128 0 16.28-7.275 16.28-16.565 0-9.29-7.133-16.565-16.27-16.565z" }))),
        React.createElement("defs", null,
            React.createElement("filter", { id: "Powerschool3D_svg__filter0_d", width: 120, height: 120, x: -16, y: 0, colorInterpolationFilters: "sRGB", filterUnits: "userSpaceOnUse" },
                React.createElement("feFlood", { floodOpacity: 0, result: "BackgroundImageFix" }),
                React.createElement("feColorMatrix", { in: "SourceAlpha", result: "hardAlpha", values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" }),
                React.createElement("feOffset", { dx: -8, dy: 8 }),
                React.createElement("feGaussianBlur", { stdDeviation: 4 }),
                React.createElement("feColorMatrix", { values: "0 0 0 0 0.443137 0 0 0 0 0.443137 0 0 0 0 0.443137 0 0 0 0.4 0" }),
                React.createElement("feBlend", { in2: "BackgroundImageFix", result: "effect1_dropShadow" }),
                React.createElement("feBlend", { in: "SourceGraphic", in2: "effect1_dropShadow", result: "shape" })),
            React.createElement("filter", { id: "Powerschool3D_svg__filter1_i", width: 55.25, height: 55.25, x: 26, y: 22.75, colorInterpolationFilters: "sRGB", filterUnits: "userSpaceOnUse" },
                React.createElement("feFlood", { floodOpacity: 0, result: "BackgroundImageFix" }),
                React.createElement("feBlend", { in: "SourceGraphic", in2: "BackgroundImageFix", result: "shape" }),
                React.createElement("feColorMatrix", { in: "SourceAlpha", result: "hardAlpha", values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" }),
                React.createElement("feOffset", { dx: 3.25, dy: -3.25 }),
                React.createElement("feGaussianBlur", { stdDeviation: 3.25 }),
                React.createElement("feComposite", { in2: "hardAlpha", k2: -1, k3: 1, operator: "arithmetic" }),
                React.createElement("feColorMatrix", { values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.24 0" }),
                React.createElement("feBlend", { in2: "shape", result: "effect1_innerShadow" })))));
}
const ForwardRef = React.forwardRef(SvgPowerschool3D);
const MemoForwardRef = React.memo(ForwardRef);
export default MemoForwardRef;
//# sourceMappingURL=Powerschool3D.js.map