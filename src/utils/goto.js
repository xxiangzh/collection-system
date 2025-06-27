import request from 'configs/fetch';
import { service } from 'configs/baseUrl';
import { qiankunWindow } from 'vite-plugin-qiankun/dist/helper';

const { portal } = service;
export async function goto({ code, path }) {
  const { data } = await request({
    url: `${portal}/portal/resource/treeAllResource`,
    method: 'post',
    data: {},
  });
  const node = Object.values(data || {})
    .reduce((pre, cur) => [...pre, ...cur], [])
    ?.find(({ nodeType }) => nodeType === code);
  if (node) {
    const { nodeType, path: nodePath, id } = node;
    const systemCode = Object.keys(data).find((key) => {
      return data[key].find((item) => item === node);
    });
    window.open(
      qiankunWindow.__POWERED_BY_QIANKUN__
        ? `${window.location.origin}/${nodeType}#${path}?system_id=${id}&systemCode=${systemCode}`
        : `${nodePath}${nodePath.endsWith('/') ? path.slice(1) : path}?system_id=${id}`
    );
  }
}
