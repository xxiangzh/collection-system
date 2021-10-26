// import store from '@/store';
// import { Message, MessageBox } from 'element-ui';
import { useProject } from '@/hooks/event/useProject';
import Api from './api';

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
        monthType: i.receivableMonth === new Date() ? '本月' : '往月',
        monthTypeId: i.receivableMonth === new Date() ? 1 : 0,
        type: '基本费',
        amount: i.totalAmount,
        receivableMonth: i.receivableMonth,
        ...amountObj,
      },
      {
        monthType: i.receivableMonth === new Date() ? '本月' : '往月',
        monthTypeId: i.receivableMonth === new Date() ? 1 : 0,
        type: '违约金',
        amount: i.totalPanel,
        receivableMonth: i.receivableMonth,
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
