import React, { cloneElement, isValidElement, useRef, useState, } from "react";
import { useMenuTriggerState } from "react-stately";
import { ReactAriaPopover as Popover } from "../Menu/ReactAriaPopover";
import { EmojiPickerMenu } from "./EmojiPickerMenu";
import { createMenuTrigger } from "../Filters/commonHelpers/utils";
export const EmojiPicker = ({ children, maxEmojiVersion, isOpen: controlledIsOpen, placement = "bottom right", disabled = false, excludedEmojis, onOpenChange, onEmojiSelect, getPopupContainer, testId, }) => {
    const [internalIsOpen, setInternalIsOpen] = useState(false);
    // Determine if we're using controlled or uncontrolled state
    const isControlled = controlledIsOpen !== undefined;
    const isOpen = isControlled ? controlledIsOpen : internalIsOpen;
    const handleOpenChange = (open) => {
        setInternalIsOpen((prev) => {
            // Only update if uncontrolled
            return isControlled ? prev : open;
        });
        onOpenChange === null || onOpenChange === void 0 ? void 0 : onOpenChange(open);
    };
    const state = useMenuTriggerState({
        isOpen,
        onOpenChange: handleOpenChange,
    });
    const popoverRef = useRef(null);
    const triggerRef = useRef(null);
    const menuRef = useRef(null);
    const handleEmojiSelect = (data) => {
        onEmojiSelect === null || onEmojiSelect === void 0 ? void 0 : onEmojiSelect(data);
        state.close();
    };
    const clonedChildren = children &&
        cloneElement(children, {
            "aria-haspopup": true,
            "aria-expanded": state.isOpen,
        });
    const menuTrigger = createMenuTrigger(clonedChildren, state.isOpen, disabled, triggerRef);
    const renderMenuTrigger = () => {
        if (!isValidElement(children) || !menuTrigger) {
            return null;
        }
        return cloneElement(menuTrigger, {
            ref: triggerRef,
            onClick: () => {
                if (disabled)
                    return;
                // Toggle the menu
                state.toggle();
            },
        });
    };
    return (React.createElement(React.Fragment, null,
        renderMenuTrigger(),
        state.isOpen && (React.createElement(Popover, { ref: popoverRef, getPopupContainer: getPopupContainer, menuTriggerRef: triggerRef, style: { zIndex: 1150, textAlign: "left" }, placement: placement, scrollRef: menuRef, state: state, triggerRef: triggerRef },
            React.createElement(EmojiPickerMenu, { excludedEmojis: excludedEmojis, onEmojiSelect: handleEmojiSelect, maxEmojiVersion: maxEmojiVersion, testId: testId })))));
};
//# sourceMappingURL=EmojiPicker.js.map