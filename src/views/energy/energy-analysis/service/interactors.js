import Api from './api';

// 将后端返回的用量数据转换为图表可以直接用的格式
/* 
"data": {
    "meters": [ // 供电局用量
      {
        "month": "string", // 月份
        "usage": 0 // 用量
      }
    ],
    "sum": [ // 抄表汇总用量
      {
        "month": "string", // 月份
        "usage": 0 // 用量
      }
    ]
*/
const chartDataTranslator = (data, option = {}) => {
  const { nameMap, labelName, label, value } = {
    nameMap: {
      meters: '抄表汇总用量',
      sum: '供电局用量',
    },
    labelName: '月份',
    label: 'month',
    value: 'usage',
    ...option,
  };
  const columns = [labelName];
  const rows = [];
  Object.keys(data ?? {}).forEach((key) => {
    const columnName = nameMap[key];
    if (columnName) {
      columns.push(columnName);
      data[key].forEach((item) => {
        const existRow = rows.find((_) => _[labelName] === item[label]);
        if (existRow) {
          existRow[columnName] = item[value];
        } else {
          rows.push({
            [labelName]: item[label],
            [columnName]: item[value],
          });
        }
      });
    }
  });
  return {
    columns,
    rows,
  };
};

// 仪表用量分析左侧菜单
export async function getMeterNavi(params) {
  const { data } = await Api._baseApi(params, 'meterNavi');
  data.forEach((item) => {
    switch (item.meterType) {
      // 户表图标
      case '1':
        item.icon = 'analysis-hb';
        break;
      // 公区图标
      case '2':
        item.icon = 'analysis-gq';
        break;
      // 分摊图标
      case '3':
        item.icon = 'analysis-ft';
        break;
      // 总量图标
      case '4':
        item.icon = 'analysis-zl';
        break;
      default:
        break;
    }
  });
  return data;
}

// 仪表用量分析图表数据
export async function getMeterData(params) {
  const { data } = await Api._baseApi(params, 'meterData');
  if (params.meterType === 'FEE') return chartDataTranslator(data);
  return chartDataTranslator(data, {
    nameMap: {
      meters: '用量',
    },
  });
}

// 回路用量分析左侧菜单
export async function getCircuitNavi(params) {
  const { data } = await Api._baseApi({ ...params, meterType: 'PUBLIC' }, 'circuitNavi');
  return data;
}

// 回路用量分析图表数据
export async function getCircuitData(params) {
  const { data } = await Api._baseApi(params, 'circuitData');
  return chartDataTranslator(data, {
    nameMap: {
      meters: '用量',
    },
  });
}
