/*
 * @Author: liying
 * @Date: 2021-07-09 11:38
 * @Last Modified by: liying
 * @Last Modified time: 2021-07-29
 * @Description: 导入导出模块
 */
import { Loading, Message } from 'element-ui';
import uploadApi from '@/api/upload';
import router from '@/router';
import { downloadFile, isEmpty } from '@/utils/util';
import { UPLOAD_TEXT, EXPORT_TEXT } from '../Enums';

const state = () => ({});

const getters = {};

const actions = {
  /**
   * 导入文件
   * @file 文件
   * @typeName 必传，表示是哪个类型的列表
   */
  async upload({ rootState }, payload) {
    const { file, ...rest } = payload;
    const { configParams } = rest;
    delete rest.configParams;
    const typeName = payload?.typeName || rootState.useRoute?.meta?.typeName || router.currentRoute.meta?.typeName;
    delete rest?.typeName;
    const formData = new FormData();
    formData.append('file', file);
    if (rest && Object.keys(rest).length) {
      Object.keys(rest).forEach((i) => {
        formData.append(i, rest[i]);
      });
    }
    const loadingInstance = Loading.service({
      fullscreen: true,
      text: UPLOAD_TEXT,
    });
    return new Promise(async (resolve, reject) => {
      try {
        const res = await uploadApi.upload(formData, typeName, configParams);
        loadingInstance.close();
        if (res?.data?.type === 'application/json') {
          const reader = new FileReader();
          reader.readAsText(res.data, 'utf-8');
          reader.onload = function () {
            const parseObj = JSON.parse(reader?.result ?? '');
            if (parseObj.errorCode === 1) {
              Message.error(parseObj?.message);
              reject();
            } else if (parseObj.errorCode === 2) {
              // 报错信息过长，逗号换成换行
              const errorMsg = parseObj?.message.replace(/，/g, '<br/>');
              Message.error({
                dangerouslyUseHTMLString: true,
                message: `<div>${errorMsg}</div>`,
                customClass: 'errorMsgOverflow',
              });
              reject();
            } else {
              Message.success('导入结束');
              resolve(parseObj.data);
            }
          };
          return;
        }
        downloadFile(res);
        resolve();
        // dispatch('common/defaultQuery', {}, { root: true });
        // dispatch('table/getTableData', { typeName }, { root: true });
      } catch (error) {
        reject(error);
        loadingInstance.close();
      }
    });
  },

  /**
   * 导出文件
   * @params 参数
   * @typeName 必传，表示是哪个类型的列表
   */
  async exportFile({ rootState }, payload) {
    const { keywords } = rootState.common;
    const typeName = payload?.typeName || rootState.useRoute?.meta?.typeName || router.currentRoute.meta?.typeName;
    const loadingInstance = Loading.service({
      fullscreen: true,
      text: EXPORT_TEXT,
    });

    try {
      const params = isEmpty(payload) ? keywords : payload;
      const { configParams } = params;
      delete params.configParams;
      const res = await uploadApi.export({ ...params }, typeName, configParams);
      loadingInstance.close();
      downloadFile(res);
      if (res?.data?.type !== 'application/json') {
        Message.success('导出成功');
      }
    } catch (error) {
      loadingInstance.close();
    }
  },

  /**
   * 导出文件模板
   * @typeName 必传，表示是哪个类型的列表
   */
  async exportTemplate({ rootState }, payload) {
    return new Promise(async (resolve, reject) => {
      console.log(payload, 'payload');
      const { keywords } = rootState.common;
      const typeName = payload?.typeName || rootState.useRoute?.meta?.typeName || router.currentRoute.meta?.typeName;
      delete payload?.typeName;
      const loadingInstance = Loading.service({
        fullscreen: true,
        text: EXPORT_TEXT,
      });

      try {
        const params = isEmpty(payload) ? keywords : payload;
        const { configParams } = params;
        delete params.configParams;
        const res = await uploadApi.exportTemplate({ ...params }, typeName, configParams);
        loadingInstance.close();
        downloadFile(res);
        resolve();
        // Message.success('下载成功');
      } catch (error) {
        Message.error('下载模板失败');
        reject(error);
        loadingInstance.close();
      }
    });
  },
};

const mutations = {};

export default {
  namespaced: true,
  state,
  getters,
  actions,
  mutations,
};
