// import store from '@/store';
import { Message } from 'element-ui';
import Api from './api';
import { downloadFile } from '@/utils/util';

export async function getShopName(params) {
  const { data } = await Api.baseApi({ ...params }, 'getShopName');
  return data && data.length ? data[0].shopperName : '';
}

export async function manual(params) {
  const { data } = await Api.baseApi({ ...params }, 'manual');
  if (data.needDownload) {
    downloadFile({ data: data.txt }, '报文.txt');
    Message.success('手动托收成功');
  } else {
    Message.waring('手动托收失败');
  }
}

export async function financialManual(params) {
  try {
    const res = await Api.exportApi({ ...params }, 'manualElink');
    Message.success('手动托收成功');
    downloadFile(res);
  } catch (error) {
    Message.waring('手动托收失败');
  }
}
