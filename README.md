# vite-vue2-starter

A simple start for using vue2 with vite, using [underfin's vite-plugin-vue2](https://github.com/underfin/vite-plugin-vue2).

## Scripts

```bash
  npm run dev # start dev server
  npm run build # build for production
  npm run serve # locally preview production build
```

## vite 插件

- vite-plugin-mock - 用于本地及开发环境数据 mock
- vite-plugin-html - 用于 html 模版转换，可以在 html 文件内进行书写模版语法
- vite-plugin-style-import - 用于组件库样式按需引入
- vite-plugin-compression - 用于打包输出.gz|.br 文件
- vite-plugin-svg-icons - 快速生成 svg sprite

## 初始化遇到的坑

1.vite 最新版 3.x 引入 element-ui 报错，原因是 vite 最新版的 esbuild 与之不兼容解决办法：把 vite 降级到 2.x https://github.com/vitejs/vite/issues/3370

2.修改 element-ui 主题色，sass 会报出 element 源码 scss 除号错误解决办法：把 sass 做降级处理 https://github.com/twbs/bootstrap/issues/34051

3.eslint 与 prettierrc 一起配置会出错意外的冲突报错解决办法：eslint-config-prettier 可以冲突处理，但是还是有 Replace ↹↹↹↹↹ with ··········不知名的报错,eslint 配置"useTabs": false https://github.com/prettier/eslint-plugin-prettier/issues/102

4.vue 和 jsx 混写，采用@vitejs/plugin-vue-jsx

5.引入 svg 图标，采用 vite-plugin-svg-icons

6.vite 不支持动态引入 import,esm 更不支持 require,采用 vite 官方的解决方案 import.meta.glob，按需注册 store 里有用到

7.vite-plugin-style-import 版本 1.4 已上样式丢失，暂时锁定版本 1.0.1

8. vue-qr 版本 2.5.0，新版本下载速度慢

## 写在开发之前

### 2022.04.21 更新

- [优化] 由于页签调整，影响到了全局高度。现对右侧高度做统一调整。
- [删除] 面包屑/pageHeader 组件
