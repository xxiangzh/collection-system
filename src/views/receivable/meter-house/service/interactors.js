import { Message, MessageBox } from 'element-ui';
import { getRouteStore } from '@/store';
import { useProject } from '@/hooks/event/useProject';
import Api from './api';

let vm = null;
export const sendThis = (_this) => {
  vm = _this;
};

// 导入保存
export async function importSave(rows) {
  return new Promise(async (resolve, reject) => {
    try {
      await Api.baseApi(
        {
          dataItemList: rows,
        },
        'importSave',
        { timeout: 5 * 60 * 1000 }
      );
      Message.success('保存成功');
      // window.history.back();
      resolve(true);
    } catch (error) {
      reject(error);
    }
  });
}

// 锁定
export async function setLock(meterReadingIdList) {
  return new Promise(async (resolve, reject) => {
    try {
      const { data } = await Api.baseApi(
        {
          projectId: useProject().projectId,
          meterReadingIdList,
        },
        'lock'
      );
      Message.success('锁定成功');
      const store = getRouteStore();
      await store.dispatch(`table/getTableData`);
      // await store.dispatch(`statistics/getStatisticData`);
      resolve(data);
    } catch (error) {
      reject(error);
    }
  });
}

// 获取锁定汇总计算
export async function getLockNumSum(meterReadingIdList) {
  if (!meterReadingIdList || !meterReadingIdList.length) return Message.error('请选择锁定对象');
  return new Promise(async (_, reject) => {
    try {
      const { data } = await Api.baseApi(
        {
          projectId: useProject().projectId,
          meterReadingIdList,
        },
        'lockDetail'
      );
      MessageBox.confirm(
        `<span>${useProject().projectName}</span
    >锁定抄表读数 <span>${data.lockCount}</span> 条，其中用量为0的仪表 <span>${data.lockZeroCount}</span> 条。请确认是否锁定！`,
        '抄表读数锁定',
        {
          confirmButtonText: '锁定',
          cancelButtonText: '取消',
          customClass: 'danger-msg',
          dangerouslyUseHTMLString: true,
        }
      )
        .then(async () => {
          await setLock(meterReadingIdList);
        })
        .catch((err) => {
          console.log(err);
        });
    } catch (error) {
      reject(error);
    }
  });
}

// 生成应收
export async function setReceivable(meterReadingIdList) {
  return new Promise(async (resolve, reject) => {
    try {
      const { data } = await Api.baseApi(
        {
          projectId: useProject().projectId,
          meterReadingIdList,
        },
        'receivable'
      );
      const store = getRouteStore();
      await store.dispatch(`table/getTableData`);
      // await store.dispatch(`statistics/getStatisticData`);
      Message.success('应收生成成功');
      resolve(data);
    } catch (error) {
      reject(error);
    }
  });
}

// 获取应收汇总计算
export async function getReceivableNumSum(meterReadingIdList) {
  return new Promise(async (resolve, reject) => {
    try {
      const { data } = await Api.baseApi(
        {
          projectId: useProject().projectId,
          meterReadingIdList,
        },
        'receivableDetail'
      );
      resolve(data);
    } catch (error) {
      reject(error);
    }
  });
}

// 取消锁定
export async function cancelLock(meterReadingIdList) {
  if (!meterReadingIdList || !meterReadingIdList.length) return Message.error('请选择锁定对象');
  MessageBox.confirm(`确认要解锁仪表读数？<br />解锁之后可以修改，并重新锁定。`, '抄表读数锁定', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    customClass: 'danger-msg',
    dangerouslyUseHTMLString: true,
  })
    .then(async () => {
      await Api.baseApi(
        {
          projectId: useProject().projectId,
          meterReadingIdList,
        },
        'unlock'
      );
      Message.success('取消锁定成功');
      const store = getRouteStore();
      await store.dispatch(`table/getTableData`);
      // await store.dispatch(`statistics/getStatisticData`);
    })
    .catch((err) => {
      console.log(err);
    });
}

// 计算金额
export async function calProductAmount(row) {
  return new Promise(async (resolve, reject) => {
    try {
      const { data } = await Api.baseApi(row, 'calProductAmount');
      resolve(data);
    } catch (error) {
      reject(error);
    }
  });
}

// 获取分表列表
export async function getSubMeterList(row) {
  return new Promise(async (resolve, reject) => {
    try {
      const { projectId, chargeObjectId, chargeObjectType, productId, receivableMonth } = row;
      if (projectId && chargeObjectId && chargeObjectType && productId && receivableMonth) {
        const { data } = await Api.baseApi(row, 'submeterlist');
        resolve(data || []);
      } else {
        resolve([]);
      }
    } catch (error) {
      reject(error);
    }
  });
}

// 获取新增分表列表
export async function getHouseSubMeterList(row) {
  return new Promise(async (resolve, reject) => {
    try {
      const { projectId, chargeObjectId, chargeObjectType, productId, receivableMonth } = row;
      if (projectId && chargeObjectId && chargeObjectType && productId && receivableMonth) {
        const { data } = await Api.baseApi(row, 'houseSubMeterList');
        resolve(data || []);
      } else {
        resolve([]);
      }
    } catch (error) {
      reject(error);
    }
  });
}

// 上期读数修改记录列表
export async function getReadingLog(params) {
  const { data } = await Api.baseApi(params, 'readingLog');
  return data;
}

// 获取上期读数
export async function getPriorPeriodReading(params) {
  const { projectId, chargeObjectId, chargeObjectType, productId, receivableMonth } = params;
  if (projectId && chargeObjectId && chargeObjectType && productId && receivableMonth) {
    const { data } = await Api.baseApi(params, 'getPriorPeriodReading');
    return data || 0;
  } else {
    return undefined;
  }
}

// 判断是否超过预警值，执行对应操作
export const isOverCost = (overCostNum, costWarnThreshold, func, isConfirm) => {
  const updateFun = async () => {
    await func();
    vm.$emit('input', false);
  };
  if (isConfirm && costWarnThreshold && !(overCostNum < 0)) {
    vm.$confirm(
      `<div style="line-height: 1.5">当前用量超过预警值<span>(${costWarnThreshold})</span>，请确认抄表读数正确！<div>是否继续？</div></div>`,
      '提示',
      {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        customClass: 'danger-msg',
        center: true,
        roundButton: true,
        dangerouslyUseHTMLString: true,
        beforeClose: async (act, instance, done) => {
          try {
            if (act === 'confirm') {
              instance.confirmButtonLoading = true;
              await updateFun();
            }
            done();
            instance.confirmButtonLoading = false;
          } catch (error) {
            console.log(error);
            instance.confirmButtonLoading = false;
          }
        },
      }
    );
  } else {
    updateFun();
  }
};

// 生成应收
export async function getRecFun(params) {
  const { data } = await Api.baseApi(params, 'getRec');
  return data;
}

// 读数调整
export async function adjustMeter(params) {
  const { data } = await Api.baseApi(params, 'adjustMeter', {
    approveCode: 'HOUSE_METER_READING_UPDATEV2',
  });
  return data;
}

// 读数调整
export async function readingRef(params) {
  const { data } = await Api.baseApi(params, 'readingRef');
  Message.success('引用成功');
  const store = getRouteStore();
  await store.dispatch(`table/getTableData`);
  return data;
}
