"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.convertToSass = void 0;
// @ts-ignore
var js_to_scss_1 = __importDefault(require("js-to-scss"));
var colors_1 = require("./colors");
var convertToSass = function () {
    console.log(js_to_scss_1.default(colors_1.colors));
};
exports.convertToSass = convertToSass;
exports.convertToSass();
