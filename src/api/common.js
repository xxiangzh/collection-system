/*
 * @Author: wyf
 * @Date: 2021-11-17 09:33:15
 * @LastEditTime: 2022-09-13 09:47:13
 * @LastEditors: caihuijie
 * @Description: 全局通用接口
 * @FilePath: \collection-system\src\api\common.js
 */
import request from 'configs/fetch';
import { service } from 'configs/baseUrl';
import store from '@/store';

const { base, core } = service;

// 获取随机编码
export async function getRandomCode(data) {
  return request({
    url: `${base}/fee/product/getCode`,
    method: 'post',
    data,
  });
}

// 获取当前用户物业项目列表（输入框，模糊搜索）
export async function getProjectListByInput(data) {
  return request({
    url: `${core}/org/project/listByCurrentEmployee`,
    method: 'post',
    data,
  });
}

// 审核
export async function handleCheck(data) {
  return request({
    url: `${base}/chr/charge/check`,
    method: 'post',
    data,
  });
}
// 反审核
export async function handleReCheck(data) {
  return request({
    url: `${base}/chr/charge/cancelCheck`,
    method: 'post',
    data,
  });
}

// 存储支付参数
export async function setPay(data) {
  // 操作人
  const { userName, employeeId } = store.state.user.userData;
  data.payingContext.requestParam.accountPayRequestParam.payRequestParam = {
    ...data.payingContext.requestParam.accountPayRequestParam.payRequestParam,
    payeeUser: userName,
    chargeEmployeeId: employeeId,
  };
  // 支付方式设置为二维码
  data.payingContext = {
    ...data.payingContext,
    chargeChannel: 'WEB',
  };
  return request({
    url: `${base}/chr/charge/setPaying`,
    method: 'post',
    data,
  });
}

// 批量打印
export async function receiptBatchPreview(data) {
  return request({
    url: `${base}/open/electronicreceipt/batchprint`,
    method: 'post',
    data,
  });
}
// 打印
export async function receiptPreview(data) {
  return request({
    url: `${base}/open/electronicreceipt/preview`,
    method: 'post',
    data,
  });
}
// 缴费通知单打印
export async function paymentNoticePreview(data) {
  return request({
    url: `${base}/receivable/overview/normal/paymentnoticepreview`,
    method: 'post',
    data,
  });
}

// 红冲
export async function setRed(data) {
  return request({
    url: `${base}/chr/charge/redHedge`,
    method: 'post',
    data,
  });
}

// 修改备注
export async function handleMark(data) {
  return request({
    url: `${base}/chr/charge/modifySerialRemark`,
    method: 'post',
    data,
  });
}
