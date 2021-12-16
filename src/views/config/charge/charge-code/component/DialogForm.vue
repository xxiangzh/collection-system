<template>
  <el-dialog
    :title="dialogTitle"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogVisible"
    width="574px"
    @close="handleClick('cancel')"
  >
    <div class="dialog-body-area">
      <elm-form
        class="dialog-body-form"
        :ref-obj.sync="formData.ref"
        :data="formData.data"
        :field-list="formData.fieldList"
        :rules="formData.rules"
        :list-type-info="listTypeInfo"
        label-width="120px"
      >
        <template v-slot:form-projectName>
          {{ formData.data.projectName }}
          <!-- <el-input v-model="formData.data.productName" disabled></el-input> -->
        </template>
        <template v-slot:form-billCode>
          <el-switch v-model="formData.data.billCode" @change="getGeneralUrlFn"></el-switch>
        </template>
        <template v-slot:form-parkMonthCardCode>
          <el-switch v-model="formData.data.parkMonthCardCode" @change="getGeneralUrlFn"></el-switch>
        </template>
        <template v-slot:form-parkTempCode>
          <el-switch v-model="formData.data.parkTempCode" @change="getGeneralUrlFn"></el-switch>
        </template>
        <template v-slot:form-exclusiveLotCode>
          <el-switch v-model="formData.data.exclusiveLotCode" @change="getGeneralUrlFn"></el-switch>
        </template>
        <template v-slot:form-meterReadingCode>
          <el-switch v-model="formData.data.meterReadingCode" @change="getGeneralUrlFn"></el-switch>
        </template>
        <template v-slot:form-isEnabled>
          <el-radio
            v-for="(i, index) in listTypeInfo.orList"
            :key="index"
            v-model="formData.data.isEnabled"
            :label="i.value"
            @change="getGeneralUrlFn"
            >{{ i.label }}</el-radio
          >
        </template>
      </elm-form>
      <div class="dialog-body-code">
        <div class="dialog-body-codeTitle"> 收款码： </div>
        <div>
          <vue-qr :text="curQrCode" :size="180" :margin="0"></vue-qr>
        </div>
      </div>
    </div>
    <span slot="footer" class="dialog-footer">
      <el-button type="primary" @click="handleClick('save')">提交</el-button>
      <el-button @click="handleClick('cancel')">取消</el-button>
    </span>
  </el-dialog>
</template>

<script>
  import { mapActions } from 'vuex';
  import { useProject } from '@/hooks/event/useProject';
  import { OR } from '@/enums/commonEnum';
  import vueQr from 'vue-qr';
  import { useDictionary } from '@/hooks/data/useDictsData.js';
  import { RULES, FIELD_LIST } from '../constant/fields.jsx';
  import { getGeneralUrl } from '../service/interactors';

  export default {
    name: 'DialogForm',
    props: {
      updateRow: {
        type: Object,
        default: () => {},
      },
    },
    components: {
      vueQr,
    },
    computed: {
      dialogTitle() {
        return this.updateRow?.isEdit ? '编辑' : `新建`;
      },
    },
    data() {
      return {
        dialogVisible: true,
        curQrCode: '', // 当前二维码
        listTypeInfo: {
          orList: OR,
          precisionList: [],
        },
        formData: {
          ref: null,
          rules: RULES,
          data: {
            projectId: undefined,
            projectName: '123',
            billCode: false,
            parkMonthCardCode: false,
            parkTempCode: false,
            exclusiveLotCode: false,
            meterReadingCode: false,
            isEnabled: false,
          },
          // btnList: BTN_LIST,
          fieldList: FIELD_LIST,
        },
      };
    },
    async mounted() {
      await this.init();
      this.getGeneralUrlFn();
    },
    methods: {
      ...mapActions('saves', {
        handleSave: 'saveData',
      }),
      ...mapActions('updates', {
        handleUpdate: 'updateData',
      }),
      async init() {
        const { projectId, projectName } = await useProject();
        this.formData.data = {
          ...this.formData.data,
          projectId,
          projectName,
          ...this.updateRow,
        };
        this.formData.code = await useDictionary('CPLTTP');
      },
      // 处理表单点击事件
      async handleClick(evName) {
        console.log(this.formData.data, 'this.formData.data');
        switch (evName) {
          case 'save':
            if (this.updateRow?.isEdit) {
              await this.handleUpdate({ params: this.formData.data });
            } else {
              await this.handleSave({ params: this.formData.data });
            }
            this.$emit('input', false);
            break;
          case 'cancel':
            this.$emit('input', false);
            break;
          default:
            break;
        }
      },

      // 实时获取二维码
      async getGeneralUrlFn() {
        const data = await getGeneralUrl(this.formData.data);
        this.curQrCode = data;
        const obj = {
          amount: 120,
          commonPayInfo: null,
          accountPayRequestParam: {
            payChannel: 'PAY_PING_PLUS_PLUS',
            payChannelText: 'PING++（账户类型确定子通道）',
            accountName: '保利物业有限公司',
            accountNo: '12345678',
            payRequestParam: {
              projectId: '1431',
              payChannel: 'PAY_PING_PLUS_PLUS',
              paySubChannel: '前端根据实际支付通道替换',
              submitTime: '2021-12-15 10:16:58',
              payOrders: [
                { orderId: '1470940918746992644', orderLineId: '1470940918881210454', orderLineAmount: 0 },
                { orderId: '1470940918746992644', orderLineId: '1470940918960902228', orderLineAmount: 120 },
              ],
              payPenals: null,
              serialNo: '13211215303255675776',
              payUser: null,
              payeeUser: null,
              appId: 'app_9e5SqTPmv1qT1uzz',
              apiKey: 'sk_test_n1G480WH4mD4uHmPC8mfLGWL',
              clientIp: '0.0.0.0',
              successUrl: null,
              scanCode: null,
              terminalId: null,
              buyerUserId: null,
              openId: null,
            },
          },
        };
        this.curQrCode = `https://www.baidu.com?${JSON.stringify(obj)}`;
        console.log(this.curQrCode, 'obj');
      },
    },
  };
</script>
<style lang="scss" scoped>
  .dialog-body-area {
    display: flex;
    justify-content: space-between;
    .dialog-body-form {
      flex: 1;
    }
    .dialog-body-code {
      width: 230px;
      padding: 0 30px;
      border-left: 1px solid #e8e8e8;
      .dialog-body-codeTitle {
        margin-bottom: 20px;
      }
    }
  }
  .form-text {
    background-color: rgba(45, 115, 218, 0.1);
    color: #5d5f64;
    font-size: 12px;
    margin-right: 38px;
    // height: 22px;
    line-height: 22px;
    padding: 0 10px;
  }
  ::v-deep .el-form-item--small.el-form-item {
    margin-bottom: 0;
  }
</style>
