import request from 'configs/fetch';
import { service } from 'configs/baseUrl';

const { base } = service;

const urls = {
  meterNavi: 'engy/reading/analysis/meter/navi', // 仪表用量菜单
  meterData: 'engy/reading/analysis/meter/data', // 仪表用量数据
  circuitNavi: 'engy/reading/analysis/circuit/navi', // 回路用量菜单
  circuitData: 'engy/reading/analysis/circuit/data', // 回路用量数据
};

export default {
  _baseApi(data, type, configParams = {}) {
    return request({
      url: `${base}/${urls[type]}`,
      method: 'post',
      data,
      ...configParams,
    });
  },

  // 假数据
  baseApi(data, type) {
    switch (type) {
      case 'meterNavi':
        return {
          data: [
            {
              childMeters: [
                {
                  childMeters: [
                    {
                      childMeters: [],
                      firstLevelFlag: true,
                      index: 0,
                      lastLevelFlag: true,
                      level: 0,
                      meterId: 0,
                      meterName: '二级户表',
                      meterNo: 'string',
                      meterType: 'string',
                    },
                  ],
                  firstLevelFlag: true,
                  index: 0,
                  lastLevelFlag: true,
                  level: 0,
                  meterId: 0,
                  meterName: '一级户表',
                  meterNo: 'string',
                  meterType: 'string',
                },
              ],
              firstLevelFlag: true,
              index: 0,
              lastLevelFlag: true,
              level: 0,
              meterId: 0,
              meterName: '户表',
              meterNo: 'string',
              meterType: '1',
            },
            {
              childMeters: [],
              firstLevelFlag: true,
              index: 0,
              lastLevelFlag: true,
              level: 0,
              meterId: 0,
              meterName: '公区',
              meterNo: 'string',
              meterType: '2',
            },
            {
              childMeters: [],
              firstLevelFlag: true,
              index: 0,
              lastLevelFlag: true,
              level: 0,
              meterId: 0,
              meterName: '分摊',
              meterNo: 'string',
              meterType: '3',
            },
            {
              childMeters: [],
              firstLevelFlag: true,
              index: 0,
              lastLevelFlag: true,
              level: 0,
              meterId: 0,
              meterName: '总量',
              meterNo: 'string',
              meterType: '4',
            },
          ],
        };
      case 'meterData':
        return {
          data: {
            meters: [
              {
                month: '1月',
                usage: 4200,
              },
              {
                month: '2月',
                usage: 5800,
              },
              {
                month: '3月',
                usage: 3200,
              },
              {
                month: '4月',
                usage: 4200,
              },
              {
                month: '5月',
                usage: 4600,
              },
              {
                month: '6月',
                usage: 7200,
              },
              {
                month: '7月',
                usage: 5500,
              },
              {
                month: '8月',
                usage: 4900,
              },
              {
                month: '9月',
                usage: 6300,
              },
              {
                month: '10月',
                usage: 6500,
              },
              {
                month: '11月',
                usage: 7900,
              },
              {
                month: '12月',
                usage: 7500,
              },
            ],
            sum: [
              {
                month: '1月',
                usage: 5500,
              },
              {
                month: '2月',
                usage: 4700,
              },
              {
                month: '3月',
                usage: 4800,
              },
              {
                month: '4月',
                usage: 4100,
              },
              {
                month: '5月',
                usage: 4400,
              },
              {
                month: '6月',
                usage: 5100,
              },
              {
                month: '7月',
                usage: 4000,
              },
              {
                month: '8月',
                usage: 6800,
              },
              {
                month: '9月',
                usage: 5300,
              },
              {
                month: '10月',
                usage: 4900,
              },
              {
                month: '11月',
                usage: 3900,
              },
              {
                month: '12月',
                usage: 3100,
              },
            ],
          },
        };
      case 'circuitNavi':
        return {
          data: [
            {
              chargeObjectId: 0,
              chargeObjectType: 'string',
              circuitName: 'string',
              meterId: 0,
              meterName: 'xxx回路1',
              meterNo: 'string',
              meterType: 'string',
              projectId: 0,
            },
            {
              chargeObjectId: 0,
              chargeObjectType: 'string',
              circuitName: 'string',
              meterId: 0,
              meterName: 'xxx回路2',
              meterNo: 'string',
              meterType: 'string',
              projectId: 0,
            },
          ],
        };
      case 'circuitData':
        return {
          data: {
            meters: [
              {
                month: '1月',
                usage: 4200,
              },
              {
                month: '2月',
                usage: 5800,
              },
              {
                month: '3月',
                usage: 3200,
              },
              {
                month: '4月',
                usage: 4200,
              },
              {
                month: '5月',
                usage: 4600,
              },
              {
                month: '6月',
                usage: 7200,
              },
              {
                month: '7月',
                usage: 5500,
              },
              {
                month: '8月',
                usage: 4900,
              },
              {
                month: '9月',
                usage: 6300,
              },
              {
                month: '10月',
                usage: 6500,
              },
              {
                month: '11月',
                usage: 7900,
              },
              {
                month: '12月',
                usage: 7500,
              },
            ],
          },
        };

      default:
        return {
          data: {},
        };
    }
  },
};
