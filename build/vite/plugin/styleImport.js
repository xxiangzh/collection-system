/**
 *  Introduces component library styles on demand（组件库需加载样式）.
 * https://github.com/anncwb/vite-plugin-style-import
 */

import styleImport from 'vite-plugin-style-import';

export function configStyleImportPlugin() {
  const styleImportPlugin = styleImport({
    libs: [
      {
        libraryName: 'element-ui',
        esModule: true,
        ensureStyleFile: true,
        resolveStyle: (name) => {
          return `element-ui/packages/theme-chalk/src/${name}.scss`;
        },
        resolveComponent: (name) => `element-ui/lib/${name}`,
      },
      {
        libraryName: 'vxe-table',
        esModule: true,
        ensureStyleFile: true,
        resolveStyle: (name) => {
          return `vxe-table/lib/${name}/style/style.css`;
        },
        resolveComponent: (name) => `vxe-table/packages/${name}`,
      },
    ],
  });
  return styleImportPlugin;
}
