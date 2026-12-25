// Jest runs CommonJS, which has no import.meta. Some ESM-only packages (React Router, MSW) use it,
// so this tiny Babel plugin replaces import.meta with a CommonJS equivalent while Jest compiles them.
module.exports = () => ({
  visitor: {
    MetaProperty(path) {
      if (path.node.meta.name === "import" && path.node.property.name === "meta") {
        path.replaceWithSourceString('({ url: require("node:url").pathToFileURL(__filename).href })');
      }
    },
  },
});
