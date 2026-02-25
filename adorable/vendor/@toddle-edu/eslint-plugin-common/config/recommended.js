module.exports = {
  extends: ["eslint:recommended", "plugin:import/recommended"],
  rules: {
    "no-unused-vars": "warn",
    "no-useless-catch": "warn",
    "no-empty": "warn",
    "no-console": "warn",
    "prefer-template": "error",
    "no-var": "error",
    "no-template-curly-in-string": "error",
    "no-await-in-loop": "warn",
    "no-undef": "error",
    "no-extra-boolean-cast": "error",
    "no-prototype-builtins": "error",
    "import/no-commonjs": "error",
    "no-duplicate-imports": "error",
    "prefer-destructuring": [
      "error",
      {
        VariableDeclarator: {
          array: false,
          object: true,
        },
        AssignmentExpression: {
          array: false,
          object: false,
        },
      },
      {
        enforceForRenamedProperties: false,
      },
    ],
  },
};
