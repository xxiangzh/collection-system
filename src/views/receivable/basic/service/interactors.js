// import store from '@/store';
// import { Message, MessageBox } from 'element-ui';
import { useProject } from '@/hooks/event/useProject';
import { Message } from 'element-ui';
import * as dayjs from 'dayjs';
import Api from './api';

// 预收-收费项查询
export async function advanceDetails(params) {
  return new Promise(async (resolve, reject) => {
    try {
      const { data } = await Api.baseApi({ ...params }, 'advanceDetails');
      resolve(data);
    } catch (error) {
      reject(error);
    }
  });
}

// 预收-流水
export async function advanceDetailsHistory(params) {
  const { data } = await Api.baseApi({ ...params }, 'advanceDetailsHistory');
  return data;
}

// 预收收款-拉取账单
export async function advancePay(params) {
  return new Promise(async (resolve, reject) => {
    try {
      const { data } = await Api.baseApi({ ...params }, 'advancePay');
      resolve(data);
    } catch (error) {
      reject(error);
    }
  });
}

// oms支付
export async function omsReq(params) {
  return new Promise(async (resolve, reject) => {
    try {
      const { data } = await Api.omsReq(params, 'omsReq');
      resolve(data);
    } catch (error) {
      reject(error);
    }
  });
}

// serPay 存储参数
export async function setPay(params) {
  return new Promise(async (resolve, reject) => {
    try {
      const { data } = await Api.baseApi(params, 'setPay');
      resolve(data);
    } catch (error) {
      reject(error);
    }
  });
}

// 应收月份汇总
export async function getReceivableMonthTotal(params) {
  return new Promise(async (resolve, reject) => {
    try {
      const { data } = await Api.baseApi(params, 'getReceivableMonthTotal');
      resolve(data);
    } catch (error) {
      reject(error);
    }
  });
}

// 应收月份明细
// export async function getReceivableMonthDetail(params) {
//   return new Promise(async (resolve, reject) => {
//     try {
//       const { data } = await Api.baseApi(params, 'getReceivableMonthDetail');
//       resolve(data);
//     } catch (error) {
//       reject(error);
//     }
//   });
// }

// 获取违约金
export async function getLiquidated(params) {
  const { data } = await Api.baseApi(params, 'getLiquidated');
  return data;
}

// 应收调整
export async function adjustReceivable(params) {
  await Api.baseApi(params, 'adjustReceivable');
  Message.success('调整成功');
}

// 违约金调整
export async function adjustLiquidated(params) {
  await Api.baseApi(params, 'adjustLiquidated');
  Message.success('减免违约金调整成功');
}

// 欠费明细
export async function arrearsDetailTable(params) {
  const { data } = await Api.baseApi(
    {
      ...params,
      projectId: useProject().projectId,
    },
    'arrearsDetailTable'
  );
  const { feeProductLabelList, monthDetailList } = data;
  // 表头
  let columns = [];
  columns = feeProductLabelList.map((i) => {
    i.label = i.productName;
    i.prop = i.productId;
    i.showOverflowTooltip = true;
    return i;
  });
  columns = [
    {
      label: '月份分类',
      prop: 'monthType',
      showOverflowTooltip: true,
    },
    {
      label: '月份',
      prop: 'receivableMonth',
      showOverflowTooltip: true,
    },
    {
      label: '类别',
      prop: 'type',
      showOverflowTooltip: true,
    },
    ...columns,
    {
      label: '总欠费金额',
      prop: 'amount',
      showOverflowTooltip: true,
    },
  ];

  // 表格
  let tableData = [];
  monthDetailList.forEach((i) => {
    let amountObj = {}; // 基本费
    let penalObj = {}; // 违约金

    i.feeProductList.forEach((j) => {
      amountObj = {
        ...amountObj,
        [j.productId]: j.amount,
      };
      penalObj = {
        ...penalObj,
        [j.productId]: j.penal,
      };
    });

    tableData = [
      ...tableData,
      {
        monthType: dayjs().isSame(i.receivableMonth, 'month') ? '本月' : '往月',
        type: '基本费',
        amount: i.totalAmount,
        receivableMonth: dayjs(i.receivableMonth).format('YYYY-MM'),
        ...amountObj,
      },
      {
        monthType: dayjs().isSame(i.receivableMonth, 'month') ? '本月' : '往月',
        type: '违约金',
        amount: i.totalPanel,
        receivableMonth: dayjs(i.receivableMonth).format('YYYY-MM'),
        [i.productId]: i.penal,
        ...penalObj,
      },
    ];
  });

  return {
    tableData,
    columns,
  };
}
