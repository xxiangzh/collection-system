export const DOMAIN_NAME = 'http://report.itianding.com'

export const REPORT_LIST = [
  {
    label: '应收款',
    children: [
      {
        label: '应收款分户分项明细表',
        value: '/webroot/decision/v10/entry/access/b5833c7f-d478-4fa1-a084-bfd7dddcb84b?width=629&height=866'
      },
      {
        label: '应收款分栋分项汇总表',
        value: '/webroot/decision/v10/entry/access/ab56cb6f-fdfa-4c19-a845-355f1c4863ed?width=629&height=866'
      },
    ]
  },
  {
    label: '已收款',
    children: [
      {
        label: '已收款分户分项明细表(往月、本月）',
        value: '/webroot/decision/v10/entry/access/3e739af0-264f-4ae7-a5e4-08a0ee73550d?width=629&height=866'
      },
      {
        label: '已收款分户分项明细表(合计)',
        value: '/webroot/decision/v10/entry/access/081cf07c-715a-42d8-ac10-872ca143cdd5?width=629&height=866'
      },
      {
        label: '已收款分栋分项汇总表',
        value: '/webroot/decision/v10/entry/access/0a1061e2-0bee-4e96-9cee-70c2ff475527?width=629&height=866'
      },
      {
        label: '客户预收款明细表',
        value: '/webroot/decision/v10/entry/access/580cbe5d-dff2-4a69-9a1d-9409a7625317?width=629&height=866'
      },
      {
        label: '预收款分户分项明细表',
        value: '/webroot/decision/v10/entry/access/cf9c258a-3875-4cd4-81b1-eb990428ea2f?width=629&height=866'
      },
      {
        label: '预收款分栋分项明细表',
        value: '/webroot/decision/v10/entry/access/5ade06e3-61d4-43d6-9faf-ea92049db605?width=629&height=866'
      },
    ]
  },
  {
    label: '欠收款',
    children: [
      {
        label: '客户欠款分户分项明细',
        value: '/webroot/decision/v10/entry/access/826e5a2c-ef71-45f3-a108-657643543f8f?width=52&height=865'
      },
      {
        label: '客户欠款分栋分项汇总',
        value: '/webroot/decision/v10/entry/access/a1af4308-c08d-470f-b09f-a0cbaa09e5c6?width=99&height=865'
      },
      {
        label: '应收已收欠收分栋分项汇总表',
        value: '/webroot/decision/v10/entry/access/447e030c-7e9a-4712-b86e-05aba1aee446?width=99&height=865'
      },
    ]
  },
  {
    label: '月明细',
    children: [
      {
        label: '客户分户分项月收款明细表',
        value: '/webroot/decision/v10/entry/access/0385c4fe-0ab8-4bf1-bb6f-5deed3bdc32a?width=143&height=865'
      },
    ]
  },
  {
    label: '综合类',
    children: [
      {
        label: '物业项目费用回收分年统计表',
        value: '/webroot/decision/v10/entry/access/cb5af696-37df-41d1-a5ee-52c419f877f0?width=143&height=865'
      },
      {
        label: '费用回收分栋分年统计表',
        value: '/webroot/decision/v10/entry/access/6c7a9d96-cb03-4a8b-8d3d-f2ec97181325?width=143&height=865'
      },
    ]
  },
  {
    label: '用量统计',
    children: [
      {
        label: '用量分户明细表',
        value: '/webroot/decision/v10/entry/access/c2a6f0e4-66c8-4d8e-a2f4-e95260083a2a?width=629&height=866'
      },
      {
        label: '分摊抄表月明细表',
        value: '/webroot/decision/v10/entry/access/b45b231e-ebbd-4eba-8279-f0364c2d58e4?width=629&height=866'
      },
    ]
  },
  {
    label: '房屋资源',
    children: [
      {
        label: '房屋基本情况',
        value: '/webroot/decision/v10/entry/access/e6723ef1-ec79-4e2d-8580-b81e52c6fb11?width=143&height=865'
      },
    ]
  },
  {
    label: '客户资源',
    children: [
      {
        label: '客户通讯录',
        value: '/webroot/decision/v10/entry/access/edfb1317-af86-4fbd-a4b5-01b3776d4bef?width=143&height=865'
      },
    ]
  },
].map((item, index) => {
  return {
    ...item,
    id: index,
    children: item.children.map((it, i) => {
      return {
        ...it,
        id: `${index}-${i}`
      }
    })
  }
})