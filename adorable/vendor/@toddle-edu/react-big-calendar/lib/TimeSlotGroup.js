"use strict";

var _interopRequireWildcard = require("@babel/runtime/helpers/interopRequireWildcard").default;
var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault").default;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _classCallCheck2 = _interopRequireDefault(require("@babel/runtime/helpers/classCallCheck"));
var _createClass2 = _interopRequireDefault(require("@babel/runtime/helpers/createClass"));
var _callSuper2 = _interopRequireDefault(require("@babel/runtime/helpers/callSuper"));
var _inherits2 = _interopRequireDefault(require("@babel/runtime/helpers/inherits"));
var _clsx = _interopRequireDefault(require("clsx"));
var _react = _interopRequireWildcard(require("react"));
var _moment = _interopRequireDefault(require("moment"));
var _BackgroundWrapper = _interopRequireDefault(require("./BackgroundWrapper"));
var TimeSlotGroup = exports.default = /*#__PURE__*/function (_PureComponent) {
  (0, _inherits2.default)(TimeSlotGroup, _PureComponent);
  function TimeSlotGroup() {
    (0, _classCallCheck2.default)(this, TimeSlotGroup);
    return (0, _callSuper2.default)(this, TimeSlotGroup, arguments);
  }
  (0, _createClass2.default)(TimeSlotGroup, [{
    key: "render",
    value: function render() {
      var _this = this;
      var _this$props = this.props,
        renderSlot = _this$props.renderSlot,
        resource = _this$props.resource,
        group = _this$props.group,
        getters = _this$props.getters,
        _this$props$component = _this$props.components,
        _this$props$component2 = _this$props$component === void 0 ? {} : _this$props$component,
        _this$props$component3 = _this$props$component2.timeSlotWrapper,
        Wrapper = _this$props$component3 === void 0 ? _BackgroundWrapper.default : _this$props$component3,
        isTimeGutter = _this$props.isTimeGutter;
      var groupProps = getters ? getters.slotGroupProp(group) : {};
      return /*#__PURE__*/_react.default.createElement("div", Object.assign({
        className: "rbc-timeslot-group"
      }, groupProps), group.map(function (value, idx) {
        var slotProps = getters ? getters.slotProp(value, resource) : {};
        var slotPropClassName = isTimeGutter ? "gutter-".concat(slotProps.className) : slotProps.className;
        return /*#__PURE__*/_react.default.createElement(Wrapper, {
          key: idx,
          value: value,
          resource: resource
        }, /*#__PURE__*/_react.default.createElement("div", Object.assign({}, slotProps, {
          className: (0, _clsx.default)('rbc-time-slot', slotPropClassName),
          "data-test-id": "".concat(_this.props.testId, "-time-slot-").concat((0, _moment.default)(value).format('DD-MM-YYYY:hh:mm:A'))
        }), renderSlot && renderSlot(value, idx)));
      }));
    }
  }]);
  return TimeSlotGroup;
}(_react.PureComponent);