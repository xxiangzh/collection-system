import ElmBadge from '@/components/Elm-badge/index.vue';

export const COLUMNS = [
  {
    label: '批次号',
    prop: 'id',
    showOverflow: false,
    width: 170,
  },
  {
    label: '物业项目',
    prop: 'projectName',
    showOverflow: false,
  },
  {
    label: '支付单号',
    render: (h, { row }) => (
      <div class="compact-box">
        <div>渠道：{row.no1}</div>
        <div>业务：{row.serialNo}</div>
      </div>
    ),
    width: 230,
    showOverflow: false,
  },
  {
    label: '交易流水号',
    render: (h, { row }) => (
      <div class="compact-box">
        <div>渠道：{row.no2}</div>
        <div>业务：{row.externalTradeNo}</div>
      </div>
    ),
    width: 300,
    showOverflow: false,
  },
  {
    label: '计费对象',
    prop: 'chargeObjectName',
    showOverflow: false,
  },
  {
    label: '客户',
    prop: 'customerName',
    showOverflow: false,
  },
  {
    label: '收费项',
    prop: 'productNames',
    showOverflow: false,
  },
  {
    label: '付款方式',
    prop: 'payWayText',
  },
  {
    label: '交易时间',
    prop: 'tranTime',
    showOverflow: false,
    width: 100,
  },
  {
    label: '实收金额',
    prop: 'payAmount',
  },
  {
    label: '对账渠道',
    prop: 'reconChannelText',
  },
  {
    label: '渠道交易金额',
    prop: 'tranAmount',
  },
  {
    label: '渠道手续费',
    prop: 'fee',
  },
  {
    label: '商户名称',
    prop: 'merchantName',
    showOverflow: false,
  },
  {
    label: '商户号',
    prop: 'merchantNo',
    showOverflow: false,
    width: 140,
  },
  {
    label: '渠道备注',
    prop: 'remark',
    showOverflow: false,
  },
  {
    label: '对账时间',
    prop: 'reconTime',
    showOverflow: false,
    width: 100,
  },
  {
    label: '对账结果',
    prop: 'reconStateText',
    width: 120,
  },
  {
    label: '处理状态',
    prop: 'reconState',
    render: (h, { row }) => (
      <ElmBadge status={{ TODO: 'warning', SUCCESS: 'success' }[row.reconState]} text={row.reconStateText} />
    ),
    minWidth: 100,
  },
];

export const COLUMNS_DETAIL = [
  {
    label: '支付单号',
    render: (h, { row }) => (
      <div class="compact-box">
        <div>渠道：{row.no1}</div>
        <div>业务：{row.serialNo}</div>
      </div>
    ),
    width: 230,
    showOverflow: false,
  },
  {
    label: '交易流水号',
    render: (h, { row }) => (
      <div class="compact-box">
        <div>渠道：{row.no2}</div>
        <div>业务：{row.externalTradeNo}</div>
      </div>
    ),
    width: 300,
    showOverflow: false,
  },
  {
    label: '付款方式',
    prop: 'payWayText',
  },
  {
    label: '交易类型',
    prop: 'reconTranTypeText',
  },
  {
    label: '交易完成时间',
    prop: 'tranTime',
    width: 160,
  },
  {
    label: '对账金额',
    prop: 'reconAmount',
  },
  {
    label: '对账结果',
    prop: 'reconResultText',
    width: 120,
  },
  {
    label: '处理状态',
    prop: 'reconState',
    render: (h, { row }) => (
      <ElmBadge status={{ TODO: 'warning', SUCCESS: 'success' }[row.reconState]} text={row.reconStateText} />
    ),
    minWidth: 100,
  },
];

export const COLUMNS_SERIAL = [
  {
    type: 'radio',
    width: '50',
  },
  {
    label: '物业项目',
    prop: 'projectName',
    width: 120,
    showOverflow: false,
  },
  {
    label: '支付单号',
    render: (h, { row }) => (
      <div class="compact-box">
        <div>渠道：{row.no1}</div>
        <div>业务：{row.serialNo}</div>
      </div>
    ),
    width: 230,
    showOverflow: false,
  },
  {
    label: '交易流水号',
    render: (h, { row }) => (
      <div class="compact-box">
        <div>渠道：{row.no2}</div>
        <div>业务：{row.externalSerialNo}</div>
      </div>
    ),
    width: 300,
    showOverflow: false,
  },
  {
    label: '计费对象',
    prop: 'chargeObjectName',
    render: (h, { row }) => <span>{row.chargeObjectType !== 'PARK' ? row.chargeObjectName : ''}</span>,
    minWidth: 80,
  },
  {
    label: '车牌号',
    prop: 'chargeObjectName1',
    render: (h, { row }) => <span>{row.chargeObjectType === 'PARK' ? row.chargeObjectName : ''}</span>,
    minWidth: 80,
  },
  {
    label: '客户',
    prop: 'userName',
    minWidth: 80,
  },
  {
    label: '实收金额',
    prop: 'amount',
    minWidth: 80,
  },
  {
    label: '手续费',
    prop: 'fee',
    minWidth: 80,
  },
  {
    label: '付款方式',
    prop: 'payWayText',
    minWidth: 80,
  },
  {
    label: '缴费入口',
    prop: 'chargeChannelText',
    minWidth: 80,
  },
  {
    label: '收款时间',
    prop: 'payTime',
    width: 100,
    showOverflow: false,
  },
];

export const COLUMNS_DETAIL_LOG = [
  {
    label: '序号',
    prop: 'index',
    type: 'index',
    width: 60,
  },
  {
    label: '操作摘要',
    prop: 'digestCodeText',
    width: 150,
  },
  {
    label: '支付单号',
    render: (h, { row }) => {
      function text(label, value) {
        return value ? `${label}：${value}` : '';
      }
      return (
        <span>
          {row.digestCode === 'REVOCATION'
            ? `撤销原因：${row.chargeOffReason}`
            : [
                row.reconResult === 'BIZ' && text('手续费', row.fee),
                row.reconResult === 'CHA' && text('支付单号', row.serialNo),
                text('交易流水号', row.externalTradeNo),
                text('核销原因', row.chargeOffReason),
              ]
                .filter(Boolean)
                .join('，')}
          。
        </span>
      );
    },
    showOverflow: false,
    minWidth: 200,
  },
  {
    label: '操作人',
    prop: 'createBy',
    width: 120,
  },
  {
    label: '操作时间',
    prop: 'createTime',
    width: 150,
  },
];
