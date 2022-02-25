// import store from '@/store';
import { Message } from 'element-ui';
import Api from './api';

export async function getShopName(params) {
  const { data } = await Api.baseApi({ ...params }, 'getShopName');
  return data && data.length ? data[0].shopperName : '';
}

export function exportTxt(name, data) {
  const urlObject = window.URL || window.webkitURL || window;
  const exportBlob = new Blob([data], { type: 'text/plain,charset=GBK' });
  const savelink = document.createElementNS('http://www.w3.org/1999/xhtml', 'a');
  savelink.href = urlObject.createObjectURL(exportBlob);
  savelink.download = name;

  const ev = document.createEvent('MouseEvents');
  ev.initMouseEvent('click', true, false, window, 0, 0, 0, 0, 0, false, false, false, false, 0, null);
  savelink.dispatchEvent(ev);
}

export async function manual(params) {
  const { data } = await Api.baseApi({ ...params }, params.collectionOrg === 'FINANCE_UNION' ? 'manualElink' : 'manual');
  if (data?.message) {
    Message.warning(data.message);
  } else {
    Message.success('手动托收成功');
  }
  console.log(data);
  if (data.needDownload) {
    exportTxt('报文.txt', data.txt);
  }
}
