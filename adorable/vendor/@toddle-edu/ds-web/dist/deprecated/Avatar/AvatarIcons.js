import React from "react";
const AvatarIconSizeMap = {
    "x-large": 56,
    medium: 40,
    small: 32,
    "x-small": 24,
    "xx-small": 20,
    "xxx-small": 16,
};
export const IndividualAvatarSquareIcon = (props) => {
    var _a;
    return (React.createElement("svg", { className: props.className, viewBox: "0 0 40 40", style: {
            minWidth: AvatarIconSizeMap[(_a = props.size) !== null && _a !== void 0 ? _a : "small"],
        }, "aria-hidden": true },
        React.createElement("mask", { id: "individual-avatar-square-icon", style: { maskType: "alpha" }, maskUnits: "userSpaceOnUse", x: "0", y: "0", width: "40", height: "40" },
            React.createElement("rect", { width: "40", height: "40", rx: "5" })),
        React.createElement("g", { mask: "url(#individual-avatar-square-icon)" },
            React.createElement("path", { d: "M20 23.75C24.1421 23.75 27.5 20.3921 27.5 16.25C27.5 12.1079 24.1421 8.75 20 8.75C15.8579 8.75 12.5 12.1079 12.5 16.25C12.5 20.3921 15.8579 23.75 20 23.75Z" }),
            React.createElement("rect", { x: "5", y: "26.25", width: "30", height: "30", rx: "12.5" }))));
};
export const IndividualAvatarCircleIcon = (props) => {
    return (React.createElement("svg", { className: props.className, viewBox: "0 0 40 40", "aria-hidden": true },
        React.createElement("mask", { id: "individiual-avatar-circle-icon", style: { maskType: "alpha" }, maskUnits: "userSpaceOnUse", x: "0", y: "0", width: "40", height: "40" },
            React.createElement("path", { d: "M38.75 20C38.75 30.3553 30.3553 38.75 20 38.75C9.64466 38.75 1.25 30.3553 1.25 20C1.25 9.64466 9.64466 1.25 20 1.25C30.3553 1.25 38.75 9.64466 38.75 20Z", stroke: "#E3E3FC", strokeWidth: "2.5", strokeMiterlimit: "10" })),
        React.createElement("g", { mask: "url(#individiual-avatar-circle-icon)" },
            React.createElement("path", { d: "M20 23.75C24.1421 23.75 27.5 20.3921 27.5 16.25C27.5 12.1079 24.1421 8.75 20 8.75C15.8579 8.75 12.5 12.1079 12.5 16.25C12.5 20.3921 15.8579 23.75 20 23.75Z" }),
            React.createElement("rect", { x: "5", y: "26.25", width: "30", height: "30", rx: "12.5" }))));
};
export const GroupAvatarIcon = (props) => {
    return (React.createElement("svg", { className: props.className, viewBox: "0 0 40 40", "aria-hidden": true },
        React.createElement("path", { d: "M15 27.2917C15 23.6098 17.9848 20.625 21.6667 20.625H23.3333C27.0152 20.625 30 23.6098 30 27.2917C30 27.7519 29.6269 28.125 29.1667 28.125H15.8333C15.3731 28.125 15 27.7519 15 27.2917Z" }),
        React.createElement("path", { d: "M22.5 19.375C24.5711 19.375 26.25 17.6961 26.25 15.625C26.25 13.5539 24.5711 11.875 22.5 11.875C20.4289 11.875 18.75 13.5539 18.75 15.625C18.75 17.6961 20.4289 19.375 22.5 19.375Z" }),
        React.createElement("path", { d: "M17.1429 19.375C17.8628 19.375 18.5495 19.517 19.1766 19.7745C16.5389 20.6478 14.5159 22.8707 13.9257 25.625H10.8929C10.3997 25.625 10 25.2253 10 24.7321C10 21.7735 12.3985 19.375 15.3571 19.375H17.1429Z" }),
        React.createElement("path", { d: "M16.25 13.125C16.8699 13.125 17.4371 13.3506 17.874 13.7242C17.6329 14.3102 17.5 14.9521 17.5 15.625C17.5 16.2979 17.6329 16.9398 17.874 17.5258C17.4371 17.8994 16.8699 18.125 16.25 18.125C14.8693 18.125 13.75 17.0057 13.75 15.625C13.75 14.2443 14.8693 13.125 16.25 13.125Z" })));
};
//# sourceMappingURL=AvatarIcons.js.map