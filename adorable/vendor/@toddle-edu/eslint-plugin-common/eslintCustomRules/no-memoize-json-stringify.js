module.exports = {
  meta: {
    type: "suggestion",
    docs: {
      description: "Disallow JSON.stringify as a memoize key resolver",
      category: "Performance",
      recommended: true,
    },
    fixable: null,
    schema: [],
    messages: {
      noStringifyResolver:
        "Using JSON.stringify as a memoize resolver may cause memory and performance issues. Consider stringifying only the necessary properties.",
    },
  },

  create(context) {
    /**
     * Check if node is a JSON.stringify reference
     * @param {Object} node - The node to check
     * @returns {boolean}
     */
    function isJSONStringify(node) {
      return (
        // Direct reference to JSON.stringify
        node.type === "MemberExpression" &&
        node.object.type === "Identifier" &&
        node.object.name === "JSON" &&
        node.property.type === "Identifier" &&
        node.property.name === "stringify"
      );
    }

    /**
     * Checks if the JSON.stringify call is selectively stringifying properties
     * @param {Object} stringifyCall - The CallExpression node for JSON.stringify
     * @param {Object} functionNode - The parent function node
     * @returns {boolean} - true if it's a selective stringify (good pattern)
     */
    function isSelectiveStringify(stringifyCall, functionNode) {
      // If there are no arguments to stringify, it's not selective
      if (!stringifyCall.arguments.length) return false;

      const arg = stringifyCall.arguments[0];

      // Check if we're stringifying an object literal with explicit properties
      if (arg.type === "ObjectExpression") {
        // It's likely a selective stringify if we're using an object literal
        return true;
      }

      // Check if we're destructuring in the function parameters and using those in stringify
      if (functionNode && functionNode.params.length > 0) {
        const param = functionNode.params[0];

        // Check for destructuring pattern in the function parameters
        if (param.type === "ObjectPattern") {
          // If we're destructuring in the params, it suggests selective stringify
          return true;
        }
      }

      return false;
    }

    /**
     * Check if node is an arrow function that just calls JSON.stringify
     * @param {Object} node - The node to check
     * @returns {Object} - {isWrapper: boolean, isGoodPattern: boolean}
     */
    function analyzeStringifyWrapper(node) {
      if (node.type === "ArrowFunctionExpression" || node.type === "FunctionExpression") {
        // For arrow functions with expression body: params => JSON.stringify(params)
        if (node.body.type === "CallExpression" && isJSONStringify(node.body.callee)) {
          return {
            isWrapper: true,
            isGoodPattern: isSelectiveStringify(node.body, node),
          };
        }

        // For arrow functions with block body: params => { return JSON.stringify(params); }
        if (
          node.body.type === "BlockStatement" &&
          node.body.body.length === 1 &&
          node.body.body[0].type === "ReturnStatement" &&
          node.body.body[0].argument &&
          node.body.body[0].argument.type === "CallExpression" &&
          isJSONStringify(node.body.body[0].argument.callee)
        ) {
          return {
            isWrapper: true,
            isGoodPattern: isSelectiveStringify(node.body.body[0].argument, node),
          };
        }
      }
      return { isWrapper: false, isGoodPattern: false };
    }

    return {
      // Look for _.memoize calls
      CallExpression(node) {
        // Check if this is a _.memoize call
        if (
          (node.callee.type === "MemberExpression" &&
            node.callee.object.type === "Identifier" &&
            node.callee.object.name === "_" &&
            node.callee.property.type === "Identifier" &&
            node.callee.property.name === "memoize") ||
          (node.callee.type === "Identifier" && node.callee.name === "memoize")
        ) {
          // If there's a second argument (resolver)
          if (node.arguments.length >= 2) {
            const resolver = node.arguments[1];

            // Check if the resolver is JSON.stringify directly (always bad)
            if (isJSONStringify(resolver)) {
              context.report({
                node: resolver,
                messageId: "noStringifyResolver",
              });
            }
            // Check if the resolver is a wrapper around JSON.stringify
            else {
              const analysis = analyzeStringifyWrapper(resolver);
              if (analysis.isWrapper && !analysis.isGoodPattern) {
                context.report({
                  node: resolver,
                  messageId: "noStringifyResolver",
                });
              }
            }
          }
        }
      },
    };
  },
};
