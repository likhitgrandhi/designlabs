import React from "react";
import type { ChildrenType } from "../types";
export declare const FILTER_MENU_HEIGHT = 378;
export declare const FILTER_MENU_WIDTH = 216;
export declare const FILTER_MENU_CASCADING_WIDTH = 344;
export declare const FILTER_MENU_CASCADING_MAX_HEIGHT = "calc(100vh - 250px)";
export declare const FILTER_MENU_CASCADING_SUBMENU_MAX_HEIGHT = 490;
export declare const createMenuTrigger: (children: ChildrenType, isActivated: boolean, disabled: boolean | undefined, ref: React.RefObject<HTMLDivElement>) => JSX.Element | null;
