const noSentryCaptureException = require("../eslintCustomRules/no-sentry-capture-exception.js");
const noMemoizeJsonStringify = require("../eslintCustomRules/no-memoize-json-stringify.js");

exports.configs = {
  recommended: require("../config/recommended"),
};

exports.rules = {
  "no-sentry-capture-exception": noSentryCaptureException,
  "no-memoize-json-stringify": noMemoizeJsonStringify,
};
