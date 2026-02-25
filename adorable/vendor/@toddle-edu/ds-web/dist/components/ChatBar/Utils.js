import { escapeRegex } from "@toddle-edu/react-mentions";
export const WrapperElement = "div";
const PLACEHOLDERS = { id: "__id__", display: "__display__" };
const MARKUP = "@[__display__](__id__)";
const ADMIN = "admin";
const TEACHER = "teacher";
const REVIEWER = "reviewer";
const OTHER = "";
export const IMAGE_WIDTH = 56;
export const MEDIA_CARD_WIDTH = 240;
export const TRIGGER = "@";
export const STYLES = {
    input: {
        overflow: "auto",
        maxHeight: 132,
        outline: "none",
        fontWeight: 500,
        paddingBottom: "12px",
        border: "none",
        lineHeight: "20px",
        fontSizes: "14px",
    },
    highlighter: {
        boxSizing: "border-box",
        overflow: "auto",
        maxHeight: 132,
        paddingBottom: "12px",
        fontWeight: 500,
        border: "none",
        lineHeight: "20px",
        fontSizes: "14px",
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
            background: "var(--surface-primary-enabled)",
        },
        item: {
            "&focused": {
                backgroundColor: "var(--surface-primary-hover)",
            },
        },
    },
};
const markupToRegex = () => {
    const escapedMarkup = escapeRegex(MARKUP);
    const charAfterDisplay = MARKUP[MARKUP.indexOf(PLACEHOLDERS.display) + PLACEHOLDERS.display.length];
    const charAfterId = MARKUP[MARKUP.indexOf(PLACEHOLDERS.id) + PLACEHOLDERS.id.length];
    return new RegExp(escapedMarkup
        .replace(PLACEHOLDERS.display, `([^${escapeRegex(charAfterDisplay || "")}]+?)`)
        .replace(PLACEHOLDERS.id, `([^${escapeRegex(charAfterId || "")}]+?)`));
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
const REGEX = markupToRegex();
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