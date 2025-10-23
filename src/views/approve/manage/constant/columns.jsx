import Vue from 'vue';
import ElImageViewer from 'element-ui/packages/image/src/image-viewer.vue';
import ElmBadge from '@/components/Elm-badge/index.vue';

function isImage(filename) {
  const imageExtensions = ['jpg', 'jpeg', 'png', 'gif', 'webp', 'bmp'];
  const extension = filename?.split('.').pop().toLowerCase();
  return imageExtensions.includes(extension);
}

function preview(e, list) {
  if (isImage(list[0])) {
    e.preventDefault();
    const vm = new (Vue.extend(ElImageViewer))({
      propsData: { zIndex: 9999, urlList: list, onClose: () => vm.$destroy() },
    });
    vm.$mount();
  } else {
    const a = document.createElement('a');
    a.href = list[0];
    a.download = list[0].split('/').pop();
    a.target = '_blank';
    a.click();
  }
}

export const COLUMNS = [
  {
    type: 'selection',
    width: 60,
    reserveSelection: true,
    selectable: (row) => row.approvalResultStatus === 0 || row.approvalResultStatus === 3,
  },
  // {
  //   label: '序号',
  //   type: 'index',
  //   width: '60px',
  //   showOverflowTooltip: true,
  // },
  {
    label: '序号',
    prop: 'id',
    minWidth: '80px',
    showOverflowTooltip: true,
  },
  {
    label: '系统',
    prop: 'appName',
    minWidth: '100px',
    showOverflowTooltip: true,
  },
  {
    label: '业务模块',
    prop: 'businessModuleText',
    minWidth: '100px',
    showOverflowTooltip: true,
  },
  {
    label: '物业项目',
    prop: 'projectName',
    minWidth: '100px',
    showOverflowTooltip: true,
  },
  {
    label: '操作类型',
    prop: 'operatorTypeText',
    minWidth: '100px',
    showOverflowTooltip: true,
  },
  {
    label: '对象',
    prop: 'operatorObjText',
    minWidth: '100px',
    showOverflowTooltip: true,
  },
  {
    label: '审批详细内容',
    prop: 'approvalDetailContext',
    minWidth: '160px',
    showOverflowTooltip: true,
  },
  {
    label: '审核状态',
    prop: 'approvalResultStatusText',
    minWidth: '120px',
    showOverflowTooltip: true,
    render: (h, { row }) => {
      return (
        <ElmBadge
          status={['warning', 'success', 'error', 'warning'][row.approvalResultStatus]}
          text={row.approvalResultStatusText}
        />
      );
    },
  },
  {
    label: '审核状态说明',
    prop: 'approvalResultMessage',
    minWidth: '110px',
    showOverflowTooltip: true,
  },
  {
    label: '发起人',
    prop: 'initiateBy',
    minWidth: '100px',
    showOverflowTooltip: true,
  },
  {
    label: '发起时间',
    minWidth: '160px',
    prop: 'initiateTime',
    showOverflowTooltip: true,
  },
  {
    label: '申请理由',
    minWidth: '160px',
    prop: 'initiateApplyReasons',
    showOverflowTooltip: true,
  },
  {
    label: '申请附件',
    minWidth: '100px',
    prop: 'initiateApplyFilePath',
    showOverflowTooltip: true,
    render: (h, { row }) => {
      const files = row.initiateApplyFilePath?.split(',').filter(Boolean) ?? [];
      return (
        files.length > 0 && (
          <div style="color: #2D73DA">
            {files.map((item) => (
              <a href={item} target="_blank" style={{ display: 'block' }} onClick={(e) => preview(e, [item])}>
                查看附件
              </a>
            ))}
          </div>
        )
      );
    },
  },
  {
    label: '审批人',
    minWidth: '100px',
    prop: 'approvalBy',
    showOverflowTooltip: true,
  },
  {
    label: '审批时间',
    minWidth: '160px',
    prop: 'approvalTime',
    showOverflowTooltip: true,
  },
];
