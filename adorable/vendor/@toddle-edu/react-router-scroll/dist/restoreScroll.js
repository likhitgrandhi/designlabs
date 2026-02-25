import React from "react";
import ScrollBehavior from "@toddle-edu/scroll-behavior";
import { setExcludedRoutes } from "./utils/excludedRoutes";
import ScrollBehaviorContext from "./ScrollBehaviorContext";
function defaultCreateScrollBehavior(config) {
  return new ScrollBehavior(config);
}
export function restoreScroll(shouldUpdateScrollOrConfig, excludedRoutes) {
  var shouldUpdateScroll;
  var createScrollBehavior;
  if (!shouldUpdateScrollOrConfig || typeof shouldUpdateScrollOrConfig === "function") {
    shouldUpdateScroll = shouldUpdateScrollOrConfig;
    createScrollBehavior = defaultCreateScrollBehavior;
  } else {
    ({
      shouldUpdateScroll,
      createScrollBehavior = defaultCreateScrollBehavior
    } = shouldUpdateScrollOrConfig);
  }

  // Set the global dictionary for excluded routes
  setExcludedRoutes(excludedRoutes);
  return {
    renderRouterContext: (child, props) => /*#__PURE__*/React.createElement(ScrollBehaviorContext, {
      shouldUpdateScroll: shouldUpdateScroll,
      createScrollBehavior: createScrollBehavior,
      routerProps: props
    }, child)
  };
}