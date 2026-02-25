function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == typeof i ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != typeof t || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != typeof i) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
/* eslint-disable quotes */
import PropTypes from "prop-types";
import React from "react";
import ReactDOM from "react-dom";
import warning from "warning";
var propTypes = {
  scrollKey: PropTypes.string.isRequired,
  children: PropTypes.element.isRequired,
  shouldUpdateScroll: PropTypes.func,
  elementRef: PropTypes.oneOfType([PropTypes.func, PropTypes.shape({
    current: PropTypes.instanceOf(Element)
  })])
};
var contextTypes = {
  scrollBehavior: PropTypes.object
};
class ScrollContainer extends React.Component {
  constructor(props, context) {
    super(props, context);
    _defineProperty(this, "shouldUpdateScroll", (prevRouterProps, routerProps) => {
      var shouldUpdateScroll = this.props.shouldUpdateScroll || this.context.scrollBehavior.props.shouldUpdateScroll;
      if (!shouldUpdateScroll) {
        return true;
      }
      return shouldUpdateScroll.call(this.context.scrollBehavior.scrollBehavior, this.props.shouldUpdateScroll ? prevRouterProps : this.context.scrollBehavior.state.prevRouterProps, this.props.shouldUpdateScroll ? routerProps : this.context.scrollBehavior.state.currentRouterProps, true);
    });
    this.scrollKey = props.scrollKey;
  }
  componentDidMount() {
    var {
      elementRef,
      scrollKey
    } = this.props;
    var element = elementRef ? elementRef.current : ReactDOM.findDOMNode(this); // eslint-disable-line react/no-find-dom-node

    this.context.scrollBehavior.registerElement(scrollKey, element, this.shouldUpdateScroll);
    if (process.env.NODE_ENV !== "production") {
      this.domNode = element;
    }
  }
  componentWillReceiveProps(nextProps) {
    process.env.NODE_ENV !== "production" ? warning(nextProps.scrollKey === this.props.scrollKey, "<ScrollContainer> does not support changing scrollKey.") : void 0;
  }
  componentDidUpdate() {
    if (process.env.NODE_ENV !== "production") {
      var {
        elementRef
      } = this.props;
      var element = elementRef ? elementRef.current : ReactDOM.findDOMNode(this); // eslint-disable-line react/no-find-dom-node

      var prevDomNode = this.domNode;
      this.domNode = element;
      process.env.NODE_ENV !== "production" ? warning(this.domNode === prevDomNode, "<ScrollContainer> does not support changing DOM node.") : void 0;
    }
  }
  componentWillUnmount() {
    this.context.scrollBehavior.unregisterElement(this.scrollKey);
  }
  render() {
    return this.props.children;
  }
}
ScrollContainer.propTypes = propTypes;
ScrollContainer.contextTypes = contextTypes;
export { ScrollContainer };