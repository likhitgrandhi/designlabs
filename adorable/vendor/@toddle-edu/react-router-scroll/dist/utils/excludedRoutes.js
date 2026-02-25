// variable for holding routes where when navigating from one route to another
// of same dynamic structure, scroll restoration is disabled

/*
  excludedRoutes = {"/platform/:curriculumProgramId/courses" : true}
*/

var excludedRoutes = {};
export function setExcludedRoutes(routes) {
  excludedRoutes = routes;
}
export function getExcludedRoutes() {
  return excludedRoutes;
}