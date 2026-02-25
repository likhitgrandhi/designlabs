import React from "react";
import { CloseOutlined } from "@toddle-edu/ds-icons";
import { IconButton } from "../../Button";
import { MediaCard } from "../../MediaCard";
import { getTestId } from "../../../Utils/commonHelpers";
export const MediaCardContainer = ({ id, attachments, onDeleteClick, onClickMediaCard, testId, }) => {
    return (React.createElement("div", { className: "overflow-hidden mb-2" },
        React.createElement("div", { className: "flex overflow-hidden w-full gap-4 pr-2", id: id }, attachments.map((item) => {
            const attachmentDeleteButton = (React.createElement(IconButton, { onClick: (e) => {
                    onDeleteClick(item.id);
                    e.stopPropagation();
                }, size: "xxx-small", icon: React.createElement(CloseOutlined, null), className: "absolute top-0 right-0 translate-x-1/2 -translate-y-1/2 hidden group-hover/card:flex !rounded-1", testId: getTestId({ testId, appendText: "media-delete" }) }));
            return item.type !== "IMAGE" ? (React.createElement("div", { key: item.id, className: "w-[184px] relative shrink-0 grow-0 mt-2 group/card" },
                React.createElement(MediaCard, Object.assign({}, item, { name: item.name, type: item.type, mimeType: item.mimeType, url: item.url, thumbUrl: item.thumbUrl, onClick: () => {
                        onClickMediaCard(item);
                    }, testId: testId })),
                attachmentDeleteButton)) : (React.createElement("div", { key: item.id, className: "flex relative shrink-0 grow-0 mt-2 cursor-pointer group/card", onClick: () => onClickMediaCard(item), "data-test-id": getTestId({
                    testId,
                    appendText: "mediacard",
                }) },
                React.createElement("img", { src: item.url, className: "w-16 h-16 rounded-2", alt: "" }),
                attachmentDeleteButton));
        }))));
};
//# sourceMappingURL=MediaCardContainer.js.map