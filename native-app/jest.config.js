module.exports = {
  preset: "jest-expo",
  setupFilesAfterEnv: ["<rootDir>/jest.setup.ts"],
  testMatch: ["**/__tests__/**/*.(test|spec).[jt]s?(x)"],
  transformIgnorePatterns: [
    "node_modules/(?!(jest-)?react-native|@react-native|@expo|expo(nent)?|@unimodules|unimodules|@react-native-community|@react-navigation|nativewind)",
  ],
};
