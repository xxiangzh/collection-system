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
      <el-button type="primary" v-preventReClick @click="handleClick('save')">提交</el-button>
      <el-button @click="handleClick('cancel')">取消</el-button>
    </span>
  </el-dialog>
</template>

<script>
  import { mapActions } from 'vuex';
  import vueQr from 'vue-qr';
  import { useProject } from '@/hooks/event/useProject';
  import { OR_BOOLEAN } from '@/enums/commonEnum';
  // import { useDictionary } from '@/hooks/data/useDictsData.js';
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
        return this.updateRow?.isEdit ? '修改' : `新建`;
      },
      codeAllDisabled() {
        return (
          !this.formData.data.billCode &&
          !this.formData.data.parkMonthCardCode &&
          !this.formData.data.parkTempCode &&
          !this.formData.data.exclusiveLotCode &&
          !this.formData.data.meterReadingCode
        );
      },
    },
    data() {
      return {
        dialogVisible: true,
        curQrCode: '', // 当前二维码
        listTypeInfo: {
          orList: OR_BOOLEAN,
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
        // this.formData.code = await useDictionary('CPLTTP');
      },
      // 处理表单点击事件
      async handleClick(evName) {
        console.log(this.formData.data, 'this.formData.data');
        switch (evName) {
          case 'save':
            if (this.updateRow?.isEdit) {
              await this.handleUpdate({ params: this.formData.data });
            } else {
              if (this.codeAllDisabled) {
                this.$message.warning('请至少开启一项收款类别');
                return;
              }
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
  .normal-dialog::v-deep .el-form-item--small.el-form-item {
    margin-bottom: 0;
  }
</style>
