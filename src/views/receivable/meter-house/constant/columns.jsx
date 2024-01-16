let vm = null;
export const sendThis = (_this) => {
  vm = _this;
};

export const COLUMNS = [
  {
    type: 'selection',
    width: 50,
    reserveSelection: true,
  },
  {
    label: '物业项目',
    prop: 'projectName',
    width: 140,
    fixed: 'left',
    showOverflowTooltip: true,
  },
  {
    label: '公区',
    prop: 'publicArea',
    showOverflowTooltip: true,
    fixed: 'left',
    width: 140,
  },
  {
    label: '楼栋单元',
    prop: 'buildingName',
    showOverflowTooltip: true,
    fixed: 'left',
    width: 140,
  },
  {
    label: '房间号',
    prop: 'roomNo',
    fixed: 'left',
    width: 140,
  },
  {
    label: '客户名称',
    prop: 'customerName',
    fixed: 'left',
    width: 140,
  },
  {
    label: '收费项',
    prop: 'productName',
    showOverflowTooltip: true,
    width: 140,
  },
  {
    label: '上期读数',
    prop: 'priorPeriodReading',
    showOverflowTooltip: true,
    render: (h, { row }) =>
      `${row.priorPeriodReading}` ? (
        <el-popover placement="bottom" width="500" trigger="hover" open-delay={400} on-show={() => vm.getReadingDetail(row, 'PRIOR')}>
          {row.show ? (
            <el-table data={row.table} class="table" max-height="300">
              <el-table-column property="createBy" label="修改账号" />
              <el-table-column property="createTime" label="修改时间" width="180" />
              <el-table-column property="priorReadingBefore" label="修改前值" />
              <el-table-column property="priorReadingAfter" label="修改后值" />
            </el-table>
          ) : null}
          <el-button slot="reference" type="text" style={{ color: '#5D5F64' }}>
            {row.priorPeriodReading}
            <i name="text" class="el-icon-tickets el-icon--right"></i>
          </el-button>
        </el-popover>
      ) : (
        <span>-</span>
      ),
  },
  {
    label: '本期读数',
    prop: 'currentPeriodReading',
    showOverflowTooltip: true,
    render: (h, { row }) =>
      `${row.currentPeriodReading}` ? (
        <el-popover placement="bottom" width="500" trigger="hover" open-delay={400} on-show={() => vm.getReadingDetail(row, 'CURRENT')}>
          {row.show ? (
            <el-table data={row.table} class="table" max-height="300">
              <el-table-column property="createBy" label="修改账号" />
              <el-table-column property="createTime" label="修改时间" width="180" />
              <el-table-column property="currentReadingBefore" label="修改前值" />
              <el-table-column property="currentReadingAfter" label="修改后值" />
            </el-table>
          ) : null}
          <el-button slot="reference" type="text" style={{ color: '#5D5F64' }}>
            {row.currentPeriodReading}
            <i name="text" class="el-icon-tickets el-icon--right"></i>
          </el-button>
        </el-popover>
      ) : (
        <span>-</span>
      ),
  },
  {
    label: '本期用量',
    prop: 'currentPeriodUsage',
    showOverflowTooltip: true,
    render: (h, { row, column }) => (
      <span
        class={
          vm.status === '4' && row.costWarnThreshold > 0 && row.currentPeriodUsage > row.costWarnThreshold ? 'warning-color' : ''
        }
      >
        {row[column.property]}
      </span>
    ),
  },
  {
    label: '倍率',
    prop: 'magnification',
    showOverflowTooltip: true,
    render: (h, { row }) => <span>{!(row.meterCount > 1) ? row.magnification : '-'}</span>,
  },
  {
    label: '单价',
    prop: 'price',
    showOverflowTooltip: true,
    render: (h, { row }) =>
      row.price.includes('[') ? (
        <el-button type="text" size="medium" onClick={() => vm.handlePriceDetail(row)}>
          详情
        </el-button>
      ) : (
        <span>{row.price}</span>
      ),
  },
  {
    label: '金额',
    prop: 'amount',
    showOverflowTooltip: true,
  },
  {
    label: '应收金额',
    prop: 'receivableAmount',
    showOverflowTooltip: true,
  },
  {
    label: '应收月份',
    prop: 'receivableMonth',
    showOverflowTooltip: true,
  },
  {
    label: '抄表来源',
    prop: 'readingSourceText',
    showOverflowTooltip: true,
    minWidth: 140,
  },
  {
    label: '抄表时间',
    prop: 'readingTime',
    showOverflowTooltip: true,
    width: 180,
  },
  {
    label: '抄表人',
    prop: 'readingBy',
    showOverflowTooltip: true,
    width: 100,
  },
  {
    label: '操作',
    width: 180,
    prop: 'name',
    fixed: 'right',
    render: (h, { row }) => {
      const BTN_ARR = {
        detail: (
          <el-button
            type="text"
            size="medium"
            disabled={row.meterCount <= 1}
            on-click={() => vm.$emit('action', 'moreMeter', row)}
          >
            查看分表
          </el-button>
        ),
        update: (
          <el-button type="text" size="medium" on-click={() => vm.$emit('action', 'edit', row)}>
            修改
          </el-button>
        ),
        receivable: (
          <el-button
            type="text"
            size="medium"
            disabled={
              new Date(row.receivableMonth).getFullYear() > new Date().getFullYear() ||
              (new Date(row.receivableMonth).getFullYear() === new Date().getFullYear() &&
                new Date(row.receivableMonth).getMonth() > new Date().getMonth())
            }
            on-click={() => vm.$emit('action', 'getRec', row)}
          >
            生成应收
          </el-button>
        ),
        updatePriorPeriodReading: (
          <el-button type="text" size="medium" on-click={() => vm.$emit('action', 'editReading', row)}>
            修改上期读数
          </el-button>
        ),
        adjustPriorPeriodReading: (
          <el-button
            type="text"
            size="medium"
            disabled={
              !(
                new Date(row.receivableMonth).getFullYear() === new Date().getFullYear() &&
                new Date(row.receivableMonth).getMonth() === new Date().getMonth()
              )
            }
            on-click={() => vm.$emit('action', 'adjustMeterPeriod', row)}
          >
            上期读数调整
          </el-button>
        ),
        adjustCurrentPeriodReading: (
          <el-button
            type="text"
            size="medium"
            disabled={
              !(
                new Date(row.receivableMonth).getFullYear() === new Date().getFullYear() &&
                new Date(row.receivableMonth).getMonth() === new Date().getMonth()
              )
            }
            on-click={() => vm.$emit('action', 'adjustMeterCurrent', row)}
          >
            本期读数调整
          </el-button>
        ),
      };
      const SHOW_BTN_ARR = vm.getPermissionBtn(
        vm.status === '4'
          ? ['detail', 'update', 'receivable', 'updatePriorPeriodReading']
          : ['detail', 'adjustPriorPeriodReading', 'adjustCurrentPeriodReading']
      );
      const SHOW_NUM = 2;
      return vm.TableHandleMore(h, BTN_ARR, SHOW_BTN_ARR, SHOW_NUM);
    },
  },
];
