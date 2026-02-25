import React, { useState, useRef } from "react";
import { useMenuTriggerState } from "react-stately";
import { useOverlayTrigger } from "@react-aria/overlays";
import { useInteractOutside } from "@react-aria/interactions";
import { createMenuTrigger } from "../Filters/commonHelpers/utils";
import { ReactAriaPopover } from "../Menu/ReactAriaPopover";
import { Tabs } from "../../deprecated/Tabs";
import { getTestId, unwrapDOMRef } from "../../Utils/commonHelpers";
import { IconPickerMenu } from "./IconPickerMenu";
import { ImageUploadMenu } from "./ImageUploadMenu";
import { EmojiPickerMenu } from "../EmojiPicker";
import { ICON_PICKER_TAB, IMAGE_PICKER_TAB, EMOJI_PICKER_TAB, } from "./utils";
const TAB_MAP = {
    icon: ICON_PICKER_TAB,
    emoji: EMOJI_PICKER_TAB,
    image: IMAGE_PICKER_TAB,
};
export const IconPicker = ({ 
// Common props
children, isOpen, tabs = ["icon"], placement = "bottom left", testId, getPopoverContainer, onChange, onOpenChange, 
// Icon picker props
acronymText, allowAcronym = false, selectedColor, selectedIcon, 
// Custom icon upload props
allowCustomIconUpload = false, customIcons = [], customIconsLoader, areCustomIconsLoading = false, onCustomIconSave, 
// Emoji picker props
maxEmojiVersion, excludedEmojis,
// Image picker props
 }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [activeTab, setActiveTab] = useState((tabs === null || tabs === void 0 ? void 0 : tabs.length) ? tabs[0] : "icon");
    const triggerRef = useRef(null);
    const hasOpenModalRef = useRef(false);
    const popoverRef = useRef(null);
    // Create overlay trigger state
    const state = useMenuTriggerState({
        trigger: "press",
        isOpen: isOpen !== null && isOpen !== void 0 ? isOpen : isMenuOpen,
        onOpenChange: (open) => {
            // Always update internal state for uncontrolled mode
            setIsMenuOpen(open);
            // Call user's callback if provided
            onOpenChange === null || onOpenChange === void 0 ? void 0 : onOpenChange(open);
        },
    });
    // Use overlay trigger for proper accessibility
    const { triggerProps, overlayProps } = useOverlayTrigger({ type: "menu" }, state, triggerRef);
    const clonedChildren = React.cloneElement(children, Object.assign({}, triggerProps));
    const menuTrigger = createMenuTrigger(
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    clonedChildren, state.isOpen, false, 
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    triggerRef);
    const rootOverlayDomRef = unwrapDOMRef(popoverRef);
    useInteractOutside({
        ref: rootOverlayDomRef,
        onInteractOutside: () => {
            // If there's an open modal, donot close the popover on outside interaction
            if (hasOpenModalRef.current)
                return;
            state.close();
        },
        isDisabled: !state.isOpen,
    });
    // Handle onChange from IconPickerMenu
    const handleIconChange = (data) => {
        var _a;
        // Check if the icon itself changed (not just color or acronym)
        const iconChanged = data.type === "icon" && ((_a = data.icon) === null || _a === void 0 ? void 0 : _a.name) !== (selectedIcon === null || selectedIcon === void 0 ? void 0 : selectedIcon.name);
        onChange === null || onChange === void 0 ? void 0 : onChange(data);
        // Close the menu only when an icon is actually selected/changed
        if (iconChanged) {
            state.close();
        }
    };
    const handleEmojiChange = (data) => {
        onChange === null || onChange === void 0 ? void 0 : onChange({ type: "emoji", emoji: data });
        state.close();
    };
    const handleImageChange = (data) => {
        onChange === null || onChange === void 0 ? void 0 : onChange({ type: "image", image: data });
        state.close();
    };
    const handleCustomImageModalClose = () => {
        state.close();
    };
    const renderTabOptions = () => {
        // Fallback to default if tabs is null, empty, or invalid
        const validTabs = (tabs === null || tabs === void 0 ? void 0 : tabs.length) ? tabs : ["icon"];
        const tabOptions = [];
        // Pushing tabs to make sure tab order is consistent
        if (validTabs.includes("icon")) {
            tabOptions.push(TAB_MAP.icon);
        }
        if (validTabs.includes("emoji")) {
            tabOptions.push(TAB_MAP.emoji);
        }
        if (validTabs.includes("image")) {
            tabOptions.push(TAB_MAP.image);
        }
        // If no valid tabs found, return default icon tab
        return tabOptions.length > 0 ? tabOptions : [TAB_MAP.icon];
    };
    const renderContent = () => {
        if (activeTab === "icon") {
            // Handle mutual exclusivity: if both selectedIcon and acronymText are provided, prioritize acronymText
            const hasAcronym = acronymText && acronymText.length > 0;
            const effectiveSelectedIcon = hasAcronym ? null : selectedIcon;
            return (React.createElement(IconPickerMenu, { acronymText: acronymText, allowAcronym: allowAcronym, customIcons: customIcons, onChange: handleIconChange, selectedColor: selectedColor, selectedIcon: effectiveSelectedIcon, testId: getTestId({ testId, appendText: "icon-picker-menu" }), allowCustomIconUpload: allowCustomIconUpload, customIconsLoader: customIconsLoader, areCustomIconsLoading: areCustomIconsLoading, hasOpenModalRef: hasOpenModalRef, onCustomIconSave: onCustomIconSave }));
        }
        else if (activeTab === "emoji") {
            return (React.createElement(EmojiPickerMenu, { onEmojiSelect: handleEmojiChange, maxEmojiVersion: maxEmojiVersion, excludedEmojis: excludedEmojis, testId: getTestId({ testId, appendText: "emoji-picker-menu" }) }));
        }
        else if (activeTab === "image") {
            return (React.createElement(ImageUploadMenu, { testId: getTestId({ testId, appendText: "image-picker-menu" }), onSave: handleImageChange, onCancel: handleCustomImageModalClose, hasOpenModalRef: hasOpenModalRef }));
        }
        return null;
    };
    return (React.createElement(React.Fragment, null,
        menuTrigger &&
            React.cloneElement(menuTrigger, {
                ref: triggerRef,
                onClick: () => {
                    state.toggle();
                },
                "data-testid": getTestId({ testId, appendText: "trigger" }),
            }),
        state.isOpen && (React.createElement(ReactAriaPopover, Object.assign({}, overlayProps, { ref: popoverRef, menuTriggerRef: triggerRef, state: state, triggerRef: triggerRef, placement: placement, offset: 8, className: "iconPicker w-[326px] flex flex-col text-start", 
            /**
             * Keeping zIndex 1000 to ensure Picker appears below
             * Custom Icon Upload Modal & Image Crop Modal
             */
            style: { zIndex: 1000 }, 
            /**
             * This is needed to allow interaction with the upload modal & image picker file upload
             * Since the default behavior is to close the popover on any outside interaction
             */
            shouldCloseOnInteractOutside: () => !hasOpenModalRef.current, getPopupContainer: getPopoverContainer }),
            React.createElement("div", { className: "px-4 pt-1.5 border-b-1 border-secondary" },
                React.createElement("div", { className: "flex justify-between w-full h-10" },
                    React.createElement(Tabs, { value: activeTab, dsVersion: "2.0", options: renderTabOptions(), onChange: (value) => {
                            setActiveTab(value);
                        }, testId: getTestId({ testId, appendText: "picker" }) }))),
            renderContent()))));
};
//# sourceMappingURL=IconPicker.js.map