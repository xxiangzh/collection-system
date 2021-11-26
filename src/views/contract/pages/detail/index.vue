<template>
  <div>
    <checkForm :formList="formList" :formData.sync="formData" />
    <div class="foot-operation foot-operation-check">
      <template v-if="$route.meta.typeName !== 'detail'">
        <template v-if="$route.meta.activeMenu === '/contract/check'">
          <el-button type="primary" @click="beforeSubmit('APPROVED')"
            >{{ $route.meta.typeName === 'recheck' ? '复审' : '审核' }}通过</el-button
          >
          <el-button type="danger" @click="beforeSubmit('REJECTED')"
            >{{ $route.meta.typeName === 'recheck' ? '复审' : '审核' }}不通过</el-button
          >
        </template>
        <el-button v-else type="primary" @click="submit">提交</el-button>
      </template>
      <el-button @click="$router.go(-1)">取消</el-button>
    </div>

    <el-dialog
      @close="$set(formData.data, 'comment', '')"
      title="审核确认"
      lock-scroll
      class="normal-dialog"
      width="360px"
      :visible.sync="dialogVisible"
    >
      <div style="padding: 25px 40px 0 40px">
        <div style="color: #1b355a">{{
          `您已经看完全部合同，确认审核${formData.data.checkStatus === 'REJECTED' ? '不' : ''}通过？`
        }}</div>
        <el-input style="margin: 30px 0" type="textarea" placeholder="请输入审核意见" :rows="5" v-model="formData.data.comment" />
      </div>
      <div class="foot-operation">
        <el-button type="primary" @click="submit">确定</el-button>
        <el-button @click="dialogVisible = false">取消</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script lang="jsx">
  import CommonApi from '@/views/contract/service/api';
  import { diffDate } from '@/utils/util';
  import checkForm from './component/CheckForm/index.vue';

  export default {
    components: {
      checkForm,
    },
    data() {
      return {
        dialogVisible: false,
        formList: [],
        formData: {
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
          },
        },
      };
    },
    async created() {
      if (this.$route.meta.typeName === 'add') {
        this.formList = [1, 2, 3, 4];
        this.formData.data = {
          ...this.formData.data,
          attachmentUrlsFileList: [],
          invoiceAttachmentUrlsFileList: [],
          isCollection: false,
          isAutoRenew: false,
        };
      } else {
        this.formList = [1, 2, 3, 4, 5];
        const { id } = this.$route.params;
        const { data } = await CommonApi.baseApi({ id }, 'contractDetail');
        this.formData.data = {
          ...data,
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
          startEndDate: [new Date(data.startDate), new Date(data.endDate)],
          items: data.items.map((i) => {
            return {
              ...i,
              termStr: diffDate(i.startDate, i.endDate).str,
            };
          }),
        };
      }
    },
    methods: {
      beforeSubmit(checkStatus) {
        this.formData.data.checkStatus = checkStatus;
        this.dialogVisible = true;
      },
      submit() {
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
        Promise.all(formPromise).then(() => {
          this.formData.data = {
            ...this.formData.data,
            attachmentUrls: this.formData.data.attachmentUrlsFileList.map((item) => `${item.name}+++++${item.url}`).join(','),
            invoiceAttachmentUrls: this.formData.data.invoiceAttachmentUrlsFileList
              .map((item) => `${item.name}+++++${item.url}`)
              .join(','),
          };
          if (!this.formData.data.items || this.formData.data.items.length === 0) {
            this.$message.warning('合同详细信息不能为空');
            return false;
          }
          let params;
          let megStr;
          switch (this.$route.meta.activeMenu) {
            case '/contract/check':
              params = {
                contract: this.formData.data,
                checkStatus: this.formData.data.checkStatus,
                comment: this.formData.data.comment,
              };
              megStr = '审核成功';
              break;
            default:
              params = this.formData.data;
              megStr = '提交成功';
              break;
          }
          CommonApi.baseApi(params, typeName).then(() => {
            this.$message.success(megStr);
            this.$router.push(this.$route.meta.activeMenu);
          });
        });
      },
    },
  };
</script>

<style lang="scss" scoped>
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
