"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
var react_1 = require("react");
var debounce_1 = __importDefault(require("lodash/debounce"));
var useDebounceCallback = function (cb, delay) {
    /**
     * this hook is used to debouce the field values.
     */
    var callbackFunc = react_1.useCallback(debounce_1.default(cb, delay), []);
    return callbackFunc;
};
exports.default = useDebounceCallback;
