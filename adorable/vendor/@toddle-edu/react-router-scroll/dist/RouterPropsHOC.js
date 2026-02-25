function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* eslint-disable quotes */
import React from "react";
import { MyRouterPropsContext } from "./ScrollBehaviorContext";
import { getExcludedRoutes } from "./utils/excludedRoutes";
import { isSameExcludedPath } from "./utils/isSameExcludedPath";
function withRouterPropsContext(WrappedComponent) {
  return function WithRouterPropsContext(props) {
    // Getting Previous and Current Router Props from ScrollBehaviorContext
    var {
      prevRouterProps,
      currentRouterProps
    } = React.useContext(MyRouterPropsContext);
    var prevFilters = React.useRef(null);
    var fetchNewData = (filter, scrollKey) => {
      var prev = JSON.stringify(prevFilters.current);
      var current = JSON.stringify(filter);
      var isPopAction = currentRouterProps.location.action === "POP";
      var isRestoreScroll = currentRouterProps.location.state && currentRouterProps.location.state.restoreScroll === true;

      // Logic to fetch new data or not
      var fetchNew = true;
      if (isPopAction || isRestoreScroll) {
        if (prevRouterProps === null) {
          fetchNew = true; // Reload happened !
        } else {
          var scrollKeyValue = sessionStorage.getItem("@@History/@@scroll|".concat(currentRouterProps.location.pathname, "|").concat(scrollKey));
          if (scrollKeyValue) fetchNew = isSameExcludedPath(prevRouterProps, currentRouterProps, getExcludedRoutes());
        }
      }
      if (prevFilters.current !== null && prev !== current) {
        fetchNew = true;
      }
      prevFilters.current = filter;
      return fetchNew;
    };
    return /*#__PURE__*/React.createElement(WrappedComponent, _extends({}, props, {
      prevRouterProps: prevRouterProps,
      currentRouterProps: currentRouterProps,
      fetchNewData: fetchNewData
    }));
  };
}
export { withRouterPropsContext };