/*
 * @Author: liying
 * @Date: 2021-07-07 10:31:25
 * @Last Modified by: LenGxin
 * @Last Modified time: 2021-07-23 15:08:11
 * @Description: select接口
 */
import request from 'configs/fetch';
import { service } from 'configs/baseUrl';
import memoize from 'memoize';

const { base, config, core, idc, finance, tag } = service;

const sApi = {
  // 数据字典api
  dictList(data) {
    return request({
      url: `${config}/config/dict/item/listByDictionaryCode`,
      method: 'post',
      data,
    });
  },
  // 所有项目列表
  projectAllList(data) {
    return request({
      url: `${core}/org/project/list`,
      method: 'post',
      data: {
        cityCodes: data.cityList?.join(',') ?? data.cityCode,
        ...data,
      },
    });
  },
  // 当前租户下-项目列表
  projectList(data) {
    return request({
      // url: `${core}/org/project/list`,
      url: `${core}/org/project/listByCurrentEmployee`,
      method: 'post',
      data: {
        cityCodes: data.cityList?.join(',') ?? data.cityCode,
        ...data,
      },
    });
  },
  // 当前租户下-城市列表
  listCitiesByCurrentEmployee(data) {
    return request({
      url: `${core}/org/project/listCitiesByCurrentEmployee`,
      method: 'post',
      data,
    });
  },
  // 银行-城市列表
  listCitiesByBank(data) {
    return request({
      url: `${base}/config/charge/bank/listCities`,
      method: 'post',
      data,
    });
  },
  // 全部省市区接口
  regionList(data) {
    return request({
      url: `${config}/config/adminArea/listByParentCode`,
      method: 'post',
      data,
    });
  },
  // 收费一级类别类型下拉框
  feeCategoriesTypeList(data) {
    return request({
      url: `${base}/fee/category/option/category/type`,
      method: 'post',
      data: {
        ...data,
        orderBuzCode: '01',
      },
    });
  },
  // 收费一级类别
  feeCategoriesList(data) {
    return request({
      url: `${base}/fee/category/list`,
      method: 'post',
      data: {
        ...data,
      },
    });
  },
  // 收费子类别
  feeList(data) {
    return request({
      url: `${base}/fee/product/list`,
      method: 'post',
      data: {
        orderBuzCode: '01',
        ...data,
      },
    });
  },
  // 收费子类别2(所有列表)
  productList(data) {
    return request({
      url: `${base}/fee/product/list`,
      method: 'post',
      data: {
        ...data,
      },
    });
  },
  productListSimple(data) {
    return request({
      url: `${base}/fee/product/listSimple`,
      method: 'post',
      data: {
        ...data,
      },
    });
  },

  // 合同收费项子类
  contractFeeList(data) {
    return request({
      url: `${base}/contract/common/product/listByChargeObject`,
      method: 'post',
      data,
    });
  },
  // 户表子类别
  meterfeeList(data) {
    return request({
      url: `${base}/meter/house/reading/getProductList`,
      method: 'post',
      data,
    });
  },
  // 未关联的子类别
  relationfeeList(data) {
    return request({
      url: `${base}/fee/product/relation/product/list`,
      method: 'post',
      data,
    });
  },

  // 已关联的子类别
  relationRoomFeeList(data) {
    return request({
      url: `${base}/fee/product/relation/product/listForMeterReading`,
      method: 'post',
      data,
    });
  },
  // 已关联的子类别
  relationCancelfeeList(data) {
    return request({
      url: `${base}/fee/product/relation/product/cancel/list`,
      method: 'post',
      data,
    });
  },
  // 收费一级类别子类别tree
  feeCategoriesProducts(data) {
    return request({
      url: `${base}/fee/category/listAll`,
      method: 'post',
      data: {
        orderBuzCode: '01',
        ...data,
      },
    });
  },
  // 项目类别列表
  productDetailList(data) {
    return request({
      url: `${base}/fee/product/details/list`,
      method: 'post',
      data,
    });
  },
  // 收费计算方式
  feeRulesList(data) {
    return request({
      url: `${base}/fee/rule/option/fees-rules`,
      method: 'post',
      data,
    });
  },
  // 公司列表
  companyList(data) {
    return request({
      url: `${core}/org/company/list`,
      method: 'post',
      data: data || null,
    });
  },
  // 项管中心
  projectManageList(data) {
    return request({
      url: `${core}/org/department/list`,
      method: 'post',
      data: {
        isPmCenter: true,
        ...data,
      },
    });
  },
  // 楼栋列表
  buildingsList(data) {
    return request({
      url: `${core}/spc/building/list`,
      method: 'post',
      data: data || null,
    });
  },
  // 车场列表
  parksList(data) {
    return request({
      url: `${core}/spc/park/list`,
      method: 'post',
      data: data || null,
    });
  },
  // 车位列表
  parklotList(data) {
    return request({
      url: `${core}/spc/parklot/list`,
      method: 'post',
      data: data || null,
    });
  },
  // 分摊值计入
  getProductList(data) {
    return request({
      url: `${base}/shareRule/getProductList`,
      method: 'post',
      data,
    });
  },
  // 指定项目的收费项下拉列表
  getProductChargeList(data) {
    return request({
      url: `${base}/shareRule/getProductChargeItem`,
      method: 'post',
      data,
    });
  },
  // 全额仪表list
  getFullMeterList(data) {
    return request({
      url: `${base}/shareRule/getMeterList`,
      method: 'post',
      data,
    });
  },
  // 分摊对象房间号(空间)
  getSpaceData(data) {
    return request({
      url: `${base}/shareRule/getSpaceData`,
      method: 'post',
      data,
    });
  },
  // 分摊对象房间号（仪表）
  getMeterByParam(data) {
    return request({
      url: `${base}/shareRule/getMeterByParam`,
      method: 'post',
      data,
    });
  },
  // 分摊方案
  getShareRuleList(data) {
    return request({
      url: `${base}/shareRule/getShareRuleItem`,
      method: 'post',
      data,
    });
  },
  // 托收银行列表
  bankList(data) {
    return request({
      url: `${base}/config/charge/bank/list`,
      method: 'post',
      data: data || null,
    });
  },
  // 收款账户
  chargeAccountList(data) {
    return request({
      url: `${base}/config/charge/account/list`,
      method: 'post',
      data: data || null,
    });
  },
  // 租户列表
  getTenantList(data) {
    return request({
      url: `${core}/psn/renter/list`,
      method: 'post',
      data,
    });
  },
  // 楼栋列表
  planhouseList(data) {
    return request({
      url: `${core}/spc/planhouse/list`,
      method: 'post',
      data: data || null,
    });
  },

  // 零星收费列表
  getSporadicCategoryList(data) {
    return request({
      url: `${base}/fee/category/odd/list`,
      method: 'post',
      data,
    });
  },

  // 常规收费项列表
  normalProductList(data) {
    return request({
      url: `${base}/fee/product/normal/list`,
      method: 'post',
      data,
    });
  },

  // 合同收费项列表
  multiProductList(data) {
    return request({
      url: `${base}/fee/product/contract/list`,
      method: 'post',
      data,
    });
  },

  // 获取楼层列表
  floorList(data) {
    return request({
      url: `${core}/spc/building/listfloor`,
      method: 'post',
      data: data || null,
    });
  },

  // 计费对象列表
  spaceList(data, conf) {
    return request({
      url: `${core}/spc/space/list`,
      method: 'post',
      data: data || null,
      ...conf,
    });
  },

  // 获取客户列表
  customerList(data) {
    return request({
      url: `${core}/psn/customer/list`,
      method: 'post',
      data: data || null,
    });
  },

  // 获取客户信息详情
  customerDetail(data) {
    return request({
      url: `${core}/psn/customer/details`,
      method: 'post',
      data: data || null,
    });
  },

  // 空间客户查询
  getCustomerDetails(data) {
    return request({
      url: `${core}/psn/customer/details`,
      method: 'post',
      data: data || null,
    });
  },
  parkProduct(data) {
    return request({
      url: `${base}/fee/product/park/list`,
      method: 'post',
      data: data || null,
    });
  },

  // 收费项
  isRelationProductList(data) {
    return request({
      url: `${base}/fee/product/relation/details/list`,
      method: 'post',
      data: data || null,
    });
  },
  // 应收多经中，收费弹窗的收费项列表
  contractProductList(data) {
    return request({
      url: `${base}/contract/common/overView2/prductList`,
      method: 'post',
      data: data || null,
    });
  },
  // 应收日期配置中的月份下拉列表
  getGenerateMonth() {
    return request({
      url: `${base}/receivable/config/getGenerateMonth`,
      method: 'post',
      data: null,
    });
  },
  // 根据违约金起计周期的起计月度
  penalGenerateMonth() {
    return request({
      url: `${base}/penalConfig/getGenerateMonth`,
      method: 'post',
      data: null,
    });
  },
  // 查询收单机构列表
  paymentOrgList(data) {
    return request({
      url: `${base}/config/charge/org/list`,
      method: 'post',
      data,
    });
  },
  // 支付机构列表
  orgList(data) {
    return request({
      url: `${base}/config/charge/org/list/online`,
      method: 'post',
      data: data || null,
    });
  },
  // 支付方式list
  paywayList(data) {
    return request({
      url: `${base}/config/charge/payway/allList`,
      method: 'post',
      data: data || null,
    });
  },
  // 城市列表
  cityList(data) {
    return request({
      url: `${core}/org/project/listCitiesByCurrentEmployee`,
      method: 'post',
      data,
    });
  },
  // 收费类别
  categoryList(data) {
    return request({
      url: `${base}/fee/category/list`,
      method: 'post',
      data,
    });
  },
  // 收费类别
  categoryListSimple(data) {
    return request({
      url: `${base}/fee/category/listSimple`,
      method: 'post',
      data,
    });
  },
  // 催收行为
  collectionActionList(data) {
    return request({
      url: `${idc}/urge/collectionAction/list`,
      method: 'post',
      data,
    });
  },
  // 查询催收行为列表（函件类型）
  collectionActionLetterTypeList(data) {
    return request({
      url: `${idc}/urge/collectionAction/letterTypeList`,
      method: 'post',
      data,
    });
  },
  // 短信模板管理
  templateList(data) {
    return request({
      url: `${idc}/urge/smsCombine/getCombineCode`,
      method: 'post',
      data,
    });
  },
  // 减免策略集合
  reduceRule(data) {
    return request({
      url: `${idc}/urge/reducerule/list`,
      method: 'post',
      data,
    });
  },
  // 消息模板
  messageList(data) {
    return request({
      url: `${idc}/urge/smsCombine/gettemplatelist`,
      method: 'post',
      data,
    });
  },
  // 催收策略集合
  collectionRuleList(data) {
    return request({
      url: `${idc}/urge/collectionRule/list`,
      method: 'get',
      data,
    });
  },
  // 公司法人
  companyTreeList(data) {
    return request({
      url: `${core}/org/company/tree`,
      method: 'post',
      data,
    });
  },
  // 资金对账接口厂商
  manufacturerList(data) {
    return request({
      url: `${finance}/fund-verify-config/manufacturer/list`,
      method: 'get',
      data,
    });
  },
  // 交易对账渠道
  reconChannelsList(data) {
    return request({
      url: `${finance}/trade-recon-config/channels`,
      method: 'get',
      data,
    });
  },
  // 标签人群
  crowdList(data) {
    return request({
      url: `${tag}/crowd/listForCharge`,
      method: 'post',
      data,
    });
  },
  // 费用类别列表（科目列表）
  async subjectList(data) {
    const res = await request({
      url: `${base}/api/open/subjectList`,
      method: 'post',
      data,
    });
    res?.data?.forEach((item) => {
      item.label = `${item.subjname}(${item.subjcode})`;
    });
    return res;
  },
};

// 不管请求参数强制缓存
// const forcedCacheKey = () => '_';

[
  {
    apiName: 'projectList',
    options: {
      cacheKey: JSON.stringify,
    },
  },
  { apiName: 'listCitiesByCurrentEmployee' },
].forEach(({ apiName, options = {} }) => {
  sApi[apiName] = memoize(sApi[apiName], options);
});

export default sApi;
