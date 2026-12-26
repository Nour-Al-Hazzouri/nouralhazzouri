/** @type {import("jest").Config} */
const config = {
  testEnvironment: "node",
  transform: {
    "^.+\\.tsx?$": [
      "ts-jest",
      { tsconfig: "<rootDir>/packages/config/tsconfig.base.json" },
    ],
  },
  testMatch: [
    "<rootDir>/tests/unit/**/*.test.ts?(x)",
    "<rootDir>/apps/**/*.test.ts?(x)",
    "<rootDir>/packages/**/*.test.ts?(x)",
  ],
  moduleNameMapper: {
    "^@nour/ui$": "<rootDir>/packages/ui/src/index.ts",
  },
};

export default config;
