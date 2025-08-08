import request from 'configs/fetch';
import fcsRequest from 'configs/fcsRequest';
import { service } from 'configs/baseUrl';

const { finance } = service;

const urls = {
  getPaySerialList: `${finance}/claim/getPaySerialList`,
  getRefundSerialList: `${finance}/claim/getRefundSerialList`,
  bxfk: `/otherSystem/order/list`,
};

export default {
  baseApi(data, type) {
    // if (type === 'bxfk') {
    //   return {
    //     errorCode: 0,
    //     msg: '操作成功',
    //     data: [
    //       {
    //         id: 27410, // 付款单ID
    //         sn: 'FK172223217370841918', // 付款单号
    //         u_expense_sn: 'bx240725000016', // 报销单号
    //         payment_amount: '1.00', // 付款金额
    //         payment_dept_id: '15000144', // 付款部门ID
    //         payment_dept_name: '深圳市保臻社区服务科技有限公司', // 付款部门名称
    //         payment_account: '8110701014501267006', // 付款账号
    //         payee_name: '蔡建珊', // 收款方户名
    //         payee_account: '6217582000045688934', // 收款账号
    //         payment_type: '对私', // claim_flag
    //         payment_channel: '中信银行天元司库erp', // 支付渠道
    //         payment_status: '付款成功', // 付款状态
    //         third_transaction_no: '8522407293540706955', // 银行批次流水号
    //         third_transaction_receipt:
    //           'http://img.sf.test.zanjiahao.com/bx240725000016_FK172223217370841918_8110701014501267006_20240729SG0T0006457028000001.pdf', // 银行回单
    //         remarks: '登录后可开启运行记录等多项', // 备注
    //         create_time: '2024-07-29 13:49:33', //
    //         payment_time: '2024-07-29 14:43:27', // 发起支付时间
    //         payment_user_name: '王碧玉1号', // 付款人
    //         is_same_city: 1, // 付款账户和收款账户是否同城（1.是，0.否）
    //         is_payee_bank_refund: 0,
    //         payee_bank_refund_time: 0,
    //         payment_failed_reason: '', // 付款失败原因
    //         payment_failed_time: '', // 付款失败时间
    //         is_hang: 1, // 是否挂起：1-否, 2-是
    //         hang_time: '', // 挂起时间
    //         bank_image: '', // 银行截图
    //         pay_type: '', // 支付方式：1-跨行转账, 2-行内, 3-企业内部转账
    //         close_reason: '', // 关闭付款单的原因
    //         payment_account_id: 713, // 付款账户ID
    //         accounting_dept_id: '10000076', // 核算主体ID
    //         accounting_dept_name: '财务中心', // 核算主体名称
    //         business_flag: '是', // 企业往来标识：0-否，1-是
    //         batch_sn: 'PL240729024327624001', // 付款批次号（仅供系统，非银行批次号）
    //         account_money: '0.00', // 账户余额
    //         balance_money: '0.00', // 可用余额
    //         bank_transaction_no: '20240729SG0T0006457028', // 银行交易流水号
    //         u_expens_id: 53984, // 报销单ID
    //         claim_flag: 0, // 是否认领标识：0-否，1-是
    //         is_hang_name: '否', // 是否挂起
    //         payment_bank_org: '中信银行', // 银行机构
    //         expense_type: 1, // 单据类型
    //         expense_type_desc: '预付款报销', // 单据类型名称
    //         claim_flag_name: '未认领', // 是否认领
    //         claim_by: '张三', // 认领人
    //         claim_time: '2025-08-05 14:43:27', // 认领时间
    //         balance_account_flag: 0, // 平帐状态：0-否，1-是
    //         balance_account_by: '', // 平帐人
    //         balance_account_time: '', // 平帐时间
    //         balance_account_flag_name: '未平帐', // 平帐状态
    //         accounting_org_id: 10000001, // 核算主体（项目或公司）的组织ID
    //         accounting_org_name: '深圳市保垣智慧生活服务集团有限公司', // 核算主体（项目或公司）的组织名称
    //       },
    //     ],
    //   };
    // }
    return (type === 'bxfk' ? fcsRequest : request)({
      url: `${urls[type]}`,
      method: 'post',
      data,
    });
  },
};
