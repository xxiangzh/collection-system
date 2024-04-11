// import store from '@/store';
import { Message } from 'element-ui';
import Api from './api';
import { downloadFile } from '@/utils/util';

export async function getShopName(params) {
  const { data } = await Api.baseApi({ ...params }, 'getShopName');
  return data && data.length ? data[0].shopperName : '';
}

export async function manual(params) {
  await Api.baseApi({ ...params }, 'manual', {
    timeout: 10 * 60 * 1000,
  });
  Message.success('手动托收成功');
}

export async function financialManual(params) {
  try {
    const res = await Api.exportApi({ ...params }, 'manualElink', {
      timeout: 10 * 60 * 1000,
    });
    Message.success('下载成功，详见下载文件');
    downloadFile(res);
  } catch (error) {
    Message.error('下载失败');
  }
}
