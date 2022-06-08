import { Message, MessageBox } from 'element-ui';
import store from '@/store';
import { useProject } from '@/hooks/event/useProject';
import Api from './api';

// 导入保存
export async function importSave(rows) {
  return new Promise(async (resolve, reject) => {
    try {
      await Api.baseApi(
        {
          dataItemList: rows,
        },
        'importSave'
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
      const { data } = await Api.baseApi(row, 'submeterlist');
      resolve(data);
    } catch (error) {
      reject(error);
    }
  });
}
