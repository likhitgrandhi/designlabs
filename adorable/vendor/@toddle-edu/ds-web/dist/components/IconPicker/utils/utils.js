var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
import React from "react";
import { SettingsFilled, FolderFilled, EnvelopeFilled, MinusCircleFilled, TickCircleFilled, WarningCircleFilled, AddCircleFilled, CloseCircleFilled, InformationFilled, SuitcasePlusFilled, HeadGearFilled, ThumbsUpFilled, ThumbsDownFilled, CircleFilled, PlayFilled, PauseFilled, HeartLikeFilled, JournalFilled, BallFilled, StarsTwoFilled, HammerFilled, WheelChairFilled, PinFilled, StarShieldFilled, UserRaisedArmsFilled, UserShieldFilled, UserArrowsFilled, GroupTwoFilled, LockFilled, VideoFilled, MicrophoneFilled, NotificationBellFilled, HelpBulbFilled, EyeFilled, ClockFilled, FlagFilled, PieFilled, LockOpenFilled, EyeSlashFilled, DeleteFilled, GridFilled, ArrowCircleLeftFilled, ArrowCircleRightFilled, BookmarkFilled, SpannerFilled, CalenderScheduleYearFilled, PublishFilled, ShareArrowFilled, LoudspeakerFilled, StarFilled, AddOutlined, ChatTextFilled, UploadOutlined, PencilFilled, RocketFilled, BookOpenTextFilled, ClockTimerPendingFilled, CrownPremiumFilled, LocationFilled, LeafFilled, RectanglesFilled, SmileySatisfiedEyesFilled, WorkbookFilled, HourglassOutlined, ScienceOutlined, DnaOutlined, GraduationCapOutlined, ScrollLetterOutlined, MathematicsOutlined, MusicOutlined, SoupOutlined, DanceOutlined, PhysicsOutlined, LogoutOutlined, UpArrowOutlined, TickLargeOutlined, DownloadOutlined, CloseOutlined, LeftArrowOutlined, DownArrowOutlined, RightArrowOutlined, MentionOutlined, HomeOutlined, SearchOutlined, DotsVerticalOutlined, LinkOutlined, HashtagOutlined, RefreshArrowOutlined, DisableOutlined, GlobeOutlined, PencilLineOutlined, ShareOutlined, VolumeHighOutlined, HelpOutlined, GoalsOutlined, PaperClipOutlined, CameraOutlined, InsightsSquareOutlined, PollOutlined, LineChartOutlined, FilterFilled, } from "@toddle-edu/ds-icons";
export const ICON_PICKER_TAB = {
    value: "icon",
    label: "Icon",
};
export const EMOJI_PICKER_TAB = {
    value: "emoji",
    label: "Emoji",
};
export const IMAGE_PICKER_TAB = {
    value: "image",
    label: "Image",
};
// ----------------------------------------------------------------------------- //
// Color palette for icon colors
export const colorPalette = [
    { color: "var(--neutral-500)", name: "Neutral" },
    { color: "var(--red-500)", name: "Red" },
    { color: "var(--orange-500)", name: "Orange" },
    { color: "var(--yellow-500)", name: "Yellow" },
    { color: "var(--green-500)", name: "Green" },
    { color: "var(--teal-500)", name: "Teal" },
    { color: "var(--blue-500)", name: "Blue" },
    { color: "var(--purple-500)", name: "Purple" },
    { color: "var(--violet-500)", name: "Violet" },
    { color: "var(--pink-500)", name: "Pink" },
];
// Default color for icons - always use the first color in the palette
export const DEFAULT_ICON_COLOR = colorPalette[0].color;
// ----------------------------------------------------------------------------- //
// Default Icons Set
export const defaultIcons = [
    { name: "Accessibility", icon: React.createElement(UserRaisedArmsFilled, null) },
    { name: "Envelope", icon: React.createElement(EnvelopeFilled, null) },
    { name: "Microphone", icon: React.createElement(MicrophoneFilled, null) },
    { name: "Eye", icon: React.createElement(EyeFilled, null) },
    { name: "Eye Slash", icon: React.createElement(EyeSlashFilled, null) },
    { name: "Filter", icon: React.createElement(FilterFilled, null) },
    { name: "Spanner", icon: React.createElement(SpannerFilled, null) },
    { name: "Settings", icon: React.createElement(SettingsFilled, null) },
    { name: "Calendar", icon: React.createElement(CalenderScheduleYearFilled, null) },
    { name: "Bulb", icon: React.createElement(HelpBulbFilled, null) },
    { name: "Heart", icon: React.createElement(HeartLikeFilled, null) },
    { name: "Bell", icon: React.createElement(NotificationBellFilled, null) },
    { name: "Send", icon: React.createElement(PublishFilled, null) },
    { name: "Arrow", icon: React.createElement(ShareArrowFilled, null) },
    { name: "Left Arrow", icon: React.createElement(ArrowCircleLeftFilled, null) },
    { name: "Right Arrow", icon: React.createElement(ArrowCircleRightFilled, null) },
    { name: "Tick", icon: React.createElement(TickCircleFilled, null) },
    { name: "Thumbs Up", icon: React.createElement(ThumbsUpFilled, null) },
    { name: "Thumbs Down", icon: React.createElement(ThumbsDownFilled, null) },
    { name: "Add", icon: React.createElement(AddCircleFilled, null) },
    { name: "Minus", icon: React.createElement(MinusCircleFilled, null) },
    { name: "Close", icon: React.createElement(CloseCircleFilled, null) },
    { name: "Bookmark", icon: React.createElement(BookmarkFilled, null) },
    { name: "Hammer", icon: React.createElement(HammerFilled, null) },
    { name: "Loudspeaker", icon: React.createElement(LoudspeakerFilled, null) },
    { name: "Star", icon: React.createElement(StarFilled, null) },
    { name: "Folder", icon: React.createElement(FolderFilled, null) },
    { name: "Two Stars", icon: React.createElement(StarsTwoFilled, null) },
    { name: "Warning", icon: React.createElement(WarningCircleFilled, null) },
    { name: "Information", icon: React.createElement(InformationFilled, null) },
    { name: "Plus", icon: React.createElement(AddOutlined, null) },
    { name: "Message", icon: React.createElement(ChatTextFilled, null) },
    { name: "Ball", icon: React.createElement(BallFilled, null) },
    { name: "Upload", icon: React.createElement(UploadOutlined, null) },
    { name: "Circle", icon: React.createElement(CircleFilled, null) },
    { name: "Play", icon: React.createElement(PlayFilled, null) },
    { name: "Pause", icon: React.createElement(PauseFilled, null) },
    { name: "Dustbin", icon: React.createElement(DeleteFilled, null) },
    { name: "Pencil", icon: React.createElement(PencilFilled, null) },
    { name: "Clock", icon: React.createElement(ClockFilled, null) },
    { name: "Rocket", icon: React.createElement(RocketFilled, null) },
    { name: "Flag", icon: React.createElement(FlagFilled, null) },
    { name: "Video", icon: React.createElement(VideoFilled, null) },
    { name: "User Shield", icon: React.createElement(UserShieldFilled, null) },
    { name: "Unlock", icon: React.createElement(LockOpenFilled, null) },
    { name: "Lock", icon: React.createElement(LockFilled, null) },
    { name: "Open Book", icon: React.createElement(BookOpenTextFilled, null) },
    { name: "Book", icon: React.createElement(JournalFilled, null) },
    { name: "Pie Chart", icon: React.createElement(PieFilled, null) },
    { name: "Pin", icon: React.createElement(PinFilled, null) },
    { name: "Progress", icon: React.createElement(ClockTimerPendingFilled, null) },
    { name: "Crown", icon: React.createElement(CrownPremiumFilled, null) },
    { name: "Location", icon: React.createElement(LocationFilled, null) },
    { name: "Disability", icon: React.createElement(WheelChairFilled, null) },
    { name: "First Aid", icon: React.createElement(SuitcasePlusFilled, null) },
    { name: "Grid", icon: React.createElement(GridFilled, null) },
    { name: "Users", icon: React.createElement(GroupTwoFilled, null) },
    { name: "Head", icon: React.createElement(HeadGearFilled, null) },
    { name: "Safety", icon: React.createElement(StarShieldFilled, null) },
    { name: "Leaf", icon: React.createElement(LeafFilled, null) },
    { name: "Rectangles", icon: React.createElement(RectanglesFilled, null) },
    { name: "Smiley", icon: React.createElement(SmileySatisfiedEyesFilled, null) },
    { name: "Reflection", icon: React.createElement(UserArrowsFilled, null) },
    { name: "Shapes", icon: React.createElement(WorkbookFilled, null) },
    { name: "Hourglass", icon: React.createElement(HourglassOutlined, null) },
    { name: "Atom", icon: React.createElement(ScienceOutlined, null) },
    { name: "DNA", icon: React.createElement(DnaOutlined, null) },
    { name: "Graduation Hat", icon: React.createElement(GraduationCapOutlined, null) },
    { name: "Scroll", icon: React.createElement(ScrollLetterOutlined, null) },
    { name: "Ruler", icon: React.createElement(MathematicsOutlined, null) },
    { name: "Music", icon: React.createElement(MusicOutlined, null) },
    { name: "Food", icon: React.createElement(SoupOutlined, null) },
    { name: "Dance", icon: React.createElement(DanceOutlined, null) },
    { name: "Magnet", icon: React.createElement(PhysicsOutlined, null) },
    { name: "Power", icon: React.createElement(LogoutOutlined, null) },
    { name: "Arrow Up", icon: React.createElement(UpArrowOutlined, null) },
    { name: "Check", icon: React.createElement(TickLargeOutlined, null) },
    { name: "Download", icon: React.createElement(DownloadOutlined, null) },
    { name: "Cross", icon: React.createElement(CloseOutlined, null) },
    { name: "Arrow Left Plain", icon: React.createElement(LeftArrowOutlined, null) },
    { name: "Arrow Down", icon: React.createElement(DownArrowOutlined, null) },
    { name: "Arrow Right Plain", icon: React.createElement(RightArrowOutlined, null) },
    { name: "At", icon: React.createElement(MentionOutlined, null) },
    { name: "Home", icon: React.createElement(HomeOutlined, null) },
    { name: "Search", icon: React.createElement(SearchOutlined, null) },
    { name: "Three Dots", icon: React.createElement(DotsVerticalOutlined, null) },
    { name: "Link", icon: React.createElement(LinkOutlined, null) },
    { name: "Hashtag", icon: React.createElement(HashtagOutlined, null) },
    { name: "Refresh", icon: React.createElement(RefreshArrowOutlined, null) },
    { name: "Block", icon: React.createElement(DisableOutlined, null) },
    { name: "Globe", icon: React.createElement(GlobeOutlined, null) },
    { name: "Edit", icon: React.createElement(PencilLineOutlined, null) },
    { name: "Export", icon: React.createElement(ShareOutlined, null) },
    { name: "Volume", icon: React.createElement(VolumeHighOutlined, null) },
    { name: "Question Mark", icon: React.createElement(HelpOutlined, null) },
    { name: "Goal", icon: React.createElement(GoalsOutlined, null) },
    { name: "Paper Clip", icon: React.createElement(PaperClipOutlined, null) },
    { name: "Camera", icon: React.createElement(CameraOutlined, null) },
    { name: "Column Chart", icon: React.createElement(InsightsSquareOutlined, null) },
    { name: "Bar Chart", icon: React.createElement(PollOutlined, null) },
    { name: "Line Chart", icon: React.createElement(LineChartOutlined, null) },
];
/**
 * Validates if a file is a valid icon file (SVG only)
 * @param file - The file to validate
 * @returns Validation result with error message if invalid
 */
export const validateFileTypeAndSize = (file) => {
    try {
        // Check if it's a File object
        if (!(file instanceof File)) {
            return { valid: false, error: "Invalid file" };
        }
        // Check file type - only SVG allowed
        if (file.type !== "image/svg+xml") {
            return {
                valid: false,
                error: "Please upload an SVG file only.",
            };
        }
        // Check file size (1MB = 1048576 bytes)
        const MAX_SIZE = 1 * 1024 * 1024;
        if (file.size > MAX_SIZE) {
            return {
                valid: false,
                error: "File exceeds limit. Please upload an asset under 1MB",
            };
        }
        return { valid: true };
    }
    catch (error) {
        return {
            valid: false,
            error: error instanceof Error ? error.message : "Failed to validate file",
        };
    }
};
/**
 * Validates if a file is a valid image file
 * @param file - The file to validate
 * @returns Validation result with error message if invalid
 */
export const validateImageFile = (file) => {
    // Check if it's a File object
    if (!(file instanceof File)) {
        return { valid: false, error: "Invalid file" };
    }
    // Check file type
    const validTypes = ["image/png", "image/jpeg"];
    if (!validTypes.includes(file.type)) {
        return {
            valid: false,
            error: "Only .png, .jpeg, .jpg files are supported",
        };
    }
    // Check file size (5MB = 5242880 bytes)
    const MAX_SIZE = 5 * 1024 * 1024;
    if (file.size > MAX_SIZE) {
        return {
            valid: false,
            error: `File exceeds limit. Please upload an image under 5MB`,
        };
    }
    return { valid: true };
};
/**
 * Checks if a file is an SVG
 * @param file - The file to check
 * @returns True if file is SVG
 */
export const isSVGFile = (file) => {
    return file.type === "image/svg+xml";
};
// ----------------------------------------------------------------------------- //
/**
 * Reads a file as text
 * @param file - The file to read
 * @returns Promise resolving to text string
 */
export const readFileAsText = (file) => __awaiter(void 0, void 0, void 0, function* () {
    return yield file.text();
});
/**
 * Extracts color from a regex match
 */
const extractColorFromMatch = (regex, text) => {
    const match = regex.exec(text);
    if (match === null || match === void 0 ? void 0 : match[1]) {
        const color = match[1].trim().toLowerCase();
        if (color !== "none" && color !== "transparent") {
            return color;
        }
    }
    return null;
};
/**
 * Extracts colors from element style attribute
 * Excludes stroke-width and other non-color stroke properties
 */
const extractColorsFromStyle = (style, colors) => {
    const bgColorRegex = /background-color\s*:\s*([^;]+)/i;
    const fillRegex = /fill\s*:\s*([^;]+)/i;
    const strokeRegex = /(?:^|;)\s*stroke\s*:\s*([^;]+)/i;
    const bgColor = extractColorFromMatch(bgColorRegex, style);
    if (bgColor) {
        colors.add(bgColor);
    }
    const fillColor = extractColorFromMatch(fillRegex, style);
    if (fillColor) {
        colors.add(fillColor);
    }
    const strokeMatch = strokeRegex.exec(style);
    if (strokeMatch === null || strokeMatch === void 0 ? void 0 : strokeMatch[1]) {
        const color = strokeMatch[1].trim().toLowerCase();
        if (color !== "none" && color !== "transparent") {
            colors.add(color);
        }
    }
};
/**
 * Extracts unique colors from SVG content
 * @param svgContent - SVG string content
 * @returns Array of unique colors found, or null if parsing fails
 */
const extractColorsFromSVG = (svgContent) => {
    const colors = new Set();
    const parser = new DOMParser();
    const doc = parser.parseFromString(svgContent.trim(), "image/svg+xml");
    // Check for parsing errors - reject invalid SVG
    const parserError = doc.querySelector("parsererror");
    if (parserError) {
        return null;
    }
    // Get all elements
    const allElements = doc.querySelectorAll("*");
    for (const element of Array.from(allElements)) {
        // Check fill attribute
        const fill = element.getAttribute("fill");
        if (fill && fill !== "none" && fill !== "transparent") {
            colors.add(fill.toLowerCase().trim());
        }
        // Check stroke attribute
        const stroke = element.getAttribute("stroke");
        if (stroke && stroke !== "none" && stroke !== "transparent") {
            colors.add(stroke.toLowerCase().trim());
        }
        // Check style attribute
        const style = element.getAttribute("style");
        if (style) {
            extractColorsFromStyle(style, colors);
        }
    }
    return Array.from(colors);
};
/**
 * Checks if a style has background color
 */
const hasBackgroundColorInStyle = (style) => {
    const bgColorRegex = /background-color\s*:\s*([^;]+)/i;
    const color = extractColorFromMatch(bgColorRegex, style);
    return color !== null;
};
/**
 * Checks if a rect element is a background
 */
const isBackgroundRect = (element, svg) => {
    const fill = element.getAttribute("fill");
    const width = element.getAttribute("width");
    const height = element.getAttribute("height");
    const x = element.getAttribute("x") || "0";
    const y = element.getAttribute("y") || "0";
    // If rect starts at origin and has fill, it might be a background
    if (fill &&
        fill !== "none" &&
        fill !== "transparent" &&
        x === "0" &&
        y === "0" &&
        width &&
        height &&
        svg) {
        // Check if it's likely a full-coverage background
        const viewBox = svg.getAttribute("viewBox");
        if (viewBox) {
            const [, , vbWidth, vbHeight] = viewBox.split(" ").map(Number);
            if (Number.parseFloat(width) >= vbWidth * 0.9 &&
                Number.parseFloat(height) >= vbHeight * 0.9) {
                return true;
            }
        }
    }
    return false;
};
/**
 * Checks if SVG has background color
 * @param svgContent - SVG string content
 * @returns True if background color is found
 */
const hasBackgroundColor = (svgContent) => {
    const parser = new DOMParser();
    const doc = parser.parseFromString(svgContent, "image/svg+xml");
    const parserError = doc.querySelector("parsererror");
    if (parserError) {
        return false;
    }
    const allElements = doc.querySelectorAll("*");
    const svg = doc.querySelector("svg");
    for (const element of Array.from(allElements)) {
        const style = element.getAttribute("style");
        if (style && hasBackgroundColorInStyle(style)) {
            return true;
        }
        // Check for rect with fill that covers the entire viewBox
        if (element.tagName.toLowerCase() === "rect") {
            if (isBackgroundRect(element, svg)) {
                return true;
            }
        }
    }
    return false;
};
/**
 * Checks if SVG contains embedded images
 * @param svgContent - SVG string content
 * @returns True if image elements are found
 */
const hasEmbeddedImages = (svgContent) => {
    const parser = new DOMParser();
    const doc = parser.parseFromString(svgContent, "image/svg+xml");
    const parserError = doc.querySelector("parsererror");
    if (parserError) {
        return false;
    }
    const images = doc.querySelectorAll("image");
    return images.length > 0;
};
/**
 * Cleans style attribute by removing color properties
 */
const cleanStyleAttribute = (style) => {
    return style
        .replaceAll(/fill\s*:\s*[^;]+;?/gi, "")
        .replaceAll(/stroke\s*:\s*[^;]+;?/gi, "")
        .replaceAll(/background-color\s*:\s*[^;]+;?/gi, "")
        .replaceAll(/color\s*:\s*[^;]+;?/gi, "")
        .replaceAll(/stop-color\s*:\s*[^;]+;?/gi, "")
        .replaceAll(/flood-color\s*:\s*[^;]+;?/gi, "")
        .replaceAll(/lighting-color\s*:\s*[^;]+;?/gi, "")
        .trim();
};
/**
 * Parses CSS rules from style tags and extracts fill/stroke values
 */
const parseCSSRules = (styleTags) => {
    const cssRules = new Map();
    const classRuleRegex = /\.([a-zA-Z0-9_-]+)\s*\{([^}]+)\}/g;
    for (const styleTag of Array.from(styleTags)) {
        const cssText = styleTag.textContent || "";
        let match;
        while ((match = classRuleRegex.exec(cssText)) !== null) {
            const className = match[1];
            const rules = match[2];
            const fillMatch = /fill\s*:\s*([^;]+)/i.exec(rules);
            const strokeMatch = /stroke\s*:\s*([^;]+)/i.exec(rules);
            cssRules.set(className, {
                fill: fillMatch ? fillMatch[1].trim() : undefined,
                stroke: strokeMatch ? strokeMatch[1].trim() : undefined,
            });
        }
    }
    return cssRules;
};
/**
 * Applies CSS class rules as inline attributes to elements
 */
const applyCSSRulesToElements = (elements, cssRules) => {
    for (const element of Array.from(elements)) {
        const classAttr = element.getAttribute("class");
        if (classAttr) {
            const classes = classAttr.split(/\s+/);
            for (const className of classes) {
                const rule = cssRules.get(className);
                if (rule) {
                    if (rule.fill && !element.getAttribute("fill")) {
                        element.setAttribute("fill", rule.fill);
                    }
                    if (rule.stroke && !element.getAttribute("stroke")) {
                        element.setAttribute("stroke", rule.stroke);
                    }
                }
            }
        }
    }
};
/**
 * Removes style tags and empty defs from document
 */
const removeStyleElements = (doc) => {
    // Remove all <style> tags
    const styleTags = doc.querySelectorAll("style");
    for (const styleTag of Array.from(styleTags)) {
        styleTag.remove();
    }
    // Remove <defs> tags if they only contain <style> elements or are empty
    const defsTags = doc.querySelectorAll("defs");
    for (const defsTag of Array.from(defsTags)) {
        const hasOnlyStyles = Array.from(defsTag.children).every((child) => child.tagName.toLowerCase() === "style");
        if (hasOnlyStyles || defsTag.children.length === 0) {
            defsTag.remove();
        }
    }
};
/**
 * Detects if SVG is stroke-based, fill-based, or mixed (both)
 */
const detectSVGType = (elements) => {
    let hasAnyStrokes = false;
    let hasAnyFills = false;
    let hasMixedElements = false;
    for (const element of Array.from(elements)) {
        const tagName = element.tagName.toLowerCase();
        if (tagName === "svg")
            continue;
        const stroke = element.getAttribute("stroke");
        const fill = element.getAttribute("fill");
        const style = element.getAttribute("style");
        const hasStrokeAttr = stroke && stroke !== "none" && stroke !== "transparent";
        const hasFillAttr = fill && fill !== "none" && fill !== "transparent";
        const hasStrokeStyle = style ? hasStrokeInStyle(style) : false;
        const hasFillStyle = style ? hasFillInStyle(style) : false;
        const hasStroke = hasStrokeAttr || hasStrokeStyle;
        const hasFill = hasFillAttr || hasFillStyle;
        if (hasStroke)
            hasAnyStrokes = true;
        if (hasFill)
            hasAnyFills = true;
        // Check if this specific element has both
        if (hasStroke && hasFill) {
            hasMixedElements = true;
        }
    }
    // If any element has both stroke and fill, it's mixed
    if (hasMixedElements || (hasAnyStrokes && hasAnyFills)) {
        return "mixed";
    }
    // Stroke-based if has strokes but no fills
    if (hasAnyStrokes && !hasAnyFills) {
        return "stroke";
    }
    // Default to fill-based
    return "fill";
};
/**
 * Checks if style attribute has fill color
 */
const hasFillInStyle = (style) => {
    const fillRegex = /fill\s*:\s*([^;]+)/i;
    const color = extractColorFromMatch(fillRegex, style);
    return color !== null;
};
/**
 * Checks if style attribute has stroke color
 */
const hasStrokeInStyle = (style) => {
    const strokeRegex = /stroke\s*:\s*([^;]+)/i;
    const color = extractColorFromMatch(strokeRegex, style);
    return color !== null;
};
/**
 * Cleans color attributes from elements
 */
const cleanColorAttributes = (elements, svgType) => {
    for (const element of Array.from(elements)) {
        const tagName = element.tagName.toLowerCase();
        // Skip svg element itself
        if (tagName === "svg")
            continue;
        // Remove class attribute
        element.removeAttribute("class");
        // Check for fill and stroke in both attributes and style
        const fill = element.getAttribute("fill");
        const stroke = element.getAttribute("stroke");
        const style = element.getAttribute("style");
        const hasFillAttr = fill && fill !== "none" && fill !== "transparent";
        const hasStrokeAttr = stroke && stroke !== "none" && stroke !== "transparent";
        const hasFillStyle = style ? hasFillInStyle(style) : false;
        const hasStrokeStyle = style ? hasStrokeInStyle(style) : false;
        const hasFill = hasFillAttr || hasFillStyle;
        const hasStroke = hasStrokeAttr || hasStrokeStyle;
        if (svgType === "mixed") {
            // For mixed SVGs, check each element individually
            if (hasFill && hasStroke) {
                // Element has both - set both to currentColor (will override any existing colors)
                element.setAttribute("fill", "currentColor");
                element.setAttribute("stroke", "currentColor");
            }
            else if (hasFill || hasStroke) {
                // Only has one - remove both to inherit from parent
                element.removeAttribute("fill");
                element.removeAttribute("stroke");
            }
        }
        else {
            // For stroke-based and fill-based SVGs, remove color attributes
            // currentColor will be inherited from root SVG element
            if (hasFill) {
                element.removeAttribute("fill");
            }
            if (hasStroke) {
                element.removeAttribute("stroke");
            }
        }
        // Remove gradient/effect color attributes
        element.removeAttribute("stop-color");
        element.removeAttribute("flood-color");
        element.removeAttribute("lighting-color");
        // Clean up style attribute
        if (style) {
            const cleanedStyle = cleanStyleAttribute(style);
            if (cleanedStyle) {
                element.setAttribute("style", cleanedStyle);
            }
            else {
                element.removeAttribute("style");
            }
        }
    }
};
/**
 * Applies currentColor to root SVG element based on type and ensures proper viewBox
 */
const applyCurrentColorToRoot = (svgElement, svgType) => {
    // Get original dimensions
    const originalWidth = svgElement.getAttribute("width");
    const originalHeight = svgElement.getAttribute("height");
    const existingViewBox = svgElement.getAttribute("viewBox");
    // If no viewBox exists but we have width/height, create one
    if (!existingViewBox && originalWidth && originalHeight) {
        const width = Number.parseFloat(originalWidth);
        const height = Number.parseFloat(originalHeight);
        if (!Number.isNaN(width) && !Number.isNaN(height)) {
            svgElement.setAttribute("viewBox", `0 0 ${width} ${height}`);
        }
    }
    // Remove width and height attributes - sizing will be controlled by Tailwind classes
    svgElement.removeAttribute("width");
    svgElement.removeAttribute("height");
    // Apply color based on SVG type
    if (svgType === "stroke") {
        svgElement.setAttribute("stroke", "currentColor");
        svgElement.setAttribute("fill", "none");
    }
    else if (svgType === "mixed") {
        // For mixed SVGs, set both to currentColor
        svgElement.setAttribute("fill", "currentColor");
        svgElement.setAttribute("stroke", "currentColor");
    }
    else {
        // Fill-based
        svgElement.setAttribute("fill", "currentColor");
    }
    // Add Tailwind classes for consistent 20px sizing
    svgElement.setAttribute("class", "w-5 h-5");
};
/**
 * Removes color and fill attributes from SVG
 * @param svgContent - SVG string content
 * @returns Cleaned SVG string with color attributes removed
 */
const removeColorsFromSVG = (svgContent) => {
    const parser = new DOMParser();
    const doc = parser.parseFromString(svgContent, "image/svg+xml");
    // Early return if parsing failed
    const parserError = doc.querySelector("parsererror");
    if (parserError) {
        return svgContent;
    }
    // Step 1: Parse CSS rules from style tags
    const styleTags = doc.querySelectorAll("style");
    const cssRules = parseCSSRules(styleTags);
    // Step 2: Apply CSS rules as inline attributes before removing classes
    const allElements = doc.querySelectorAll("*");
    applyCSSRulesToElements(allElements, cssRules);
    // Step 3: Remove style tags and empty defs
    removeStyleElements(doc);
    // Step 4: Detect SVG type (stroke-based, fill-based, or mixed)
    const updatedElements = doc.querySelectorAll("*");
    const svgType = detectSVGType(updatedElements);
    // Step 5: Clean color attributes from all elements
    cleanColorAttributes(updatedElements, svgType);
    // Step 6: Apply currentColor to root SVG element
    const svgElement = doc.querySelector("svg");
    if (svgElement) {
        applyCurrentColorToRoot(svgElement, svgType);
    }
    // Step 7: Serialize and return
    const serializer = new XMLSerializer();
    return serializer.serializeToString(doc);
};
/**
 * Validates and processes SVG file
 * @param file - The SVG file to process
 * @returns Promise resolving to processing result
 */
export const validateSVGContents = (file) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        // Read SVG content as text
        const svgContent = yield readFileAsText(file);
        // Check for embedded images
        if (hasEmbeddedImages(svgContent)) {
            return {
                valid: false,
                error: "Only svg supported",
            };
        }
        // Check for background color
        if (hasBackgroundColor(svgContent)) {
            return {
                valid: false,
                error: "Please upload single color asset",
            };
        }
        // Extract colors
        const colors = extractColorsFromSVG(svgContent);
        // If parsing failed, reject the file
        if (colors === null) {
            return {
                valid: false,
                error: "Invalid SVG file",
            };
        }
        // Check if multiple colors exist
        if (colors.length > 1) {
            return {
                valid: false,
                error: "Please upload single color asset",
            };
        }
        return {
            valid: true,
            processedSvg: svgContent,
        };
    }
    catch (error) {
        return {
            valid: false,
            error: error instanceof Error ? error.message : "Failed to process SVG",
        };
    }
});
export const validateAndProcessSVG = (file) => __awaiter(void 0, void 0, void 0, function* () {
    // 1. validate if the file is SVG and size is within limits
    const hasValidTypeAndSize = validateFileTypeAndSize(file);
    if (!hasValidTypeAndSize.valid) {
        return {
            valid: false,
            error: hasValidTypeAndSize.error || "Invalid file type or size",
        };
    }
    // 2. validate if svg has single color and not images
    //    ensure our colors will be applied correctly
    const isValidSVGFile = yield validateSVGContents(file);
    if (!isValidSVGFile.valid || !isValidSVGFile.processedSvg) {
        return {
            valid: false,
            error: isValidSVGFile.error || "Invalid SVG contents",
        };
    }
    // 3. remove all colors and extra attributes from svg to make it
    //    adaptable to any color
    const finalSvgWithSingleColor = removeColorsFromSVG(isValidSVGFile.processedSvg);
    return {
        valid: true,
        processedSvg: finalSvgWithSingleColor,
    };
});
// ----------------------------------------------------------------------------- //
/**
 * Converts SVG string to React SVG element
 * @param svgString - SVG content as string
 * @param color - Color to apply to the SVG
 * @returns React element representing the SVG, or null if parsing fails
 */
export const convertSVGStringToReactElement = (svgString) => {
    const parser = new DOMParser();
    const doc = parser.parseFromString(svgString, "image/svg+xml");
    const svgElement = doc.querySelector("svg");
    if (!svgElement) {
        return null;
    }
    // Extract attributes from the SVG element
    const attributes = {};
    for (const attr of Array.from(svgElement.attributes)) {
        // Convert kebab-case to camelCase for React (including class -> className)
        let attrName = attr.name.replaceAll(/-([a-z])/g, (g) => g[1].toUpperCase());
        // Special case: convert 'class' to 'className' for React
        if (attrName === "class") {
            attrName = "className";
        }
        attributes[attrName] = attr.value;
    }
    // Override/ensure certain attributes
    attributes.width = attributes.width || "100%";
    attributes.height = attributes.height || "100%";
    attributes.fill = attributes.fill || "currentColor";
    attributes.className = attributes.className || "w-5 h-5";
    // Get inner HTML
    const innerHTML = svgElement.innerHTML;
    // Return React element with dangerouslySetInnerHTML
    return (React.createElement("svg", Object.assign({}, attributes, { dangerouslySetInnerHTML: { __html: innerHTML } })));
};
//# sourceMappingURL=utils.js.map