// Jest runs CommonJS, which has no import.meta. This Babel plugin turns import.meta into an object with the
// file's url (enough for new URL("./docs/openapi.yaml", import.meta.url)); import.meta.main becomes undefined.
module.exports = () => ({
  visitor: {
    MetaProperty(path) {
      if (path.node.meta.name === "import" && path.node.property.name === "meta") {
        path.replaceWithSourceString('({ url: require("node:url").pathToFileURL(__filename).href })');
      }
    },
  },
});
