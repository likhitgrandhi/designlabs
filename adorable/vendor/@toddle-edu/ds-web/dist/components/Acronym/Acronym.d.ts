/// <reference types="react" />
import { Extends, SizeType } from "../../Utils/commonTypes";
export interface AcronymProps {
    size?: Extends<SizeType, "small" | "x-small" | "xx-small" | "xxx-small">;
    name: string;
    color?: string;
    background?: string;
    ["aria-hidden"]?: boolean;
}
export declare const Acronym: (props: AcronymProps) => JSX.Element;
