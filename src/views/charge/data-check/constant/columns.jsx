import ElmBadge from '@/components/Elm-badge/index.vue';

export const COLUMNS = [
  {
    type: 'selection',
    width: 60,
  },
  {
    type: 'index',
    width: 60,
    label: '序号',
  },
  {
    label: '状态',
    prop: 'status',
    width: 100,
    render: (h, { row }) => {
      switch (row.state) {
        case '1':
          row.collectionStatus = 'success';
          row.collectionStatusText = '通过';
          break;
        case '2':
          row.collectionStatus = 'error';
          row.collectionStatusText = '不通过';
          break;
        case '3':
          row.collectionStatus = '';
          row.collectionStatusText = '待校验';
          break;
        case '4':
          row.collectionStatus = '';
          row.collectionStatusText = '校验中';
          break;
        // return '-';
        default:
          break;
      }
      return <ElmBadge status={row.collectionStatus} text={row.collectionStatusText} />;
    },
  },
  {
    label: '校验内容',
    align: 'center',
    prop: 'content',
    showOverflowTooltip: true,
  },
  {
    label: '错误详情',
    width: 300,
    prop: 'errorDetails',
    showOverflowTooltip: true,
  },
];
