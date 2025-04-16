import Vue from 'vue';
import ElImageViewer from 'element-ui/packages/image/src/image-viewer.vue';
import ElmBadge from '@/components/Elm-badge/index.vue';

function preview(e, list) {
  e.preventDefault();
  const vm = new (Vue.extend(ElImageViewer))({
    propsData: { zIndex: 9999, urlList: list, onClose: () => vm.$destroy() },
  });
  vm.$mount();
}

export const COLUMNS = [
  {
    type: 'selection',
    width: '48px',
    fixed: 'left',
  },
  {
    label: '物业项目',
    prop: 'projectName',
    width: 140,
    showOverflowTooltip: true,
    fixed: 'left',
  },
  {
    label: '计费对象',
    prop: 'chargeObjectName',
    minWidth: 120,
    showOverflowTooltip: true,
    fixed: 'left',
  },
  {
    label: '客户名称',
    prop: 'customerName',
    minWidth: 120,
    showOverflowTooltip: true,
    fixed: 'left',
  },
  {
    label: '客户手机号',
    prop: 'customerMobile',
    minWidth: 120,
    showOverflowTooltip: true,
  },
  {
    label: '催收策略',
    prop: 'collectionRuleName',
    minWidth: 120,
    showOverflowTooltip: true,
  },
  {
    label: '催收策略编码',
    prop: 'collectionRuleCode',
    minWidth: 120,
    showOverflowTooltip: true,
  },
  {
    label: '催收行为',
    prop: 'collectionActionName',
    minWidth: 120,
    showOverflowTooltip: true,
  },
  {
    label: '基本费欠费金额',
    prop: 'receivableTotalAmount',
    minWidth: 120,
    showOverflowTooltip: true,
  },
  {
    label: '违约金金额',
    prop: 'penalTotalAmount',
    minWidth: 100,
    showOverflowTooltip: true,
  },
  {
    label: '总欠费金额',
    prop: 'totalAmount',
    minWidth: 100,
    showOverflowTooltip: true,
  },
  {
    label: '基本费欠费月数',
    prop: 'debtMonthTotal',
    showOverflowTooltip: true,
    minWidth: 120,
  },
  {
    label: '基本费最早欠费月份',
    prop: 'debtEarliestMonth',
    minWidth: 150,
    showOverflowTooltip: true,
  },
  {
    label: '打印状态',
    render: (h, { row }) => {
      return <ElmBadge status={row.isPrint === true ? 'success' : ''} text={row.isPrint ? '已打印' : '未打印'} />;
    },
  },
  {
    label: '下单状态',
    render: (h, { row }) => {
      return <ElmBadge status={row.isSendEms === true ? 'success' : ''} text={row.isSendEms ? '已下单' : '未下单'} />;
    },
  },
  {
    label: '邮寄状态',
    render: (h, { row }) => {
      return <ElmBadge status={row.sendStatus === 'DOWN' ? 'success' : ''} text={row.sendStatusText} />;
    },
  },
  {
    label: '运单号',
    prop: 'waybillNo',
    minWidth: 140,
    showOverflowTooltip: true,
    render: (h, { row }) => {
      return <span style={{ color: row.waybillNo && row.waybillNo.length !== 13 ? 'red' : '' }}>{row.waybillNo}</span>;
    },
  },
  {
    label: '运单状态',
    prop: 'waybillStatus',
  },
  {
    label: '完成时间',
    prop: 'deliveryCompleteTime',
    minWidth: 180,
  },
  {
    label: '收件地址',
    prop: 'receiverAddress',
    minWidth: 160,
    showOverflowTooltip: true,
  },
  // {
  //   label: '缴费状态',
  //   prop: '',
  // },
  // {
  //   label: '收件人',
  //   prop: 'receiver',
  //   minWidth: 100,
  //   showOverflowTooltip: true,
  // },
  // {
  //   label: '收件人电话',
  //   prop: 'receiverMobile',
  //   minWidth: 120,
  //   showOverflowTooltip: true,
  // },
  {
    label: '函件单号',
    prop: 'letterNo',
    minWidth: 140,
    showOverflowTooltip: true,
  },
  {
    label: '生成时间',
    prop: 'createTime',
    minWidth: 180,
  },
  {
    label: '函件类型',
    prop: 'letterTypeName',
    minWidth: 100,
    showOverflowTooltip: true,
  },
  {
    label: '函件照片',
    minWidth: 90,
    showOverflowTooltip: true,
    render: (h, { row }) => {
      const files = row.commentFileS?.filter((item) => item.attachType === 'LETTER_EVIDENCE');
      return (
        files.length > 0 && (
          <div style="color: #2D73DA">
            {files.map((item) => (
              <a
                href={item.attachFileUrl}
                target="_blank"
                style={{ display: 'block' }}
                onClick={(e) => preview(e, [item.attachFileUrl])}
              >
                查看附件
              </a>
            ))}
          </div>
        )
      );
    },
  },
  {
    label: '面单照片',
    minWidth: 90,
    showOverflowTooltip: true,
    render: (h, { row }) => {
      const files = row.commentFileS?.filter((item) => item.attachType === 'WAYBILL_EVIDENCE');
      return (
        files.length > 0 && (
          <div style="color: #2D73DA">
            {files.map((item) => (
              <a
                href={item.attachFileUrl}
                target="_blank"
                style={{ display: 'block' }}
                onClick={(e) => preview(e, [item.attachFileUrl])}
              >
                查看附件
              </a>
            ))}
          </div>
        )
      );
    },
  },
  {
    label: '运单截图',
    minWidth: 90,
    showOverflowTooltip: true,
    render: (h, { row }) => {
      const files = row.commentFileS?.filter((item) => item.attachType === 'TRACE_EVIDENCE');
      return (
        files.length > 0 && (
          <div style="color: #2D73DA">
            {files.map((item) => (
              <a
                href={item.attachFileUrl}
                target="_blank"
                style={{ display: 'block' }}
                onClick={(e) => preview(e, [item.attachFileUrl])}
              >
                查看附件
              </a>
            ))}
          </div>
        )
      );
    },
  },
  // {
  //   label: '附件',
  //   minWidth: 100,
  //   showOverflowTooltip: true,
  //   render: (h, { row }) => {
  //     return row.commentFileS && row.commentFileS.length > 0 && <el-dropdown trigger="click">
  //       <span class="el-dropdown-link">
  //         <el-button type="text">更多附件</el-button>
  //         <i class="el-icon-arrow-down el-icon--right" />
  //       </span>
  //       <el-dropdown-menu slot="dropdown">
  //         {row.commentFileS.map(item =>
  //           <el-dropdown-item style="color: #2D73DA">
  //             <a href={item.attachFileUrl} target="_blank" style={{display: 'block'}}>{item.attachFileName}</a>
  //           </el-dropdown-item>
  //         )}
  //       </el-dropdown-menu>
  //     </el-dropdown>;
  //   },
  // },
  {
    label: '确认结果',
    minWidth: 120,
    showOverflowTooltip: true,
    render: (h, { row }) => {
      return <span>{row.iocConfirmErrorText}</span>;
    },
  },
  {
    label: '备注',
    prop: 'iocConfirmRemark',
    minWidth: 120,
    showOverflowTooltip: true,
  },
];

export const COLUMNS_WAYBILL_STATUS = [
  {
    label: '运单号',
    prop: 'waybillNo',
    minWidth: 150,
    showOverflowTooltip: true,
  },
  {
    label: '时间',
    prop: 'opTime',
    minWidth: 150,
    showOverflowTooltip: true,
  },
  {
    label: '状态',
    prop: 'wayBillStatusText',
    minWidth: 150,
    showOverflowTooltip: true,
  },
];
