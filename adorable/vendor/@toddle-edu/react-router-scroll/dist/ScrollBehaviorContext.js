function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == typeof i ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != typeof t || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != typeof i) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
/* eslint-disable quotes */
import PropTypes from "prop-types";
import React from "react";
import StateStorage from "./StateStorage";
export var MyRouterPropsContext = /*#__PURE__*/React.createContext({
  prevRouterProps: null,
  currentRouterProps: null
});
var propTypes = {
  shouldUpdateScroll: PropTypes.func,
  createScrollBehavior: PropTypes.func.isRequired,
  routerProps: PropTypes.object.isRequired,
  children: PropTypes.element.isRequired
};
var childContextTypes = {
  scrollBehavior: PropTypes.object.isRequired
};
class ScrollBehaviorContext extends React.Component {
  constructor(props, context) {
    super(props, context);
    _defineProperty(this, "shouldUpdateScroll", (prevRouterProps, routerProps) => {
      var {
        shouldUpdateScroll
      } = this.props;
      if (!shouldUpdateScroll) {
        return true;
      }

      // Hack to allow accessing scrollBehavior._stateStorage.
      return shouldUpdateScroll.call(this.scrollBehavior, prevRouterProps, routerProps, false);
    });
    _defineProperty(this, "registerElement", (key, element, shouldUpdateScroll) => {
      this.scrollBehavior.registerElement(key, element, shouldUpdateScroll, this.props.routerProps);
    });
    _defineProperty(this, "unregisterElement", key => {
      this.scrollBehavior.unregisterElement(key);
    });
    var {
      routerProps: _routerProps
    } = props;
    var {
      router
    } = _routerProps;
    this.state = {
      prevRouterProps: null,
      currentRouterProps: _routerProps
    };
    this.scrollBehavior = props.createScrollBehavior({
      addNavigationListener: router.listenBefore,
      stateStorage: new StateStorage(router),
      getCurrentLocation: () => this.props.routerProps.location,
      shouldUpdateScroll: this.shouldUpdateScroll
    });
    this.scrollBehavior.updateScroll(null, _routerProps);
  }
  getChildContext() {
    return {
      scrollBehavior: this
    };
  }
  static getDerivedStateFromProps(nextProps, prevState) {
    // Compare nextProps with prevState
    if (nextProps.routerProps.location !== prevState.currentRouterProps.location) {
      return {
        prevRouterProps: prevState.currentRouterProps,
        currentRouterProps: nextProps.routerProps
      };
    }
    return null; // No state update
  }
  componentDidUpdate(prevProps) {
    var {
      routerProps
    } = this.props;
    var prevRouterProps = prevProps.routerProps;
    if (routerProps.location === prevRouterProps.location) {
      return;
    }
    this.scrollBehavior.updateScroll(prevRouterProps, routerProps);
  }
  componentWillUnmount() {
    this.scrollBehavior.stop();
  }
  render() {
    var {
      children
    } = this.props;
    var {
      prevRouterProps,
      currentRouterProps
    } = this.state;
    return /*#__PURE__*/React.createElement(MyRouterPropsContext.Provider, {
      value: {
        prevRouterProps,
        currentRouterProps
      }
    }, children);
  }
}
ScrollBehaviorContext.propTypes = propTypes;
ScrollBehaviorContext.childContextTypes = childContextTypes;
export default ScrollBehaviorContext;