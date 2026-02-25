import React from "react";
import { AudioColored, PageSquareColored, FilenotfoundColored, FolderColored, ImageColored, LinkColored, NoteColored, PdfColored, PostOneOutlined, SheetsColored, SlidesColored, VideoColored, WorkbookColored, ZipFileColored, RubricOutlined, SinglePointRubricOutlined, ChecklistOutlined, GoalsOutlined, ProgressReportOutlined, ScoreBasedAssessmentOutlined, CommentTextOutlined, TableOutlined, PageFoldPortraitOutlined, CodeOutlined, } from "@toddle-edu/ds-icons";
import { stringToPascalCase } from "./commonHelpers";
const ICON_MAPPER = {
    IMAGE: React.createElement(ImageColored, null),
    AUDIO: React.createElement(AudioColored, null),
    VIDEO: React.createElement(VideoColored, null),
    WORKBOOK: React.createElement(WorkbookColored, null),
    NOTE: React.createElement(NoteColored, null),
    POST: React.createElement(PostOneOutlined, { className: "text-interactiveThreeDefault" }),
    FOLDER: React.createElement(FolderColored, null),
    RUBRIC: React.createElement(RubricOutlined, null),
    "SINGLE POINT RUBRIC": React.createElement(SinglePointRubricOutlined, null),
    "MYP CRITERIA BASED RUBRIC": React.createElement(SinglePointRubricOutlined, null),
    "DP ASSESSMENT RUBRIC": React.createElement(TableOutlined, null),
    CHECKLIST: React.createElement(ChecklistOutlined, null),
    "LEARNING GOALS": React.createElement(GoalsOutlined, { variant: "success" }),
    "SCORE BASED ASSESSMENT": React.createElement(ScoreBasedAssessmentOutlined, null),
    "PROGRESS SET": React.createElement(ProgressReportOutlined, null),
    COMMENT: React.createElement(CommentTextOutlined, null),
    DOCUMENT: (React.createElement(PageFoldPortraitOutlined, { className: "!text-decorative-foreground-subtle-violet" })),
    "CODE EDITOR": (React.createElement(CodeOutlined, { className: "!text-decorative-foreground-subtle-blue" })),
};
const ICON_MIME_MAPPER = {
    LINK: React.createElement(LinkColored, null),
    PDF: React.createElement(PdfColored, null),
    DOC: React.createElement(PageSquareColored, null),
    PPT: React.createElement(SlidesColored, null),
    ZIP: React.createElement(ZipFileColored, null),
    SPREADSHEET: React.createElement(SheetsColored, null),
    UNKNOWN_FILE: React.createElement(FilenotfoundColored, null),
};
export const fileTypes = [
    "FILE",
    "IMAGE",
    "AUDIO",
    "VIDEO",
    "WORKBOOK",
    "NOTE",
    "LINK",
    "POST",
    "FOLDER",
    "RUBRIC",
    "SINGLE POINT RUBRIC",
    "MYP OBJECTIVE RUBRIC",
    "DP ASSESSMENT RUBRIC",
    "CHECKLIST",
    "LEARNING GOALS",
    "SCORE BASED ASSESSMENT",
    "PROGRESS SET",
    "COMMENT",
    "TODDLE-DOC",
    "CODE_EDITOR",
];
export const getThumbnailIcon = (type, mimeType) => {
    const icon = ICON_MAPPER[type.toUpperCase()];
    if (icon)
        return icon;
    else if (type === "Link" && mimeType === null) {
        return ICON_MIME_MAPPER.LINK;
    }
    else {
        switch (mimeType) {
            case "application/pdf":
                return ICON_MIME_MAPPER.PDF;
            case "application/zip":
                return ICON_MIME_MAPPER.ZIP;
            case "application/vnd.google-apps.document":
            case "application/vnd.openxmlformats-officedocument.wordprocessingml.document":
            case "application/msword":
            case "application/x-iwork-pages-sffpages":
            case "application/vnd.apple.pages":
                return ICON_MIME_MAPPER.DOC;
            case "audio/mpeg":
            case "audio/mp3":
            case "audio/mp4":
            case "audio/vnd.wav":
            case "audio/aac":
                return ICON_MAPPER.AUDIO;
            case "video/webm;codecs=vp8,opus":
            case "video/webm":
            case "video/mp4":
            case "video/avi":
            case "video/wmv":
            case "video/quicktime":
                return ICON_MAPPER.VIDEO;
            case "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet":
            case "application/vnd.google-apps.spreadsheet":
            case "application/vnd.ms-excel":
            case "application/x-iwork-numbers-sffnumbers":
            case "application/vnd.apple.numbers":
            case "text/csv":
                return ICON_MIME_MAPPER.SPREADSHEET;
            case "application/vnd.google-apps.presentation":
            case "application/vnd.ms-powerpoint":
            case "application/vnd.openxmlformats-officedocument.presentationml.presentation":
            case "application/x-iwork-keynote-sffkey":
            case "application/vnd.apple.keynote":
                return ICON_MIME_MAPPER.PPT;
            default:
                return ICON_MIME_MAPPER.UNKNOWN_FILE;
        }
    }
};
export const MIME_TYPE_MAPPER = {
    "application/pdf": "PDF",
    "application/zip": "Zip",
    "application/vnd.google-apps.document": "Google Doc",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document": "Word Document",
    "application/msword": "MS Word",
    "application/x-iwork-pages-sffpages": "Apple iWork Pages",
    "application/vnd.apple.pages": "Apple Pages",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": "Spreadsheet",
    "application/vnd.google-apps.spreadsheet": "Google Sheet",
    "application/vnd.ms-excel": "MS Excel",
    "application/x-iwork-numbers-sffnumbers": "Apple iWork Numbers",
    "application/vnd.apple.numbers": "Apple Numbers",
    "text/csv": "CSV",
    "application/vnd.google-apps.presentation": "Google Slide",
    "application/vnd.ms-powerpoint": "MS Powerpoint",
    "application/vnd.openxmlformats-officedocument.presentationml.presentation": "Presentation",
    "application/x-iwork-keynote-sffkey": "Apple iWork Keynote",
    "application/vnd.apple.keynote": "Apple Keynote",
};
export const getFileType = (type, mimeType) => {
    if (type === "MYP OBJECTIVE RUBRIC")
        return "MYP Criteria based Rubric";
    else if (type === "DP ASSESSMENT RUBRIC")
        return "DP Assessment Rubric";
    else if (type === "TODDLE-DOC")
        return "Document";
    else if (type === "CODE_EDITOR")
        return "Code Editor";
    else if (type !== "FILE")
        return stringToPascalCase(type);
    else {
        const fileType = MIME_TYPE_MAPPER[mimeType];
        if (fileType)
            return fileType;
        else
            return "Unknown File";
    }
};
export const formatBytes = (bytes, decimals = 2) => {
    if (bytes === 0)
        return "0 Bytes";
    const k = 1024;
    const dm = decimals < 0 ? 0 : decimals;
    const sizes = ["Bytes", "KB", "MB", "GB", "TB", "PB", "EB", "ZB", "YB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + " " + sizes[i];
};
export const getRethumbUrl = (width, height, imageUrl, isChina) => {
    if (!imageUrl || imageUrl.length === 0) {
        return "";
    }
    const topLevelDomain = isChina ? ".cn" : ".com";
    const localisedThumbUrl = `https://cloud.toddleapp${topLevelDomain}/thumber/`;
    return `${localisedThumbUrl}fit-in/${width}x${height}/${imageUrl}`;
};
export const isLocalUrl = (url) => {
    return url.includes("blob");
};
export const getThumbUrl = (type, mimeType, url = "", thumbUrl, width, height, isChina = false) => {
    let isIcon = false;
    if (!url || url.length === 0)
        isIcon = true;
    let newThumbUrl = "";
    if (type == "NOTE") {
        isIcon = false;
    }
    else if (type == "IMAGE") {
        newThumbUrl = isLocalUrl(url)
            ? `${url}`
            : getRethumbUrl(width, height, url, isChina);
    }
    else if (type === "WORKBOOK") {
        newThumbUrl = thumbUrl;
    }
    else if (thumbUrl) {
        newThumbUrl =
            mimeType == "application/pdf"
                ? thumbUrl
                : getRethumbUrl(width, height, thumbUrl, isChina);
    }
    else {
        isIcon = true;
    }
    return { thumbnailUrl: newThumbUrl, isIcon: isIcon };
};
//# sourceMappingURL=attachmentHelpers.js.map