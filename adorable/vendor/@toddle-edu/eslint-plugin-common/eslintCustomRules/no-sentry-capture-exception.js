const _ = require("lodash");

module.exports = {
  meta: {
    type: "suggestion",
    docs: {
      title: "Avoid Using Sentry.captureException method",
      description:
        "This rule suggests using `captureMessage` method instead of `captureException` method for logging error/information on Sentry",
      category: "Best Practices",
      recommended: true,
    },
  },

  create: function (context) {
    // Store the names used for Sentry imports
    let sentryIdentifiers = ["Sentry"];

    return {
      ImportDeclaration(node) {
        // Check if the import is from "lib/sentry.js"
        if (_.get(node, `source.value`) === "lib/sentry.js") {
          _.forEach(node.specifiers, (specifier) => {
            if (specifier.type === "ImportDefaultSpecifier" || specifier.type === "ImportSpecifier") {
              sentryIdentifiers.push(specifier?.local?.name);
            }
          });
        }
      },

      CallExpression(node) {
        const { callee } = node;
        if (
          callee.type === "MemberExpression" &&
          _.includes(sentryIdentifiers, callee.object.name) &&
          callee.property.name === "captureException"
        ) {
          context.report({
            node: node,
            message: `Avoid using Sentry.captureException method. Use Sentry.captureMessage method for logging information on sentry.`,
          });
        }
      },
    };
  },
};
