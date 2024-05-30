import { resolve } from 'path';
import { writeFile } from 'fs/promises';

function generateRandomVersion() {
  return Math.random().toString(36).substring(2, 8); // 生成一个8位的随机字符串作为版本号
}
// 自定义Vite插件
let buildOutputDir = '';
export function generateVersionFilePlugin() {
  return {
    name: 'generate-version-file',
    apply: 'build',
    configResolved(config) {
      // 使用 configResolved 钩子来保存配置
      buildOutputDir = config.build.outDir;
    },
    async closeBundle() {
      const version = generateRandomVersion();
      const versionFilePath = resolve(buildOutputDir, 'version.json');
      import.meta.env.VITE_APP_VERSION = version
      await writeFile(versionFilePath, JSON.stringify({ version }, null, 2), 'utf-8');
      console.log(`Generated version file at ${versionFilePath} with version: ${version}`);
    },
  };
}
