import jsonp from 'fetch-jsonp';

const SRList = [
  {
    label: '02 应收款',
    children: [
      {
        code: '/report/receivable1',
        label: '0201 应收款分户分项明细表',
        value: '/webroot/decision/v10/entry/access/645bc6bc-6027-4deb-a62b-03d993876b4e?width=1480&height=898',
      },
    ],
  },
  {
    label: '03 已收款',
    children: [
      {
        code: '/report/official2',
        label: '0303 已收款分户分项明细表(往月、本月）',
        value: '/webroot/decision/v10/entry/access/967d451c-8175-4124-b762-8e14d2d6c272?width=1480&height=898',
      },
      {
        code: '/report/official5',
        label: '0310 客户预收款明细表',
        value: '/webroot/decision/v10/entry/access/507e0546-901f-4b04-906f-afdf34fa4be7?width=1480&height=898',
      },
    ],
  },
  {
    label: '04 欠收款',
    children: [
      {
        code: '/report/debts3',
        label: '0403 客户应收已收欠收明细',
        value: '/webroot/decision/v10/entry/access/ff6217d8-e064-429d-a3a2-a854b37506f8?width=1480&height=898',
      },
    ],
  },
  {
    label: '09 综合类',
    children: [
      {
        code: '/report/synthesize6',
        label: '0917 收缴月报表(项目)	',
        value: '/webroot/decision/v10/entry/access/a11a71bd-83e6-498f-bba1-20b4a8d9ad90?width=1480&height=898',
      },
    ],
  },
];

export function findValueOfSR(code) {
  // 只有测试和生产环境可以用 SR 新链接
  if (!['localhost', 'test', 'production'].includes(import.meta.env.VITE_MODE_API_KEY)) return;
  let value;
  SRList.find((item) =>
    item.children?.find((cItem) => {
      if (cItem.code === code) {
        value = cItem.value;
        return true;
      }
      return false;
    })
  );
  return value;
}

export const getIsSRConnected = async () => {
  try {
    const getUrl = () => {
      switch (import.meta.env.VITE_MODE_API_KEY) {
        case 'localhost':
          return 'http://192.168.18.104:8091/api';
        default:
          return 'http://120.78.178.167:8090/api';
      }
    };
    const res = await jsonp(getUrl(), {
      timeout: 1000,
      jsonpCallbackFunction: 'jsonp_report_api',
    });
    return (await res.json()) === true;
  } catch (error) {
    console.log(error);
    return false;
  }
};
