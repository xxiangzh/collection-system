// import store from '@/store';
import { Message } from 'element-ui';
import Api from './api';

export async function financialCallback(params) {
  const { file, ...rest } = params;
  const formData = new FormData();
  formData.append('file', file);
  if (rest && Object.keys(rest).length) {
    Object.keys(rest).forEach((i) => {
      formData.append(i, rest[i]);
    });
  }
  await Api.omsApi(formData, 'financialCallback');
  Message.success('金融联回盘成功');
}
