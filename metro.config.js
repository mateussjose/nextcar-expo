
const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

if (!config.resolver.sourceExts.includes('mjs')) {
  config.resolver.sourceExts.push('mjs');
}

config.resolver.extraNodeModules = {
  ...config.resolver.extraNodeModules,
  events: require.resolve('events/'),
};

config.resolver.resolveRequest = (context, moduleName, platform) => {
  if (
    moduleName === 'crypto' &&
    platform !== 'web'
  ) {
    return context.resolveRequest(
      context,
      'expo-crypto',
      platform
    );
  }

  return context.resolveRequest(
    context,
    moduleName,
    platform
  );
};

module.exports = config;
