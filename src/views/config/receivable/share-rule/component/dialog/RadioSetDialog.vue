<template>
  <el-dialog
    title="设置系数"
    lock-scroll
    class="normal-dialog"
    append-to-body
    :visible.sync="radioVisible"
    width="450px"
    @close="handleClick('cancel')"
  >
    <elm-form
      :ref-obj.sync="formData.ref"
      :data="formData.data"
      :field-list="formData.fieldList"
      :rules="formData.rules"
      :list-type-info="listTypeInfo"
      label-width="140px"
    >
    </elm-form>
    <span slot="footer" class="dialog-footer">
      <el-button size="small" @click="handleClick('reset')">重 置</el-button>
      <el-button type="primary" size="small" @click="handleClick('save')">保 存</el-button>
      <el-button size="small" @click="radioVisible = false">取 消</el-button>
    </span>
  </el-dialog>
</template>

<script>
  import { fetch } from '../../service/interactors';
  import { RULES, RADIO_FIELD_LIST } from '../../constant/dialogFields';

  export default {
    name: 'DialogForm',
    props: {
      shareRuleId: {
        type: [String, Number],
        default: () => {},
      },
    },
    computed: {},
    data() {
      return {
        radioVisible: true,

        formData: {
          ref: null,
          rules: RULES,
          fieldList: RADIO_FIELD_LIST,
          data: {
            startFloor: '',
            endFloor: '',
            startRate: undefined,
            incRate: '',
            incFloors: undefined,
          },
        },
        listTypeInfo: {},
      };
    },
    mounted() {
      this.init();
    },
    methods: {
      async init() {
        const { startFloor, endFloor, startRate, incRate, incFloors } = await fetch(
          { shareRuleId: this.shareRuleId },
          'getAutoRadioSet'
        );

        this.formData.data = { ...{ startFloor, endFloor, startRate, incRate, incFloors } };
      },
      // 处理表单点击事件
      async handleClick(evName) {
        switch (evName) {
          case 'save':
            this.formData.ref.validate(async (valid) => {
              if (valid) {
                // const shareRuleObject = this.selectRows.map((el) => {
                //   return {
                //     chargeObjectId: el.chargeObjectId,
                //     chargeObjectType: el.chargeObjectType,
                //     floorNo: el.floorNo,
                //     id: el.id,
                //     tenantId: el.tenantId,
                //   };
                // });
                await fetch({ ...this.formData.data, shareRuleId: this.shareRuleId }, 'handleSetWeight');
                this.$emit('refreshTable');
                this.$emit('input', false);
              }
            });
            break;
          case 'reset':
            Object.keys(this.formData.data).forEach((key) => {
              this.formData.data[key] = 0;
            });
            break;
          case 'cancel':
            console.log('cancel');
            this.formData.ref.resetFields();
            this.$emit('input', false);
            break;
          default:
            break;
        }
      },
    },
  };
</script>
<style lang="scss">
  .share-new-dialog {
    .el-dialog__body {
      padding: 30px 0 0 0;
    }
  }
</style>
