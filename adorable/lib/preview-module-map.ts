"use client";

/**
 * Module scope map for the designer preview iframe.
 *
 * Pre-imports all @toddle-edu packages at build time so that
 * AI-generated code can be evaluated at runtime with a custom
 * require() that resolves from this map.
 */

import React, {
  useState,
  useEffect,
  useCallback,
  useMemo,
  useRef,
  useReducer,
  useContext,
  createContext,
  Fragment,
  forwardRef,
  memo,
} from "react";

// ── V2 Components (from dist/components/) ──
import {
  ButtonV2,
  IconButtonV2,
  ButtonDisclosureV2,
  IconDisclosureV2,
} from "@toddle-edu/ds-web/dist/components/Button";
import { AlertV2 } from "@toddle-edu/ds-web/dist/components/Alert";
import {
  AvatarV2,
  AvatarGroupV2,
} from "@toddle-edu/ds-web/dist/components/Avatar";
import { BadgeV2 } from "@toddle-edu/ds-web/dist/components/Badge";
import { CheckboxV2 } from "@toddle-edu/ds-web/dist/components/Checkbox";
import { CardSelectionV2 } from "@toddle-edu/ds-web/dist/components/CardSelection";
import { DialogV2 } from "@toddle-edu/ds-web/dist/components/Dialog";
import { EmptyStateV2 } from "@toddle-edu/ds-web/dist/components/EmptyState";
import { MediaCardV2 } from "@toddle-edu/ds-web/dist/components/MediaCard";
import {
  ModalV2,
  ModalBodyV2,
  ModalFooterV2,
  ModalHeaderV2,
} from "@toddle-edu/ds-web/dist/components/Modal";
import { PageHeaderV2 } from "@toddle-edu/ds-web/dist/components/PageHeader";
import { RadioButtonV2 } from "@toddle-edu/ds-web/dist/components/RadioButton";
import { SegmentControlV2 } from "@toddle-edu/ds-web/dist/components/SegmentControl";
import { SelectDropdownV2 } from "@toddle-edu/ds-web/dist/components/SelectDropdown";
import { SideNavigationV2 } from "@toddle-edu/ds-web/dist/components/SideNavigation";
import { TableV2 } from "@toddle-edu/ds-web/dist/components/Table";
import { TabsV2 } from "@toddle-edu/ds-web/dist/components/Tabs";
import { TagV2 } from "@toddle-edu/ds-web/dist/components/Tag";
import { TextAreaInputV2 } from "@toddle-edu/ds-web/dist/components/TextAreaInput";
import {
  TextInputV2,
  PasswordTextInputV2,
} from "@toddle-edu/ds-web/dist/components/TextInput";
import { ToggleSwitchV2 } from "@toddle-edu/ds-web/dist/components/ToggleSwitch";
import { TooltipV2 } from "@toddle-edu/ds-web/dist/components/Tooltip";
import { UploadV2 } from "@toddle-edu/ds-web/dist/components/Upload";
import { AIPromptBoxV2 } from "@toddle-edu/ds-web/dist/components/AIPromptBoxV2";

// ── Non-V2-suffixed components (from dist/components/) ──
import { Acronym } from "@toddle-edu/ds-web/dist/components/Acronym";
import { BulkActionToolbar } from "@toddle-edu/ds-web/dist/components/BulkActionToolbar";
import { Chip } from "@toddle-edu/ds-web/dist/components/Chip";
import { List, TextList } from "@toddle-edu/ds-web/dist/components/List";
import { Label } from "@toddle-edu/ds-web/dist/components/Label";
import { MatchingText } from "@toddle-edu/ds-web/dist/components/MatchingText";
import { SearchInput } from "@toddle-edu/ds-web/dist/components/SearchInput";
import { SkeletonLoader } from "@toddle-edu/ds-web/dist/components/SkeletonLoader";
// Popover omitted — depends on @toddle-edu/react-tiny-popover (not available)
import { ProgressIndicator } from "@toddle-edu/ds-web/dist/components/ProgressIndicator";
import { FilterMenu } from "@toddle-edu/ds-web/dist/components/Filters";
import { EmojiPicker } from "@toddle-edu/ds-web/dist/components/EmojiPicker";
import { IconPicker } from "@toddle-edu/ds-web/dist/components/IconPicker";
// DropdownMenu omitted — depends on antd v4, we have v6 installed
import { DragAndDropListV2 } from "@toddle-edu/ds-web/dist/components/DragAndDropList";

// Divider and ToddleLoader are direct files, not directories
import { Divider } from "@toddle-edu/ds-web/dist/components/Divider";
import { ToddleLoader } from "@toddle-edu/ds-web/dist/components/ToddleLoader";
import { FormInputErrorV2 } from "@toddle-edu/ds-web/dist/components/FormInputError";

// ── Deprecated V2 components ──
// DatePickerV2, TimePickerV2, ChecklistDropdownV2 omitted — depend on antd v4
import { ColorPickerV2 } from "@toddle-edu/ds-web/dist/deprecated/ColorPickerV2";

// ── Context / Providers ──
import {
  DSProvider,
  DSContext,
  useDSContext,
} from "@toddle-edu/ds-web/dist/Utils/DSContext";
import {
  KeyboardShortcutsProvider,
  KeyboardShortcutsContext,
  useKeyboardShortcutsContext,
} from "@toddle-edu/ds-web/dist/Utils/KeyboardShortcutsContext";
import { getGlobalColorTokenHexCode } from "@toddle-edu/ds-web/dist/Utils/commonHelpers";

// ── Icons ──
import * as dsIcons from "@toddle-edu/ds-icons";

// ── Theme ──
import * as dsTheme from "@toddle-edu/ds-theme";

// ── Build the module map ──

const reactModule = {
  default: React,
  React,
  useState,
  useEffect,
  useCallback,
  useMemo,
  useRef,
  useReducer,
  useContext,
  createContext,
  Fragment,
  forwardRef,
  memo,
  createElement: React.createElement,
  Component: React.Component,
  Children: React.Children,
  cloneElement: React.cloneElement,
  isValidElement: React.isValidElement,
};

const dsWebModule: Record<string, unknown> = {
  // V2 Components
  ButtonV2,
  IconButtonV2,
  ButtonDisclosureV2,
  IconDisclosureV2,
  AlertV2,
  AvatarV2,
  AvatarGroupV2,
  BadgeV2,
  CheckboxV2,
  CardSelectionV2,
  DialogV2,
  EmptyStateV2,
  MediaCardV2,
  ModalV2,
  ModalBodyV2,
  ModalFooterV2,
  ModalHeaderV2,
  PageHeaderV2,
  RadioButtonV2,
  SegmentControlV2,
  SelectDropdownV2,
  SideNavigationV2,
  TableV2,
  TabsV2,
  TagV2,
  TextAreaInputV2,
  TextInputV2,
  PasswordTextInputV2,
  ToggleSwitchV2,
  TooltipV2,
  UploadV2,
  AIPromptBoxV2,
  ColorPickerV2,

  // Non-V2 suffix
  Acronym,
  BulkActionToolbar,
  Chip,
  List,
  TextList,
  Label,
  MatchingText,
  SearchInput,
  SkeletonLoader,
  ProgressIndicator,
  FilterMenu,
  EmojiPicker,
  IconPicker,
  Divider,
  ToddleLoader,
  FormInputError: FormInputErrorV2,
  FormInputErrorV2,
  DragAndDropList: DragAndDropListV2,
  DragAndDropListV2,

  // Context
  DSProvider,
  DSContext,
  useDSContext,
  KeyboardShortcutsProvider,
  KeyboardShortcutsContext,
  useKeyboardShortcutsContext,
  getGlobalColorTokenHexCode,
};

export const MODULE_MAP: Record<string, Record<string, unknown>> = {
  react: reactModule,
  React: reactModule,
  "@toddle-edu/ds-web": dsWebModule,
  "@toddle-edu/ds-icons": dsIcons as unknown as Record<string, unknown>,
  "@toddle-edu/ds-theme": dsTheme as unknown as Record<string, unknown>,
};

export { DSProvider };
