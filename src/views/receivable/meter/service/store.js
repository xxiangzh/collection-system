import store from '@/store';
import { Message, MessageBox } from 'element-ui';
import { useProject } from '@/hooks/event/useProject';
import Api from './api';

/**
 * @meterState 抄表状态
 * @ids 选中抄表id集合
 */
const state = () => ({
  meterState: '0',
  ids: [],
});

const getters = {};

// actions
const actions = {
  // 获取锁定汇总计算
  getLockNumSum({ state }) {
    return new Promise(async (resolve, reject) => {
      try {
        const { data } = await Api.baseApi(
          {
            projectId: useProject().projectId,
            ids: state.ids,
          },
          'lockDetail'
        );
        resolve(data);
      } catch (error) {
        reject(error);
      }
    });
  },

  // 锁定
  setLock({ state }) {
    return new Promise(async (resolve, reject) => {
      try {
        const { data } = await Api.baseApi(
          {
            projectId: useProject().projectId,
            ids: state.ids,
          },
          'lockDetail'
        );
        await store.dispatch(`table/getTableData`);
        await store.dispatch(`statistics/getStatisticData`);
        Message.success('锁定成功');
        resolve(data);
      } catch (error) {
        reject(error);
      }
    });
  },

  // 取消锁定
  cancelLock({ state }) {
    MessageBox.confirm(`确定要解锁仪表度数么？解锁之后可以修改，并重新锁定`, ' 解锁确认', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      customClass: 'danger-msg',
      center: true,
      roundButton: true,
    })
      .then(async () => {
        await Api.baseApi(
          {
            projectId: useProject().projectId,
            ids: state.ids,
          },
          'unlock'
        );
        await store.dispatch(`table/getTableData`);
        await store.dispatch(`statistics/getStatisticData`);
        Message.success('取消锁定成功');
      })
      .catch((err) => {
        console.log(err);
      });
  },
};

// mutations
const mutations = {
  SET_STATUS(state, payload) {
    state.meterState = payload;
  },
  SET_IDS(state, payload) {
    state.ids = payload;
  },
};

export default {
  namespaced: true,
  state,
  getters,
  actions,
  mutations,
};
