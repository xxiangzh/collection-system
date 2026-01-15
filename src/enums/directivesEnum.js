/**
 *  authsetting	权限设置
 *  offline 下线
 *  subscribe 订阅
 *  unsubscribe 取消订阅
 *  renewal 续期
 *  cancel 注销
 */
export default {
  // 常用按钮
  download: {
    directives: [{ name: 'permission', value: 'DOWNLOAD' }],
  },
  create: {
    directives: [{ name: 'permission', value: 'CREATE' }],
  },
  save: {
    directives: [{ name: 'permission', value: 'SAVE' }],
  },
  update: {
    directives: [{ name: 'permission', value: 'UPDATE' }],
  },
  delete: {
    directives: [{ name: 'permission', value: 'DELETE' }],
  },
  detail: {
    directives: [{ name: 'permission', value: 'DETAIL' }],
  },
  export: {
    // 导出
    directives: [{ name: 'permission', value: 'EXPORT' }],
  },
  import: {
    // 导入
    directives: [{ name: 'permission', value: 'IMPORT' }],
  },
  log: {
    // 日志
    directives: [{ name: 'permission', value: 'LOG' }],
  },
  preview: {
    // 预览
    directives: [{ name: 'permission', value: 'PREVIEW' }],
  },
  print: {
    // 打印
    directives: [{ name: 'permission', value: 'PRINT' }],
  },
  receivable: {
    // 生成应收
    directives: [{ name: 'permission', value: 'RECEIVABLE' }],
  },

  allot: {
    // 分配
    directives: [{ name: 'permission', value: 'ALLOT' }],
  },
  notice: {
    // 通知单
    directives: [{ name: 'permission', value: 'NOTICE' }],
  },
  audit: {
    // 审核
    directives: [{ name: 'permission', value: 'AUDIT' }],
  },
  pushNotice: {
    // 审核
    directives: [{ name: 'permission', value: 'PUSHNOTICE' }],
  },
  invoicing: {
    // 开票
    directives: [{ name: 'permission', value: 'INVOICING' }],
  },

  eaudit: {
    // 反审
    directives: [{ name: 'permission', value: 'EAUDIT' }],
  },
  falsifyReduce: {
    // 违约金调整
    directives: [{ name: 'permission', value: 'FALSIFY_REDUCE' }],
  },
  batchReduce: {
    // 违约金批量调整
    directives: [{ name: 'permission', value: 'BATCH_REDUCE' }],
  },
  handleUnusual: {
    // 处理异常
    directives: [{ name: 'permission', value: 'HANDLE_UNUSUAL' }],
  },
  change: {
    // 变更
    directives: [{ name: 'permission', value: 'CHANGE' }],
  },
  collection: {
    // 收费
    directives: [{ name: 'permission', value: 'COLLECTION' }],
  },
  withdraw: {
    // 撤回
    directives: [{ name: 'permission', value: 'WITHDRAW' }],
  },
  confirm: {
    // 确认
    directives: [{ name: 'permission', value: 'CONFIRM' }],
  },
  enable: {
    // 禁用/启用
    directives: [{ name: 'permission', value: 'ENABLE' }],
  },
  link: {
    // 关联
    directives: [{ name: 'permission', value: 'LINK' }],
  },
  linkMeter: {
    // 关联仪表
    directives: [{ name: 'permission', value: 'LINK_METER' }],
  },
  end: {
    // 终止
    directives: [{ name: 'permission', value: 'END' }],
  },
  history: {
    // 历史版本
    directives: [{ name: 'permission', value: 'HISTORY' }],
  },
  manualCheck: {
    // 手动校验
    directives: [{ name: 'permission', value: 'MANUAL_CHECK' }],
  },
  meterDetail: {
    // 仪表详情
    directives: [{ name: 'permission', value: 'METER_DETAIL' }],
  },
  objectDetail: {
    // 分摊对象详情
    directives: [{ name: 'permission', value: 'OBJECT_DETAIL' }],
  },

  createProduct: {
    // 新建收费项
    directives: [{ name: 'permission', value: 'CREATE_PRODUCT' }],
  },
  create_gzyl: {
    // 编辑/新建（广州银联）
    directives: [{ name: 'permission', value: 'CREATE_GZYL' }],
  },
  create_jrl: {
    // 编辑/新建（金融联）
    directives: [{ name: 'permission', value: 'CREATE_JRL' }],
  },
  create_tl: {
    // 编辑/新建（通联）
    directives: [{ name: 'permission', value: 'CREATE_TL' }],
  },

  recoil: {
    // 批量反冲
    directives: [{ name: 'permission', value: 'RECOIL' }],
  },
  red: {
    // 红冲
    directives: [{ name: 'permission', value: 'RED' }],
  },
  cancelRed: {
    // 取消红冲
    directives: [{ name: 'permission', value: 'CANCEL_RED' }],
  },
  refund: {
    // 退款
    directives: [{ name: 'permission', value: 'REFUND' }],
  },
  refundDeposit: {
    // 拥有非押金权限的退款
    directives: [{ name: 'permission', value: 'REFUND_DEPOSIT' }],
  },
  renewal: {
    // 续签
    directives: [{ name: 'permission', value: 'RENEWAL' }],
  },
  rescind: {
    // 解约
    directives: [{ name: 'permission', value: 'RESCIND' }],
  },
  restore: {
    // 恢复
    directives: [{ name: 'permission', value: 'RESTORE' }],
  },
  settle: {
    // 月结
    directives: [{ name: 'permission', value: 'SETTLE' }],
  },
  resettle: {
    // 反月结
    directives: [{ name: 'permission', value: 'RESETTLE' }],
  },
  basicRecoil: {
    // 反冲
    directives: [{ name: 'permission', value: 'BASIC_RECOIL' }],
  },
  batchAdjust: {
    // 批量应收调整
    directives: [{ name: 'permission', value: 'BATCH_ADJUST' }],
  },
  batchAudit: {
    // 批量审核
    directives: [{ name: 'permission', value: 'BATCH_AUDIT' }],
  },
  batchSkipForceAudit: {
    // 批量跳月强制复核
    directives: [{ name: 'permission', value: 'BATCH_SKIP_FORCE_AUDIT' }],
  },
  reBatchAudit: {
    // 批量反审核
    directives: [{ name: 'permission', value: 'RE_BATCH_AUDIT' }],
  },
  batchLink: {
    // 批量关联
    directives: [{ name: 'permission', value: 'BATCH_LINK' }],
  },
  batchUnlink: {
    // 批量取消关联
    directives: [{ name: 'permission', value: 'BATCH_UNLINK' }],
  },
  batchReceivable: {
    // 批量生成应收
    directives: [{ name: 'permission', value: 'BATCH_RECEIVABLE' }],
  },
  advanceCollect: {
    // 收预收款
    directives: [{ name: 'permission', value: 'ADVANCE_COLLECT' }],
  },
  addRecord: {
    // 添加收款记录
    directives: [{ name: 'permission', value: 'ADD_RECORD' }],
  },
  voucher: {
    // 开发票
    directives: [{ name: 'permission', value: 'VOUCHER' }],
  },
  updatePriorPeriodReading: {
    // 修改上期读数
    directives: [{ name: 'permission', value: 'UPDATE_PRIOR_PERIOD_READING' }],
  },
  updateCurrentPeriodReading: {
    // 修改本期读数
    directives: [{ name: 'permission', value: 'UPDATE_CURRENT_PERIOD_READING' }],
  },
  adjustPriorPeriodReading: {
    // 上期读数调整
    directives: [{ name: 'permission', value: 'ADJUST_PRIOR_PERIOD_READING' }],
  },
  adjustCurrentPeriodReading: {
    // 本期读数调整
    directives: [{ name: 'permission', value: 'ADJUST_CURRENT_PERIOD_READING' }],
  },
  replenishRec: {
    // 补生成应收
    directives: [{ name: 'permission', value: 'REPLENISH_REC' }],
  },
  adjustMeter: {
    // 读数调整
    directives: [{ name: 'permission', value: 'ADJUST_METER' }],
  },
  editStartTime: {
    // 修改开始时间
    directives: [{ name: 'permission', value: 'EDIT_START_TIME' }],
  },
  tranferAccount: {
    // 转预收账户
    directives: [{ name: 'permission', value: 'TRANFER_ACCOUNT' }],
  },
  refundAdvance: {
    // 退余额
    directives: [{ name: 'permission', value: 'REFUND_ADVANCE' }],
  },
  collectionInvoicing: {
    // 查看收款收据
    directives: [{ name: 'permission', value: 'COLLECTION_INVOICING' }],
  },
  refundInvoicing: {
    // 查看退款收据
    directives: [{ name: 'permission', value: 'REFUND_INVOICING' }],
  },
  cancel: {
    // 作废/删除
    directives: [{ name: 'permission', value: 'CANCEL' }],
  },
  transferOtherRoom: {
    // 转其他房间
    directives: [{ name: 'permission', value: 'TRANFER_OTHER_ROOM' }],
  },
  basicAdjust: {
    // 收费基本费调整
    directives: [{ name: 'permission', value: 'BASIC_ADJUST' }],
  },
  penalAdjust: {
    // 收费违约金调整
    directives: [{ name: 'permission', value: 'PENAL_ADJUST' }],
  },
  remark: {
    // 备注
    directives: [{ name: 'permission', value: 'REMARK' }],
  },
  handleRec: {
    // 手动生成应收
    directives: [{ name: 'permission', value: 'HANDLE_REC' }],
  },
  priceVersion: {
    // 收费项版本
    directives: [{ name: 'permission', value: 'PRICE_VERSION' }],
  },
  enableDetail: {
    // 使用详情
    directives: [{ name: 'permission', value: 'ENABLE_DETAIL' }],
  },
  assign: {
    // 分配
    directives: [{ name: 'permission', value: 'ASSIGN' }],
  },
  assignHouse: {
    // 分配房屋
    directives: [{ name: 'permission', value: 'ASSIGN_HOUSE' }],
  },
  cancelAssign: {
    // 取消分配
    directives: [{ name: 'permission', value: 'CANCEL_ASSIGN' }],
  },
  assignLog: {
    // 分配日志
    directives: [{ name: 'permission', value: 'ASSIGN_LOG' }],
  },
  updateLog: {
    // 修改日志
    directives: [{ name: 'permission', value: 'UPDATE_LOG' }],
  },
  lawsuit: {
    // 诉讼
    directives: [{ name: 'permission', value: 'LAWSUIT' }],
  },
  queryDetail: {
    // 查询明细
    directives: [{ name: 'permission', value: 'QUERY_DETAIL' }],
  },
  upload: {
    // 上传附件
    directives: [{ name: 'permission', value: 'UPLOAD' }],
  },
  batchUpload: {
    // 批量上传
    directives: [{ name: 'permission', value: 'BATCH_UPLOAD' }],
  },
  batchPrintLetter: {
    // 批量打印函件
    directives: [{ name: 'permission', value: 'BATCH_PRINT_LETTER' }],
  },
  waybillNo: {
    // 运单号
    directives: [{ name: 'permission', value: 'WAYBILL_NO' }],
  },
  trackWaybill: {
    // 查询运单状态
    directives: [{ name: 'permission', value: 'TRACK_WAYBILL' }],
  },
  allocation: {
    // 分配项目
    directives: [{ name: 'permission', value: 'ALLOCATION' }],
  },
  disable: {
    // 禁用
    directives: [{ name: 'permission', value: 'DISABLE' }],
  },
  rewardObject: {
    // 奖励对象
    directives: [{ name: 'permission', value: 'REWARD_OBJECT' }],
  },
  linkData: {
    // 关联信息
    directives: [{ name: 'permission', value: 'LINK_DATA' }],
  },
  generate: {
    // 生成xxx
    directives: [{ name: 'permission', value: 'GENERATE' }],
  },
  chargeRecord: {
    // 收款记录
    directives: [{ name: 'permission', value: 'CHARGE_RECORD' }],
  },
  recRecord: {
    // 应收明细
    directives: [{ name: 'permission', value: 'REC_RECORD' }],
  },
  falsifyRecord: {
    // 违约金明细
    directives: [{ name: 'permission', value: 'FALSIFY_RECORD' }],
  },
  adjustRecord: {
    // 调整明细
    directives: [{ name: 'permission', value: 'ADJUST_RECORD' }],
  },
  receiptRemark: {
    // 收据摘要
    directives: [{ name: 'permission', value: 'RECEIPT_REMARK' }],
  },
  payRemark: {
    // 收款备注
    directives: [{ name: 'permission', value: 'PAY_REMARK' }],
  },
  invalidReceipt: {
    // 作废收据
    directives: [{ name: 'permission', value: 'INVALID_RECEIPT' }],
  },
  createReceipt: {
    // 开立收据
    directives: [{ name: 'permission', value: 'CREATE_RECEIPT' }],
  },
  receiptRemarkBtn: {
    // 收据摘要按钮
    directives: [{ name: 'permission', value: 'RECEIPT_REMARK_BTN' }],
  },
  adjust: {
    // 调整
    directives: [{ name: 'permission', value: 'ADJUST' }],
  },
  bail: {
    // 保底金额详情
    directives: [{ name: 'permission', value: 'BAIL' }],
  },
  record: {
    // 策略调度记录
    directives: [{ name: 'permission', value: 'RECORD' }],
  },
  paymentClaim: {
    // 缴费认领
    directives: [{ name: 'permission', value: 'PAYMENT_CLAIM' }],
  },
  bxfkClaim: {
    // 付款认领
    directives: [{ name: 'permission', value: 'BXFK_CLAIM' }],
  },
  cancelClaim: {
    // 取消认领
    directives: [{ name: 'permission', value: 'CANCEL_CLAIM' }],
  },
  retry: {
    // 重试
    directives: [{ name: 'permission', value: 'RETRY' }],
  },
  retryRecon: {
    // 重试对账
    directives: [{ name: 'permission', value: 'RETRY_RECON' }],
  },
  handle: {
    // 人工处理
    directives: [{ name: 'permission', value: 'HANDLE' }],
  },
};
