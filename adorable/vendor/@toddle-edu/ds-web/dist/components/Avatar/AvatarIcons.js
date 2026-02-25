import React from "react";
const AvatarIconSizeMap = {
    "x-large": 56,
    large: 44,
    medium: 36,
    small: 28,
    "x-small": 24,
    "xx-small": 20,
    "xxx-small": 16,
};
const AvatarGroupIconSizeMap = {
    "x-large": 40,
    large: 28,
    medium: 24,
    small: 20,
    "x-small": 16,
    "xx-small": 12,
    "xxx-small": 10,
};
const IconSizeMap = {
    "x-large": "x-small",
    large: "xx-small",
    medium: "xx-small",
    small: "xxx-small",
    "x-small": "xxxx-small",
    "xx-small": "xxxx-small",
    "xxx-small": "xxxx-small",
};
export const IndividualAvatarIconV2 = (props) => {
    const { size = "small", className } = props;
    return (React.createElement("svg", { className: className, style: {
            width: AvatarIconSizeMap[size],
            height: AvatarIconSizeMap[size],
        }, xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 16 16", "aria-hidden": true },
        React.createElement("path", { d: "M8 8.5C6.48581 8.5 5.16813 9.34135 4.48894 10.5821C3.95855 11.551 4.89543 12.5 6 12.5H10C11.1046 12.5 12.0414 11.551 11.5111 10.5821C10.8319 9.34135 9.51419 8.5 8 8.5Z" }),
        React.createElement("path", { d: "M8 7.5C9.10457 7.5 10 6.60457 10 5.5C10 4.39543 9.10457 3.5 8 3.5C6.89543 3.5 6 4.39543 6 5.5C6 6.60457 6.89543 7.5 8 7.5Z" })));
};
export const GroupAvatarIconV2 = (props) => {
    const { size = "small", className } = props;
    return (React.createElement("svg", { className: className, style: {
            width: AvatarGroupIconSizeMap[size],
            height: AvatarGroupIconSizeMap[size],
        }, xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 12 12", "aria-hidden": true },
        React.createElement("path", { fillRule: "evenodd", clipRule: "evenodd", d: "M5.37272 4.125C5.37272 4.95343 4.70115 5.625 3.87272 5.625C3.04429 5.625 2.37272 4.95343 2.37272 4.125C2.37272 3.29657 3.04429 2.625 3.87272 2.625C4.70115 2.625 5.37272 3.29657 5.37272 4.125ZM9.49772 4.125C9.49772 4.95343 8.82615 5.625 7.99772 5.625C7.16929 5.625 6.49772 4.95343 6.49772 4.125C6.49772 3.29657 7.16929 2.625 7.99772 2.625C8.82615 2.625 9.49772 3.29657 9.49772 4.125ZM3.87272 6.375C2.73708 6.375 1.74882 7.00601 1.23943 7.93654C0.841635 8.66321 1.54429 9.375 2.37272 9.375H5.37272C6.20115 9.375 6.90381 8.66321 6.50601 7.93654C5.99662 7.00601 5.00836 6.375 3.87272 6.375ZM7.16388 7.57641C7.52016 8.22723 7.38392 8.90096 7.00293 9.375H9.49771C10.3261 9.375 11.0288 8.66321 10.631 7.93654C10.1216 7.00601 9.13335 6.375 7.99771 6.375C7.47206 6.375 6.97798 6.51019 6.54835 6.7477C6.78969 6.99345 6.99735 7.2722 7.16388 7.57641Z" })));
};
export const IconAvatar = (props) => {
    const { size = "medium", className, icon } = props;
    return React.cloneElement(icon, {
        className,
        size: IconSizeMap[size],
        overrideVariantStyles: true,
    });
};
//# sourceMappingURL=AvatarIcons.js.map