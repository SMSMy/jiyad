module.exports = function (api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    plugins: ['./plugins/babel-plugin-jiyad-i18n.js'],
  };
};
