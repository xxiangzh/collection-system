/*
 * @Author: wyf
 * @Date: 2021-10-09 17:01:33
 * @LastEditTime: 2021-12-17 15:33:16
 * @LastEditors: Please set LastEditors
 * @Description: In User Settings Edit
 */
import { Message } from 'element-ui';
import Api from './api';

/**
 * 获取dialog中tableData
 */
export async function confirmRefundFn(params) {
  await Api.baseApi(params, 'confirmRefund');
  Message.success('操作成功');
}
