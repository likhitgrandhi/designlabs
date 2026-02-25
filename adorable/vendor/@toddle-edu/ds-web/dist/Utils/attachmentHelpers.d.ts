/// <reference types="react" />
export declare const fileTypes: readonly ["FILE", "IMAGE", "AUDIO", "VIDEO", "WORKBOOK", "NOTE", "LINK", "POST", "FOLDER", "RUBRIC", "SINGLE POINT RUBRIC", "MYP OBJECTIVE RUBRIC", "DP ASSESSMENT RUBRIC", "CHECKLIST", "LEARNING GOALS", "SCORE BASED ASSESSMENT", "PROGRESS SET", "COMMENT", "TODDLE-DOC", "CODE_EDITOR"];
export declare type FileTypes = (typeof fileTypes)[number];
export declare const getThumbnailIcon: (type: string, mimeType: string | null) => JSX.Element;
export declare const MIME_TYPE_MAPPER: {
    "application/pdf": string;
    "application/zip": string;
    "application/vnd.google-apps.document": string;
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document": string;
    "application/msword": string;
    "application/x-iwork-pages-sffpages": string;
    "application/vnd.apple.pages": string;
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": string;
    "application/vnd.google-apps.spreadsheet": string;
    "application/vnd.ms-excel": string;
    "application/x-iwork-numbers-sffnumbers": string;
    "application/vnd.apple.numbers": string;
    "text/csv": string;
    "application/vnd.google-apps.presentation": string;
    "application/vnd.ms-powerpoint": string;
    "application/vnd.openxmlformats-officedocument.presentationml.presentation": string;
    "application/x-iwork-keynote-sffkey": string;
    "application/vnd.apple.keynote": string;
};
export declare const getFileType: (type: string, mimeType: string | null) => string;
export declare const formatBytes: (bytes: number, decimals?: number) => string;
export declare const getRethumbUrl: (width: number, height: number, imageUrl: string, isChina: boolean) => string;
export declare const isLocalUrl: (url: string) => boolean;
export declare const getThumbUrl: (type: string, mimeType: string | null, url: string | undefined, thumbUrl: string, width: number, height: number, isChina?: boolean) => {
    thumbnailUrl: string;
    isIcon: boolean;
};
