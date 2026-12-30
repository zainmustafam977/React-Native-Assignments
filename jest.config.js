module.exports = {
  preset: '@react-native/jest-preset',
  // React Navigation ships ESM, so Jest must transform these packages.
  transformIgnorePatterns: [
    'node_modules/(?!(react-native|@react-native|@react-navigation|react-native-screens|react-native-safe-area-context|react-native-vector-icons)/)',
  ],
};
