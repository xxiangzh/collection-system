import Vue from 'vue';
import { Message } from 'element-ui';
import SvgIcon from '@/components/SvgIcon/index.vue';
import { useProject } from '@/hooks/event/useProject';
import Api from './api.js';

function renderReading(
  h,
  { type, currentReadingBefore, priorReadingBefore, currentReadingAfter, priorReadingAfter },
  readingType
) {
  return (
    <el-tooltip class="item" effect="dark" content={type === 'CURRENT' ? '本期读数' : '上期读数'} placement="top">
      {readingType === 'before' ? (
        <div>{type === 'CURRENT' ? currentReadingBefore : priorReadingBefore}</div>
      ) : (
        <div>{type === 'CURRENT' ? currentReadingAfter : priorReadingAfter}</div>
      )}
    </el-tooltip>
  );
}

export default ({ row, $index, obj }) => {
  return (
    <span>
      <SvgIcon
        class="ml-5"
        name="ic_detail"
        size="14"
        nativeOnClick={async (event) => {
          event.stopPropagation();
          if (!row.shareMeterDetails) {
            try {
              const { chargeObjectId, chargeObjectType, productId, productName, receivableMonth, relationOrderId } = row;
              const { data } = await Api.baseApi(
                {
                  chargeObjectId,
                  chargeObjectType,
                  customerId: obj?._activeRow?.customerId,
                  customerType: obj?._activeRow?.customerType,
                  masterOwnerId: obj?._activeRow?.masterOwnerId,
                  orderId: relationOrderId,
                  productId,
                  productName,
                  projectId: useProject().projectId,
                  receivableMonth,
                },
                'shareMeterDetails'
              );
              row.shareMeterDetails = data;
            } catch (e) {
              console.log(e);
            }
          }
          if (!row.shareMeterDetails?.length) {
            Message.warning('暂无调整记录');
          } else {
            Vue.set(row, 'shareFlag', row.shareMeterDetails[0]?.shareFlag);
            setTimeout(() => {
              document.querySelector(`.popover_${row.productId}_${$index}`)?.__vue__.doToggle();
            }, 50);
          }
        }}
      ></SvgIcon>
      <el-popover
        placement="bottom"
        width="1107"
        trigger="click"
        append-to-body={false}
        class={`popover_${row.productId}_${$index}`}
      >
        <div slot="reference"></div>
        <elm-table
          border
          columns={
            row.shareFlag
              ? [
                  {
                    label: '分摊仪表号',
                    prop: 'meterNo',
                    width: 120,
                    showOverflowTooltip: true,
                  },
                  {
                    label: '分摊方案',
                    prop: 'shareRuleName',
                    width: 120,
                    showOverflowTooltip: true,
                  },
                  {
                    label: '调整前读数',
                    prop: 'readingBefore',
                    width: 110,
                    showOverflowTooltip: true,
                    /* eslint-disable-next-line no-shadow */
                    render: (h, { row }) => {
                      return renderReading(h, row, 'before');
                    },
                  },
                  {
                    label: '调整前金额',
                    prop: 'amountBefore',
                    width: 110,
                    showOverflowTooltip: true,
                  },
                  {
                    label: '调整前分摊金额',
                    prop: 'shareAmountBefore',
                    width: 120,
                    showOverflowTooltip: true,
                  },
                  {
                    label: '调整后读数',
                    prop: 'readingAfter',
                    width: 110,
                    showOverflowTooltip: true,
                    /* eslint-disable-next-line no-shadow */
                    render: (h, { row }) => {
                      return renderReading(h, row, 'after');
                    },
                  },
                  {
                    label: '调整后金额',
                    prop: 'amountAfter',
                    width: 110,
                    showOverflowTooltip: true,
                  },
                  {
                    label: '调整后分摊金额',
                    prop: 'shareAmountAfter',
                    width: 120,
                    showOverflowTooltip: true,
                  },
                  {
                    label: '调整时间',
                    prop: 'createTime',
                    width: 160,
                    showOverflowTooltip: true,
                  },
                ]
              : [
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
                    /* eslint-disable-next-line no-shadow */
                    render: (h, { row }) => {
                      return <span>{row.submeterFlag ? '是' : '否'}</span>;
                    },
                  },
                  {
                    label: '倍率',
                    prop: 'magnification',
                    width: 100,
                    showOverflowTooltip: true,
                  },
                  {
                    label: '调整前读数',
                    prop: 'readingBefore',
                    width: 100,
                    showOverflowTooltip: true,
                    /* eslint-disable-next-line no-shadow */
                    render: (h, { row }) => {
                      return renderReading(h, row, 'before');
                    },
                  },
                  {
                    label: '调整前用量',
                    prop: 'usageBefore',
                    width: 100,
                    showOverflowTooltip: true,
                  },
                  {
                    label: '调整前金额',
                    prop: 'amountBefore',
                    width: 110,
                    showOverflowTooltip: true,
                  },
                  {
                    label: '调整后读数',
                    prop: 'readingAfter',
                    width: 100,
                    showOverflowTooltip: true,
                    /* eslint-disable-next-line no-shadow */
                    render: (h, { row }) => {
                      return renderReading(h, row, 'after');
                    },
                  },
                  {
                    label: '调整后用量',
                    prop: 'usageAfter',
                    width: 100,
                    showOverflowTooltip: true,
                  },
                  {
                    label: '调整后金额',
                    prop: 'amountAfter',
                    width: 110,
                    showOverflowTooltip: true,
                  },
                  {
                    label: '调整时间',
                    prop: 'createTime',
                    width: 160,
                    showOverflowTooltip: true,
                  },
                ]
          }
          data={row.shareMeterDetails ?? []}
          showPagination={false}
          highlight-current-row={false}
          max-height={500}
        />
      </el-popover>
    </span>
  );
};
