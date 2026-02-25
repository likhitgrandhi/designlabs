/**
   This function manages both scroll restoration and data fetching when navigating
   back to the same dynamic route structure. For example, both '/platform/14788/courses'
   and '/platform/14838/courses' share the same route structure: '/platform/:curriculumProgramId/courses'.
   It checks whether to enable or disable scroll restoration and data fetching for these cases based on excluded routes provided.
 */

export function isSameExcludedPath(prevRouterProps, currentRouterProps, excludedRoutes) {
  var prevRoutes = prevRouterProps.routes;
  var currentRoutes = currentRouterProps.routes;

  // Return false early if route arrays have different lengths
  if (prevRoutes.length !== currentRoutes.length) return false;
  var path = "";
  // Iterate only once and short-circuit if a mismatch is found
  for (var i = 1; i < prevRoutes.length; i++) {
    path += "/" + currentRoutes[i].path;
    if (prevRoutes[i].path !== currentRoutes[i].path) return false;
  }
  return !!excludedRoutes[path];
}