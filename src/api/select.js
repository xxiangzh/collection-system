/*
 * @Author: liying
 * @Date: 2021-07-07 10:31:25
 * @Last Modified by: LenGxin
 * @Last Modified time: 2021-07-23 15:08:11
 * @Description: select接口
 */
import request from 'configs/fetch';
import { service } from 'configs/baseUrl';

const { base, config, core } = service;

export default {
  // 数据字典api
  dictList(data) {
    return request({
      url: `${config}/config/dict/item/listByDictionaryCode`,
      method: 'post',
      data,
    });
  },
  // 项目列表
  projectList(data) {
    return request({
      url: `${core}/open/option/projects/ccc`,
      method: 'post',
      data,
    });
  },
  // 省市区接口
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
      url: `${base}/open/option/category/type`,
      method: 'post',
      data,
    });
  },
  // 收费一级类别
  feeCategoriesList(data) {
    return request({
      url: `${base}/open/option/fee/categories`,
      method: 'post',
      data,
    });
  },
  // 收费子类别
  feeList(data) {
    return request({
      url: `${base}/open/option/fee/products`,
      method: 'post',
      data,
    });
  },
  // 收费计算方式
  feeRulesList(data) {
    return request({
      url: `${base}/open/option/fees-rules`,
      method: 'post',
      data,
    });
  },
  // 公司列表
  companyList(data) {
    return request({
      url: `${core}/open/option/companies`,
      method: 'post',
      data,
    });
  },
  // 城市
  cityList(data) {
    return request({
      url: `${core}/open/option/companies`,
      method: 'post',
      data,
    });
  },
  // 项管中心
  projectManageList(data) {
    return request({
      url: `${core}/open/option/pm-centers`,
      method: 'post',
      data,
    });
  },
  // 楼栋列表
  buildingsList(data) {
    return request({
      url: `${core}/open/option/buildings`,
      method: 'post',
      data,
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
};
