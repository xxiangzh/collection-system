<template>
  <el-dialog
    @close="handleClick('cancel')"
    :title="dialogTitle"
    lock-scroll
    class="normal-dialog arrearage"
    :visible.sync="dialogVisible"
    width="455px"
  >
    <div class="sub-descript" v-if="isBatch">
      <svg-icon name="warning"></svg-icon>
      欠费房间 <span>{{ 1 }}</span> 间， 欠费金额<span> {{ 100 }}</span>
      元
    </div>
    <div :class="[isBatch ? 'mt-20' : '', 'link-dialog']">
      <elm-form
        :ref-obj.sync="formData.ref"
        :data="form"
        :field-list="formData.fieldList"
        :rules="formData.rules"
        :btnList="formData.btnList"
        :list-type-info="listTypeInfo"
        label-width="150px"
        @handleClick="handleClick"
        @handleChange="handleChange"
      >
        <template v-slot:form-isIncludeZeroCustomer>
          <el-radio
            v-for="(i, index) in listTypeInfo.orList"
            :key="index"
            v-model="form.isIncludeZeroCustomer"
            :label="i.value"
            >{{ i.label }}</el-radio
          >
        </template>
        <template v-slot:form-isIncludeCurPeriod>
          <el-radio v-for="(i, index) in listTypeInfo.orList" :key="index" v-model="form.isIncludeCurPeriod" :label="i.value">{{
            i.label
          }}</el-radio>
        </template>
      </elm-form>
    </div>
    <span slot="footer" class="dialog-footer">
      <el-button type="primary" @click="handleClick('save')">提交推送</el-button>
      <el-button @click="handleClick('cancel')">取消推送</el-button>
    </span>
  </el-dialog>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  // import { formatTime } from '@/utils/util.js';
  import { OR } from '@/enums/commonEnum';
  import { RULES, FIELD_LIST } from '../constant/fields.jsx';

  export default {
    name: 'DialogForm',
    props: {
      updateRow: {
        type: Object,
        default: () => {},
      },
    },
    data() {
      return {
        dialogVisible: true,
        listTypeInfo: {
          orList: OR,
        },
        form: {
          sendTime: '',
          receivableObjectNameNo: '',
          pushType: '',
          isIncludeZeroCustomer: '',
          isIncludeCurPeriod: '',
          pushScope: '',
          pushScopeType: '',
          pushTargetList: [],
        },
        formData: {
          ref: null,
          rules: RULES,
          btnList: [],
          fieldList: FIELD_LIST,
        },
      };
    },
    computed: {
      dialogTitle() {
        let title = '';
        switch (this.updateRow.pushType) {
          case 'SMSPush':
          case 'SMSPushBatch':
            title = '短信推送';
            break;
          case 'WXPush':
          case 'WXPushBatch':
            title = '公众号推送';
            break;
          default:
            title = '推送';
            break;
        }
        return title;
      },
      isBatch() {
        return this.updateRow.pushType === 'SMSPushBatch' || this.updateRow.pushType === 'WXPushBatch';
      },
    },
    async created() {
      this.form = {
        ...this.form,
        ...this.updateRow,
        oldAmount: this.updateRow.amount,
        amount: undefined,
      };
      this.init();
    },
    methods: {
      ...mapActions('updates', {
        handleUpdate: 'updateData',
      }),
      ...mapActions('selects', ['getSelectData']),
      init() {
        switch (this.updateRow.pushType) {
          case 'SMSPush':
          case 'WXPush':
            [3, 4, 5, 6].forEach((i) => {
              this.formData.fieldList[i].show = false;
            });
            break;
          case 'SMSPushBatch':
          case 'WXPushBatch':
            [3, 4, 5, 6].forEach((i) => {
              this.formData.fieldList[i].show = true;
            });
            break;
          default:
            break;
        }
      },
      handleChange(evName, value) {
        switch (evName) {
          case 'pushTargetType':
            this.formData.fieldList[7].show = true;
            if (value) {
              this.formData.fieldList[7].el.placeholder = '请选择房号';
            } else {
              this.formData.fieldList[7].el.placeholder = '请选择楼栋';
            }
            break;
          default:
            break;
        }
      },
      // 处理表单点击事件
      handleClick(evName) {
        switch (evName) {
          case 'save':
            this.formData.ref.validate(async (valid) => {
              if (valid) {
                await this.handleUpdate({
                  params: {
                    ...this.form,
                    receivableId: this.updateRow.id,
                  },
                });
                this.$emit('input', false);
              }
            });
            break;
          case 'cancel':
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
  .arrearage {
    .el-dialog__body {
      position: relative;
    }
    .sub-descript {
      position: absolute;
      top: 0px;
      left: 0px;
      margin: 0px;
      width: 100%;
    }
  }
</style>
