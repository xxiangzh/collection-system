import { formatTime } from '@/utils/util.js';
import { reconChannelList } from './enums';

function getReconNum(row, type) {
  return row.batchDetailCollectVO?.reconNums?.[0]?.[type];
}

function getReconAmount(row, type) {
  return row.batchDetailCollectVO?.reconAmounts?.[0]?.[type];
}

export function isBalance(row) {
  return getReconAmount(row, 'CHA') === getReconAmount(row, 'BIZ') && getReconNum(row, 'CHA') === getReconNum(row, 'BIZ');
}

export const COLUMNS = [
  {
    label: '批次号',
    prop: 'id',
    showOverflow: false,
    width: 170,
  },
  {
    label: '交易日期',
    render: (h, { row }) => (
      <span>
        {row.tranDateStart && row.tranDateEnd
          ? `${formatTime(row.tranDateStart, '{y}-{m}-{d}')} ~ ${formatTime(row.tranDateEnd, '{y}-{m}-{d}')}`
          : ''}
      </span>
    ),
    width: 190,
    showOverflow: false,
  },
  {
    label: '对账名称',
    prop: 'reconName',
    minWidth: 120,
    showOverflow: false,
  },
  {
    label: '对账渠道',
    prop: 'reconChannel',
    render: (h, { row }) => <span>{reconChannelList.find((item) => item.value === row.reconChannel)?.label}</span>,
    showOverflow: false,
  },
  {
    label: '对账笔数(笔)',
    render: (h, { row }) => (
      <div class="loose-box">
        <div>渠道：{getReconNum(row, 'CHA') || 0}</div>
        <div>业务：{getReconNum(row, 'BIZ') || 0}</div>
      </div>
    ),
    minWidth: 150,
    showOverflow: false,
  },
  {
    label: '对账金额(元)',
    render: (h, { row }) => (
      <div class="loose-box">
        <div>渠道：{getReconAmount(row, 'CHA') || 0}</div>
        <div>业务：{getReconAmount(row, 'BIZ') || 0}</div>
      </div>
    ),
    minWidth: 150,
    showOverflow: false,
  },
  {
    label: '渠道总手续费(元)',
    render: (h, { row }) => <span>{row.batchDetailCollectVO?.totalAmount || 0}</span>,
    minWidth: 150,
    showOverflow: false,
  },
  {
    label: '对账差错结果',
    render: (h, { row }) => {
      const [result] = row.batchDetailCollectVO?.reconResults ?? [{}];
      const sorts = ['BIZ', 'CHA', 'AMOUNT'];
      const keys = Object.keys(result).sort((a, b) => sorts[a] - sorts[b]);
      return isBalance(row) ? (
        <span>已平账</span>
      ) : (
        <div class="loose-box">
          {keys.map((key) => {
            const arr = result[key].split('|');
            return (
              <div>
                {arr[0]}：<span>{arr[1]}</span>笔，
                <span>{arr[2]}</span>元
              </div>
            );
          })}
        </div>
      );
    },
    minWidth: 250,
    showOverflow: false,
  },
];
