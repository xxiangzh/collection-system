<template>
  <div :key="$route.meta.typeName">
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
        <el-button v-else type="primary" @click="validateForm(submit)" v-preventReClick>提交</el-button>
      </template>
      <el-button v-if="$route.path.includes('/detail/detail')" @click="btnBack">返回</el-button>
      <el-button v-else @click="$router.replace($route.meta.activeMenu)">取消</el-button>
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
        <div style="color: #1b355a">{{ `您已经看完全部合同，确认审核${formData.data.checkResult ? '' : '不'}通过？` }}</div>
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
            productList: {},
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
          },
        },
      };
    },
    watch: {
      '$route.meta.typeName': {
        async handler(val) {
          val === 'add' ? this.getAddForm() : this.getDetailForm();
          this.formData.listTypeInfoList.productList = await this.getSelectData({
            apiName: 'productList',
            params: { projectId: this.formData.data.projectId },
          });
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
    async created() {
      this.$route.meta.typeName === 'add' ? await this.getAddForm() : await this.getDetailForm();
      // 去掉验证
      this.$nextTick(() => {
        Object.values(this.formData.ref).forEach((item) => {
          item.clearValidate();
        });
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
          items: data.items.map((i, index) => {
            return {
              ...i,
              uIndex: index,
              feeProductId: i.feeProductId === '0' ? '' : i.feeProductId,
              termStr: diffDate(i.startDate, i.endDate).str,
              penalRate: `${Number(this.Big(i.penalRate).times(100))}%`,
              // chargeList: chargeListsObj.data[index],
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
          const relations = setArr.map((item) => cacheMap.get(item));
          // 提交的form
          const rentForm = {
            ...this.formData.listTypeInfoList.tenantList[this.formData.data.renterId],
            projectId: this.formData.data.projectId,
            relations: relations.map((item) => {
              return {
                ...item,
                isCustomer: true,
                isEnabled: true,
                validStartTime: item.startDate,
                validEndTime: item.endDate,
                type: this.formData.listTypeInfoList.tenantList[this.formData.data.renterId]?.type,
                name: item.ownerName,
                spaceId: item.chargeObjectId,
                spaceType: item.chargeObjectType,
              };
            }),
          };

          // 如果该租客为自定义租客，则需先调用租客新增接口
          if (String(this.formData.data.renterId).indexOf('cache-') !== -1) {
            const { data } = await CommonApi.coreApi(rentForm, 'renterSave');
            this.formData.data.renterId = data.id;
          } else {
            // 如果不是，则需调用关联接口
            rentForm.relations = rentForm.relations.map((item) => {
              return {
                ...item,
                projectId: this.formData.data.projectId,
                renterId: this.formData.data.renterId,
                type: 'RENTER', // 统一
              };
            });
            await CommonApi.coreApi(rentForm, 'renterAppend');
          }

          let params;
          let megStr;
          switch (this.$route.meta.activeMenu) {
            case '/contract/check':
              params = {
                contract: this.formData.data,
                checkResult: this.formData.data.checkResult,
                comment: this.formData.data.comment,
              };
              megStr = '审核成功';
              break;
            default:
              params = this.formData.data;
              megStr = '提交成功';
              break;
          }

          const tips = '提交之后，物业项目、合同签订日期、乙方、甲方公司将不能修改，确认此操作吗？';
          this.$confirm(tips, '提示', {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            customClass: 'danger-msg',
            center: true,
            roundButton: true,
            beforeClose: async (act, instance, done) => {
              try {
                if (act === 'confirm') {
                  instance.confirmButtonLoading = true;
                  CommonApi.baseApi(params, typeName)
                    .then(({ data }) => {
                      this.$message.success(megStr);
                      this.$router.replace(`${this.$route.meta.activeMenu}/detail/detail/${data}`);
                    })
                    .catch((err) => {
                      console.log(err);
                    });
                  done();
                  instance.confirmButtonLoading = false;
                } else {
                  done();
                  instance.confirmButtonLoading = false;
                }
              } catch (error) {
                console.log(error);
                instance.confirmButtonLoading = false;
              }
            },
          });
        } catch (error) {
          console.log(error);
        }
      },
      btnBack() {
        // add => detail, back to modify
        // list => detail, back to activeMenu
        // modify/renew => detail, back to modify/renew
        switch (this.$route.query.from) {
          case 'add':
            this.$router.replace(`${this.$route.meta.activeMenu}/detail/modify/${this.$route.params.id}`);
            break;
          case undefined:
            this.$router.replace(this.$route.meta.activeMenu);
            break;
          default:
            this.$router.replace(`${this.$route.meta.activeMenu}/detail/${this.$route.meta.typeName}/${this.$route.params.id}`);
            break;
        }
      },
    },
    beforeRouteEnter(to, from, next) {
      if (from.meta.typeName === 'add') to.query.from = from.meta.typeName;
      next();
    },
  };
</script>

<style lang="scss" scoped>
  ::v-deep .el-collapse-item__content {
    padding-bottom: 0;
  }
  .foot-operation-check {
    background: #fff;
    border: 15px solid #fff;
    margin-left: -15px;
    box-sizing: content-box;
    padding: 0;
  }
  ::v-deep .el-dialog__body {
    padding: 0;
  }
</style>
