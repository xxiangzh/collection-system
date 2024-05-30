import { resolve } from 'path';
import { writeFile, readFile } from 'fs/promises';
function generateRandomVersion() {
  return Math.random().toString(36).substring(2, 8); // 生成一个8位的随机字符串作为版本号
}
// 自定义Vite插件
let buildOutputDir = '';
export function generateVersionFilePlugin() {
  return {
    name: 'generate-version-file',
    apply: 'build',
    enforce: 'post', // 确保在HTML被写入磁盘之后执行
    configResolved(config) {
      // 使用 configResolved 钩子来保存配置
      buildOutputDir = config.build.outDir;
    },
    async closeBundle() {
      const version = generateRandomVersion();
      const versionFilePath = resolve(buildOutputDir, 'version.json');
      await writeFile(versionFilePath, JSON.stringify({ version }, null, 2), 'utf-8');

      const indexPath = resolve(buildOutputDir, 'index.html'); // 假设输出目录为默认的 'dist'
      // 读取并替换 HTML 文件中的占位符
      let content = await readFile(indexPath, 'utf-8');
      content = content.replace(/__VITE_APP_VERSION__/g, version);
      // 写回修改后的内容
      await writeFile(indexPath, content, 'utf-8');
      console.log(`Generated version file at ${versionFilePath} with version: ${version}`);
    },
  };
}
