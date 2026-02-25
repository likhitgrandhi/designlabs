var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
};
import React, { useState } from "react";
import { Button, IconButton } from "../../deprecated/Button";
import { SettingsOutlined } from "@toddle-edu/ds-icons";
import { nanoid } from "nanoid";
import { DragAndDropList } from "../../deprecated/DragAndDropList";
import { Modal } from "../../deprecated/Modal";
import { noop } from "../../Utils/commonHelpers";
import { useTranslation } from "../../Utils/DSContext";
export function ConfigureColumns(_a) {
    var { value, dndKey = nanoid(), testId, paddingY = "16px", dragIconStyles = { left: 18 }, width = "480px", height = "620px", onSave = noop, leftControls, lang } = _a, rest = __rest(_a, ["value", "dndKey", "testId", "paddingY", "dragIconStyles", "width", "height", "onSave", "leftControls", "lang"]);
    const t = useTranslation(lang);
    const { title = t("configure_columns") } = rest;
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [items, setItems] = useState(value);
    return (React.createElement(React.Fragment, null,
        React.createElement(IconButton, { icon: React.createElement(SettingsOutlined, null), size: "medium", variant: "outlined-subtle", onClick: () => setIsModalOpen(true) }),
        isModalOpen && (React.createElement(Modal, { width: width, height: height, onClose: () => setIsModalOpen(false) },
            React.createElement(Modal.Header, null, title),
            React.createElement(Modal.Body, { style: { paddingTop: "0px" }, isScrollable: true },
                React.createElement("div", { style: { padding: "0 12px" } },
                    React.createElement(DragAndDropList, { dndKey: dndKey, value: items, onValueChange: (newItem) => setItems(newItem), listType: "checklist", testId: testId, alwaysShowDragIcon: true, showDeleteItemButton: false, mode: "view", paddingY: paddingY, dragIconStyles: dragIconStyles, showAddAnotherItemButton: false }))),
            React.createElement(Modal.Footer, null,
                React.createElement("div", { className: `flex items-center ${leftControls ? "justify-between" : "justify-end"} gap-3` },
                    leftControls,
                    React.createElement("div", { className: "flex justify-end gap-3" },
                        React.createElement(Button, { onClick: () => setIsModalOpen(false), variant: "outlined-subtle" }, t("cancel")),
                        React.createElement(Button, { onClick: () => {
                                onSave(items);
                                setIsModalOpen(false);
                            }, variant: "progressive" }, t("save")))))))));
}
//# sourceMappingURL=ConfigureColumns.js.map