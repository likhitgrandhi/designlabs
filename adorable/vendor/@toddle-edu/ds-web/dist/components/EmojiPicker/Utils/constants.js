import React from "react";
import { SmileyHappyOutlined, BallOutlined, BulbOutlined, FlagOutlined, ClockOutlined, TwoLeavesOutlined, AppleOutlined, PublishOutlined, TickCircleOutlined, } from "@toddle-edu/ds-icons";
// Category icon mapping
export const CATEGORY_ICONS = {
    recent: React.createElement(ClockOutlined, null),
    people: React.createElement(SmileyHappyOutlined, null),
    nature: React.createElement(TwoLeavesOutlined, null),
    foods: React.createElement(AppleOutlined, null),
    activity: React.createElement(BallOutlined, null),
    places: React.createElement(PublishOutlined, null),
    objects: React.createElement(BulbOutlined, null),
    symbols: React.createElement(TickCircleOutlined, null),
    flags: React.createElement(FlagOutlined, null),
};
// Category display names
export const CATEGORY_NAMES = {
    recent: "Recently Used",
    people: "Smileys & People",
    nature: "Animals & Nature",
    foods: "Food & Drink",
    activity: "Activity",
    places: "Travel & Places",
    objects: "Objects",
    symbols: "Symbols",
    flags: "Flags",
};
//# sourceMappingURL=constants.js.map