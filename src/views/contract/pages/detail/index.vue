<template>
  <div :key="$route.meta.typeName" class="contract-detail">
    <checkForm :formList="formList" :formData.sync="formData" />
    <div class="foot-operation foot-operation-check">
      <template v-if="$route.meta.typeName !== 'detail'">
        <template v-if="$route.meta.activeMenu === '/contract/check'">
          <el-button v-preventReClick type="primary" @click="validateForm(() => beforeSubmit(true))"
            >{{ $route.meta.typeName === 'recheck' ? '复审' : '审核' }}通过</el-button
          >
          <el-button v-preventReClick type="danger" @click="validateForm(() => beforeSubmit(false))"
            >{{ $route.meta.typeName === 'recheck' ? '复审' : '审核' }}不通过</el-button
          >
        </template>
        <el-button v-else-if="isShowSave" type="primary" @click="validateForm(submit)" v-preventReClick>保存</el-button>
      </template>
      <el-button v-if="isShowBack" @click="$router.go(-1)">{{
        $route.path.includes('/detail/detail') ? '返回' : '取消'
      }}</el-button>
    </div>

    <el-dialog
      @close="$refs.commentForm.resetFields()"
      title="审核确认"
      lock-scroll
      class="normal-dialog"
      width="360px"
      :visible.sync="dialogVisible"
    >
      <div style="padding: 25px 40px 0 40px">
        <div>{{ `您已经看完全部合同，确认审核${formData.data.checkResult ? '' : '不'}通过？` }}</div>
        <el-form ref="commentForm" :model="formData.data" style="margin: 30px 0">
          <el-form-item prop="comment" :rules="checkCommentRules">
            <el-input
              type="textarea"
              placeholder="请输入审核意见"
              :rows="6"
              v-model="formData.data.comment"
              :show-word-limit="true"
              maxlength="127"
            />
          </el-form-item>
        </el-form>
      </div>
      <div class="foot-operation">
        <el-button type="primary" @click="validateComment(submit)" v-preventReClick>确定</el-button>
        <el-button @click="dialogVisible = false">取消</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  import CommonApi from '@/views/contract/service/api';
  import { diffDate, formatTime } from '@/utils/util';
  import checkForm from './component/CheckForm/index.vue';

  export default {
    components: {
      checkForm,
    },
    data() {
      return {
        checkCommentRules: [],
        dialogVisible: false,
        formList: [],
        formData: {
          listTypeInfoList: {
            tenantList: {},
          },
          ref: {
            ContractBasicMessage: 'ContractBasicMessage',
            SettlementTerms: 'SettlementTerms',
            ReceiptsBillsBank: 'ReceiptsBillsBank',
            ReceiptsBillsInvoice: 'ReceiptsBillsInvoice',
            ContractDetailMessage: 'ContractDetailMessage',
          },
          data: {},
          rules: {
            rentDateMonth: [
              {
                validator: (rule, value, callback) => {
                  !this.formData.data.rentDateMonth || !this.formData.data.rentDateDay
                    ? callback(new Error('请输入交租日期'))
                    : !/^(0|[1-9][0-9]*)$/.test(this.formData.data.rentDateMonth) ||
                      !/^(0|[1-9][0-9]*)$/.test(this.formData.data.rentDateDay)
                    ? callback('交租日期需为整数')
                    : callback();
                },
                required: true,
                trigger: 'blur',
              },
            ],
            attachmentUrls: [
              {
                required: true,
                message: '请上传附件！',
              },
            ],
            remindDays: [
              {
                pattern: /^(0|[1-9][0-9]*)$/,
                message: '到期提醒天数录入需为整数',
              },
            ],
            rentCycle: [
              {
                pattern: /^(0|[1-9][0-9]*)$/,
                message: '交租周期需为整数',
              },
            ],
            penalExceedDays: [
              {
                pattern: /^(0|[1-9][0-9]*)$/,
                message: '开始计算违约金天数需为整数',
              },
            ],
          },
        },
      };
    },
    computed: {
      isShowBack() {
        if (!this.$route.path.includes('/detail/detail')) {
          return true;
        }
        const { path, params } = this.$router.currentRoute;
        const btnArr =
          this.$store.state.menu?.buttonData?.[params?.id ? path.replace(`${params.id}`, ':id') : path]?.button || [];
        return btnArr.includes('BACK');
      },
      isShowSave() {
        if (!this.$route.path.includes('/detail/add')) {
          return true;
        }
        const btnArr = this.$store.state.menu?.buttonData?.[this.$router.currentRoute.path]?.button || [];
        return btnArr?.includes('SAVE');
      },
    },
    watch: {
      '$route.meta.typeName': {
        async handler(val) {
          // 详情类型变动时（用于新增成功后回显详情）
          val === 'add' ? this.getAddForm() : this.getDetailForm();
        },
      },
      'formData.data': {
        handler() {
          // 监控新增跳转倒详情之后去掉验证
          if (this.$route.meta.typeName === 'detail') {
            Object.values(this.formData.ref).forEach((item) => {
              item.clearValidate();
            });
          }
        },
        deep: true,
      },
    },
    activated() {
      const timestamp = this.$route?.query?.timestamp;
      const typeName = this.$route?.meta?.typeName;
      if (typeName !== 'add' && timestamp && timestamp !== this.timestamp) {
        this.getDetailForm();
        this.timestamp = timestamp;
      }
    },
    async created() {
      this.$route.meta.typeName === 'add' ? this.getAddForm() : await this.getDetailForm();
      // 去掉验证
      this.$nextTick(() => {
        Object.values(this.formData.ref).forEach((item) => {
          item.clearValidate();
        });
        this.$set(this.formData.data, 'projectId', this.formData.data.projectId);
      });
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
      getAddForm() {
        this.formList = [1, 2, 3, 4];
        this.$set(this.formData, 'data', {
          ...this.formData.data,
          agreeDate: formatTime(new Date()),
          attachmentUrlsFileList: [],
          invoiceAttachmentUrlsFileList: [],
          isCollection: false,
          isAutoRenew: false,
          remindDays: 30,
        });
      },
      async getDetailForm() {
        this.formList = this.$route.meta.typeName === 'detail' ? [1, 2, 3, 4, 5] : [1, 2, 3, 4];
        const { data } = await CommonApi.baseApi({ contractId: this.$route.params.id }, 'contractDetail');
        this.$set(this.formData, 'data', {
          ...data,
          startEndDate: [new Date(data.startDate), new Date(data.endDate)],
          attachmentUrlsFileList: data.attachmentUrls
            ? data.attachmentUrls.split(',').map((item) => {
                return {
                  name: item.split('+++++')[0],
                  url: item.split('+++++')[1],
                };
              })
            : [],
          invoiceAttachmentUrlsFileList: data.invoiceAttachmentUrls
            ? data.invoiceAttachmentUrls.split(',').map((item) => {
                return {
                  name: item.split('+++++')[0],
                  url: item.split('+++++')[1],
                };
              })
            : [],
          items: await Promise.all(
            data.items.map(async (i, index) => {
              const { chargeObjectId, chargeObjectType, productId } = i;
              const productDetail = await CommonApi.baseApi(
                {
                  chargeObjectId,
                  chargeObjectType,
                  productId,
                  projectId: data.projectId,
                  index,
                },
                'feeProductDetail'
              );
              const { isEnergy, meters, isLadderPrice, priceString, ladderPrice } = productDetail.data;
              return {
                ...i,
                uIndex: index,
                feeProductId: i.feeProductId === '0' ? '' : i.feeProductId,
                termStr: diffDate(i.startDate, i.endDate).str,
                penalRate: `${this.Big(i.penalRate).times(100).toNumber()}%`,
                isEnergy,
                isLadderPrice,
                ladderPrice,
                price: i.feeType === 5 ? priceString : i.price,
                meters,
                feeList: await this.getSelectData({
                  apiName: 'multiProductList',
                  params: {
                    projectId: data.projectId,
                    excludeRelatedChargeObjects: [{ chargeObjectId, chargeObjectType, index }],
                  },
                  keepRest: true,
                }),
              };
            })
          ),
          previews: data.previews.map((it) => {
            return {
              ...it,
              contractPreviewLineList: it.contractPreviewLineList.map((i) => {
                return {
                  ...i,
                  lastActualTotalPrice: this.Big(i.actualTotalPrice).minus(i.adjustAmount).toNumber(),
                };
              }),
            };
          }),
        });
        const { renterId, renterMobile, renterCertType, renterCertNo, renterCertAddress, items, projectId } = this.formData.data;
        this.$set(this.formData, 'data', {
          ...this.formData.data,
          _cloneData: { renterId, renterMobile, renterCertType, renterCertNo, renterCertAddress, items, projectId },
        });
        if (this.$route.meta.typeName === 'renew') {
          const activeStrArr = this.$route.meta.activeMenu.split('/');
          const getNoData = await CommonApi.baseApi({}, `get-${activeStrArr[activeStrArr.length - 1]}-no`);
          this.$set(this.formData.data, 'contractNo', getNoData.data);
        }
      },
      beforeSubmit(checkResult) {
        this.formData.data.checkResult = checkResult;
        this.formData.data = { ...this.formData.data, comment: '' };
        this.checkCommentRules = checkResult ? [] : [{ required: true, message: '请输入审核意见', trigger: ['blur', 'change'] }];
        this.dialogVisible = true;
      },
      validateForm(func) {
        const formPromise = [];
        Object.values(this.formData.ref).forEach((item) => {
          formPromise.push(
            new Promise((resolve) => {
              item.validate((valid) => {
                if (valid) {
                  resolve();
                }
              });
            })
          );
        });

        Promise.all(formPromise).then(() => {
          func();
        });
      },
      validateComment(func) {
        this.$refs.commentForm.validate((valid) => {
          if (valid) func();
        });
      },
      async submit() {
        const configParams = {};
        try {
          let typeName;
          switch (this.$route.meta.typeName) {
            case 'add':
              const activeStrArr = this.$route.meta.activeMenu.split('/');
              typeName = `contract-${activeStrArr[activeStrArr.length - 1]}-save`;
              break;
            default:
              typeName = this.$route.meta.typeName;
              break;
          }
          if (!this.formData.data.items || this.formData.data.items.length === 0) {
            this.$message.warning('合同详细信息不能为空');
            return false;
          }

          // 租客信息
          const cacheMap = new Map();
          // 子项去重
          const setArr = [
            ...new Set(
              this.formData.data.items.map((item) => {
                const key = `${item.chargeObjectId}${item.chargeObjectType}`;
                cacheMap.set(key, item);
                return key;
              })
            ),
          ];
          if (typeName === 'modify') {
            configParams.approveCode = 'CONTRACT_MODIFY';
          }
          const relationAppendDTO = {
            projectId: this.formData.data.projectId,
            renter: this.formData.listTypeInfoList.tenantList[this.formData.data.renterId],
            spaces: setArr.map((item) => {
              const obj = cacheMap.get(item);
              return {
                ...obj,
                feeList: [],
                spaceId: obj.chargeObjectId,
                spaceType: obj.chargeObjectType,
                projectId: this.formData.data.projectId,
              };
            }),
            isCustomer: true,
            type: 'PERSONAL',
            isContract: 1,
          };
          // 关联租客与空间
          // const { data: renterId } = await CommonApi.coreApi(relationAppendDTO, 'renterAppend');

          const formValue = {
            ...this.formData.data,
            items: this.formData.data.items.map((i) => {
              return {
                ...i,
                price: i.feeType === 5 ? '' : i.price,
                feeList: [],
              };
            }),
            renterId: typeof this.formData.data.renterId !== 'number' ? undefined : this.formData.data.renterId,
            relationAppendDTO,
          };

          let params;
          let megStr;
          switch (this.$route.meta.activeMenu) {
            case '/contract/check':
              params = {
                contract: formValue,
                checkResult: formValue.checkResult,
                comment: formValue.comment,
              };
              megStr = '审核成功';
              break;
            default:
              params = formValue;
              megStr = '保存成功';
              break;
          }

          CommonApi.baseApi(params, typeName, configParams)
            .then(({ data }) => {
              this.$message.success(megStr);
              try {
                const tagsVm = document.querySelector('.tags')?.__vue__;
                if (tagsVm) {
                  const { path } = this.$route;
                  tagsVm.tagsList = tagsVm.tagsList.filter((item) => !item.hash?.includes(`#${path}`) && item.path !== path);
                }
              } catch (error) {
                console.log(error);
              }
              this.$router.replace(
                `${this.$route.meta.activeMenu}/detail/detail/${data ? data : formValue.contractId}?timestamp=${Date.now()}`
              );
            })
            .catch((err) => {
              console.log(err);
            });
        } catch (error) {
          console.log(error);
        }
      },
    },
  };
</script>

<style lang="scss" scoped>
  .contract-detail {
    margin: -15px;
    padding: 15px;
    height: calc(100% + 30px) !important;
    overflow: hidden auto;
  }
  .contract-detail::v-deep .el-collapse-item__content {
    padding-bottom: 0;
  }
  .foot-operation-check {
    background: #fff;
    border: 15px solid #fff;
    margin-left: -15px;
    box-sizing: content-box;
    padding: 0;
  }
  .contract-detail::v-deep .el-dialog__body {
    padding: 0;
  }
</style>
