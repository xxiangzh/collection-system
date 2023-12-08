import Vue from 'vue';
import SvgIcon from '@/components/SvgIcon/index.vue';
import { useProject } from '@/hooks/event/useProject';
import Api from './api.js';

const obj = {};
export const sendObj = (name, val) => {
  obj[name] = val;
};

// penalPayingAmount 违约金支付中 penalAmount 违约金待缴  productPayingAmount 基本费支付中  productPendingAmount 基本费待支付
const getFeeStatusStr = (paying, pending, key) => {
  let status = '';
  let text = '';
  if (obj.vm?.Big(paying).toNumber()) {
    status = 'success';
    text = '支付中';
  } else if (!obj.vm?.Big(paying).toNumber() && !obj.vm?.Big(pending).toNumber()) {
    status = 'success';
    text = '已缴';
  } else {
    status = 'error';
    text = '待缴';
  }
  return key === 'text' ? text : status;
};

// 收费项勾选
const bothChange = (checked, row, nextRow) => {
  if (checked) {
    row.isCheckBasic = true;
    nextRow.isCheckPenalty = !(getFeeStatusStr(row.penalPayingAmount, row.penalAmount, 'status') === 'success');
  } else {
    row.isCheckBasic = false;
    nextRow.isCheckPenalty = false;
  }
  obj.handleParentTable();
};

// 数据为 0 的用 -
const amountShowAs = (amount) => {
  return !Number(amount) ? '-' : amount;
};

export const columns = [
  {
    type: 'selection',
    width: 50,
    reserveSelection: true,
  },
  {
    label: '应收月份',
    prop: 'receivableMonth',
    showOverflowTooltip: true,
  },
  {
    label: '客户名称',
    prop: 'customerName',
    showOverflowTooltip: true,
  },
  {
    label: '基本费',
    prop: 'totalProductPayableAmount',
    showOverflowTooltip: true,
    render: (h, { row }) => {
      return <span>{amountShowAs(row.totalProductPayableAmount)}</span>;
    },
  },
  {
    label: '违约金',
    prop: 'totalPenalPayableAmount',
    showOverflowTooltip: true,
    render: (h, { row }) => {
      return <span>{amountShowAs(row.totalPenalPayableAmount)}</span>;
    },
  },
  {
    label: '应收金额',
    prop: 'totalPayableAmount',
    showOverflowTooltip: true,
    render: (h, { row }) => {
      return (
        <span>
          {amountShowAs(obj.vm?.Big(row.totalProductPayableAmount).add(row.totalPenalPayableAmount).toNumber().toFixed(2))}
        </span>
      );
    },
  },
  {
    label: '实收金额',
    prop: 'totalPaidAmount',
    showOverflowTooltip: true,
    render: (h, { row }) => {
      return <span class={row.totalPaidAmount ? 'success-color' : ''}>{amountShowAs(row.totalPaidAmount)}</span>;
    },
  },
  {
    label: '未收金额',
    prop: 'totalPendingAmount',
    showOverflowTooltip: true,
    render: (h, { row }) => {
      return <span class={row.totalPendingAmount / 1 > 0 ? 'waring-color' : ''}>{amountShowAs(row.totalPendingAmount)}</span>;
    },
  },
];

export const columnsDetail = [
  {
    label: '收费项',
    prop: 'productName',
    showOverflowTooltip: true,
    minWidth: 100,
    merge: true,
    render: (h, { row, $index }) => {
      return (
        <div style="display: flex;align-items: center;">
          <el-checkbox
            style="margin-right: 5px"
            disabled={obj.vm?.configRules?.productRule === 'ALL' || obj.vm?.configRules?.penalRule === 'MUST'}
            value={
              row.isCheckBasic || (obj._activeRow.detailList[$index + 1] && obj._activeRow.detailList[$index + 1].isCheckPenalty)
            }
            onChange={(flag) => bothChange(flag, row, obj._activeRow.detailList[$index + 1])}
          />
          <div style="text-overflow: ellipsis;overflow: hidden;">{row.productName}</div>
          <el-popover placement="bottom" width="1107" trigger="click" append-to-body={false}>
            <SvgIcon
              class="ml-5"
              slot="reference"
              name="ic_detail"
              size="14"
              nativeOnClick={async () => {
                if (!row.shareMeterDetails) {
                  Vue.set(row, 'loadingShareMeterDetails', true);
                  try {
                    const { chargeObjectId, chargeObjectType, productId, productName, receivableMonth, relationOrderId } = row;
                    const { data } = await Api.baseApi(
                      {
                        chargeObjectId,
                        chargeObjectType,
                        orderId: relationOrderId,
                        productId,
                        productName,
                        projectId: useProject().projectId,
                        receivableMonth,
                      },
                      'shareMeterDetails'
                    );
                    row.shareMeterDetails = data;
                    row.loadingShareMeterDetails = false;
                  } catch (e) {
                    row.loadingShareMeterDetails = false;
                  }
                }
              }}
            ></SvgIcon>
            <elm-table
              border
              columns={[
                {
                  label: '仪表号',
                  prop: 'meterNo',
                  width: 100,
                  showOverflowTooltip: true,
                },
                {
                  label: '是否分表',
                  prop: 'feeTypeText',
                  width: 100,
                  showOverflowTooltip: true,
                },
                {
                  label: '倍率',
                  prop: 'feeTypeText',
                  width: 100,
                  showOverflowTooltip: true,
                },
                {
                  label: '调整前本期读数',
                  prop: 'currentReadingBefore',
                  width: 120,
                  showOverflowTooltip: true,
                },
                {
                  label: '调整前上期读数',
                  prop: 'priorReadingBefore',
                  width: 120,
                  showOverflowTooltip: true,
                },
                {
                  label: '调整前金额',
                  prop: 'shareAmountBefore',
                  width: 100,
                  showOverflowTooltip: true,
                },
                {
                  label: '调整后本期读数',
                  prop: 'currentReadingAfter',
                  width: 120,
                  showOverflowTooltip: true,
                },
                {
                  label: '调整后上期读数',
                  prop: 'priorReadingAfter',
                  width: 120,
                  showOverflowTooltip: true,
                },
                {
                  label: '调整后金额',
                  prop: 'shareAmountAfter',
                  width: 100,
                  showOverflowTooltip: true,
                },
                {
                  label: '调整时间',
                  prop: 'createTime',
                  width: 100,
                  showOverflowTooltip: true,
                },
              ]}
              data={row.shareMeterDetails ?? []}
              showPagination={false}
              highlight-current-row={false}
              max-height={500}
              v-loading={row.loadingShareMeterDetails}
            />
          </el-popover>
        </div>
      );
    },
  },
  {
    label: '费用类别',
    prop: 'lineType',
    width: 100,
    showOverflowTooltip: true,
    render: (h, { row }) => {
      const isExistPenal = (rowData) => {
        // 利用表格中的五个字段+违约金支付中字段是否为0，判断是否有违约金
        const arr = [
          Number(rowData.penalPayableAmount),
          Number(rowData.penalDeductionAmount),
          Number(rowData.penalPaidAmount),
          Number(rowData.penalAmount),
          Number(rowData.penalPayingAmount),
        ];
        return arr.some((item) => item !== 0);
      };
      return (
        <div>
          <div>
            {!(row.lineType === '基本费' && !isExistPenal(row)) && (
              <el-checkbox
                style="margin-right: 5px"
                value={row.lineType === '基本费' ? row.isCheckBasic : row.isCheckPenalty}
                disabled={
                  row.lineType === '基本费'
                    ? obj.vm?.configRules?.productRule === 'ALL'
                    : obj.vm?.configRules?.penalRule === 'MUST' ||
                      getFeeStatusStr(row.penalPayingAmount, row.penalAmount, 'status') === 'success'
                }
                onChange={(v) => {
                  row.lineType === '基本费' ? (row.isCheckBasic = v) : (row.isCheckPenalty = v);
                  obj.handleParentTable();
                }}
              />
            )}
            {row.lineType}
          </div>
        </div>
      );
    },
  },
  {
    label: '调整前应收金额',
    prop: 'originalProductAmount',
    width: 120,
    showOverflowTooltip: true,
    render: (h, { row }) => {
      const amount = row.lineType === '基本费' ? row.originalProductAmount : row.penalPayableAmount;
      return <span>{amountShowAs(amount)}</span>;
    },
  },
  {
    label: '调整金额',
    prop: 'penalDeductionAmount',
    showOverflowTooltip: true,
    render: (h, { row }) => {
      const amount =
        row.lineType === '基本费'
          ? obj.vm?.Big(row.productPayableAmount).minus(row.originalProductAmount).toNumber().toFixed(2)
          : row.penalDeductionAmount;
      return <span>{amountShowAs(amount)}</span>;
    },
  },
  {
    label: '调整后应收金额',
    prop: 'productPayableAmount',
    width: 120,
    showOverflowTooltip: true,
    render: (h, { row }) => {
      const amount =
        row.lineType === '基本费'
          ? row.productPayableAmount
          : obj.vm?.Big(row.penalPayableAmount).plus(row.penalDeductionAmount).toNumber().toFixed(2);
      return <span>{amountShowAs(amount)}</span>;
    },
  },
  {
    label: '实收金额',
    prop: 'productPaidAmount',
    showOverflowTooltip: true,
    render: (h, { row }) => {
      const amount = row.lineType === '基本费' ? row.productPaidAmount : row.penalPaidAmount;
      return <span>{amountShowAs(amount)}</span>;
    },
  },
  {
    label: '未收金额',
    prop: 'productPendingAmount',
    showOverflowTooltip: true,
    render: (h, { row }) => {
      const amout = row.lineType === '基本费' ? row.productPendingAmount : row.penalAmount;
      return (
        <span
          class={
            row.lineType === '基本费'
              ? row.productPendingAmount / 1 > 0
                ? 'waring-color'
                : ''
              : row.penalAmount / 1 > 0
              ? 'waring-color'
              : ''
          }
        >
          {amountShowAs(amout)}
        </span>
      );
    },
  },
];

export const columnsDetailMulti = [
  {
    label: '收费对象',
    prop: 'chargeObjectName',
    showOverflowTooltip: true,
    width: 180,
    merge: true,
    render: (h, { row, $index }) => {
      return (
        <div style="overflow: hidden; text-overflow: ellipsis;">
          <el-checkbox
            style="margin-right: 5px"
            disabled={obj.vm?.configRules?.productRule === 'ALL' || obj.vm?.configRules?.penalRule === 'MUST'}
            value={
              row.isCheckBasic || (obj._activeRow.detailList[$index + 1] && obj._activeRow.detailList[$index + 1].isCheckPenalty)
            }
            onChange={(flag) => bothChange(flag, row, obj._activeRow.detailList[$index + 1])}
          />
          {row.chargeObjectName}
        </div>
      );
    },
  },
  {
    label: '收费项',
    prop: 'productName',
    showOverflowTooltip: true,
    merge: true,
  },
  ...columnsDetail.filter((i) => i.prop !== 'productName'),
];
