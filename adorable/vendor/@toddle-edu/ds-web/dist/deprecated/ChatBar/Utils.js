const MARKUP = "@[__display__](__id__)";
const ADMIN = "admin";
const TEACHER = "teacher";
const REVIEWER = "reviewer";
const OTHER = "";
export const IMAGE_WIDTH = 64;
export const MEDIA_CARD_WIDTH = 184;
export const TRIGGER = "@";
export const STYLES = {
    input: {
        overflow: "auto",
        maxHeight: 132,
        border: "1px solid transparent",
        outline: "none",
        padding: "8px",
        fontWeight: 500,
    },
    highlighter: {
        boxSizing: "border-box",
        overflow: "auto",
        maxHeight: 132,
        padding: "8px",
        fontWeight: 500,
    },
    suggestions: {
        width: "284px",
        list: {
            boxShadow: "0px 9px 18px rgba(0, 46, 57, 0.15)",
            borderRadius: "8px",
            height: "fit-content",
            overflow: "scroll",
            maxHeight: "216px",
            width: "284px",
            padding: "8px 0",
            background: "white",
        },
        item: {
            padding: "0px 8px",
            "&focused": {
                backgroundColor: "#F9F9F9",
            },
        },
    },
};
const formatRole = (value) => {
    return value && "(" + value[0].toUpperCase() + value.slice(1) + ")";
};
const roleHelper = (role, roleToOptionsMap, currentUser) => {
    let temp = roleToOptionsMap.get(role) || [];
    let user = currentUser;
    user.role = [formatRole(role)];
    temp.push(user);
    roleToOptionsMap.set(role, temp);
};
const REGEX = "/@\\[(.+?)\\]\\((.+?)\\)/";
export const displayTransform = (id, display) => {
    return `@${display}`;
};
export const CONFIG = [
    {
        markup: MARKUP,
        regex: REGEX,
        displayTransform: displayTransform,
    },
];
export const getSortedOptions = (options) => {
    const roleToOptionsMap = new Map();
    for (let i = 0; i < options.length; i++) {
        const roles = options[i].role || [];
        if (roles.includes(ADMIN)) {
            roleHelper(ADMIN, roleToOptionsMap, options[i]);
        }
        else if (roles.includes(TEACHER)) {
            roleHelper(TEACHER, roleToOptionsMap, options[i]);
        }
        else if (roles.includes(REVIEWER)) {
            roleHelper(REVIEWER, roleToOptionsMap, options[i]);
        }
        else {
            roleHelper(OTHER, roleToOptionsMap, options[i]);
        }
    }
    let emptyList = [];
    const sortedOptions = emptyList.concat(roleToOptionsMap.get(ADMIN) || [], roleToOptionsMap.get(TEACHER) || [], roleToOptionsMap.get(REVIEWER) || [], roleToOptionsMap.get(OTHER) || []);
    return sortedOptions;
};
export const setScroll = (id) => {
    const element = document.getElementById(id);
    const scroll = ["none", "flex"];
    if (element) {
        if (Math.abs((element === null || element === void 0 ? void 0 : element.scrollLeft) + element.offsetWidth - element.scrollWidth) <= 1) {
            scroll[1] = "none";
        }
        else {
            scroll[1] = "flex";
        }
        if (element.scrollLeft == 0) {
            scroll[0] = "none";
        }
        else {
            scroll[0] = "flex";
        }
    }
    return scroll;
};
//# sourceMappingURL=Utils.js.map