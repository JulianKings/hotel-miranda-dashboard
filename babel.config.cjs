// Used by Jest only (Vite builds the app itself). TypeScript is needed for the .ts/.tsx files the tests import.

// Vite's import.meta.env does not exist under Jest: there it reads process.env instead.
const viteEnvForJest = ({ types: t }) => ({
  visitor: {
    MetaProperty(path) {
      if (path.node.meta.name === 'import' && path.node.property.name === 'meta') {
        path.replaceWith(t.objectExpression([
          t.objectProperty(t.identifier('env'), t.memberExpression(t.identifier('process'), t.identifier('env'))),
        ]));
      }
    },
  },
});

module.exports = (api) => ({
    presets: [
      '@babel/preset-env',
      ['@babel/preset-react', {runtime: 'automatic'}],
      '@babel/preset-typescript',
    ],
    plugins: api.env('test') ? [viteEnvForJest] : [],
  });
