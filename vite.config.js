/*
 * @Author: LenGxin
 * @Date: 2021-06-30 15:06:51
 * @Last Modified by: LenGxin
 * @Last Modified time: 2021-07-20 16:51:26
 */
import { loadEnv } from 'vite';
import path from 'path';
import qiankun from 'vite-plugin-qiankun';

import { createVitePlugins } from './build/vite/plugin';
import { createProxy } from './build/vite/proxy';
import { formatEnv } from './build/utils';

const resolve = (dir) => {
  return path.join(process.cwd(), '.', dir);
};

export default ({ command, mode }) => {
  const root = process.cwd();

  const env = loadEnv(mode, root);
  console.log(env, 'env');
  const vitEnv = formatEnv(env);

  const { VITE_PUBLIC_PATH, VITE_PROXY, VITE_PORT } = vitEnv;

  const isBuild = command === 'build';

  console.log('环境配置参数：', vitEnv, '运行命令：', command, '当前运行环境：', mode);

  return {
    resolve: {
      alias: {
        '~': resolve('./'),
        '@': resolve('src'),
        assets: resolve('./src/assets'),
        components: resolve('./src/components'),
        configs: resolve('./src/configs'),
      },
      dedupe: ['vue'],
      conditions: ['import', 'require'],
    },

    plugins: [
      qiankun('SF11', {
        useDevMode: process.env.NODE_ENV === 'localhost',
      }),
      ...createVitePlugins(vitEnv, isBuild),
    ],

    base: VITE_PUBLIC_PATH,

    server: {
      host: '0.0.0.0',
      port: VITE_PORT,
      open: true,
      cors: true,
      proxy: createProxy(VITE_PROXY),
      // port: 443,
      // https: {
      //   key: path.resolve(__dirname, 'certs/key.pem'),
      //   cert: path.resolve(__dirname, 'certs/cert.pem'),
      // },
    },

    css: {
      preprocessorOptions: {
        // element更换主题色
        scss: {
          additionalData: `@import '@/configs/theme.scss';`,
          javascriptEnabled: true,
        },
      },
    },

    optimizeDeps: {
      include: [
        // 'vue',
        // 'vue-router',
        // 'vuex'
      ],
    },

    // 生产环境配置，参考https://www.pipipi.net/vite/config/#build-options
    build: {
      assetsInlineLimit: 4096,
      cssCodeSplit: true,
      sourcemap: false,
      terserOptions: {
        compress: {
          drop_console: true,
          drop_debugger: true,
        },
      },
    },
    esbuild: {
      target: 'esnext',
    },
  };
};
