<template>
  <el-dialog
    @close="handleClick('cancel')"
    :title="dialogTitle"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogVisible"
    width="470px"
  >
    <div class="link-dialog">
      <elm-form
        :ref-obj.sync="formData.ref"
        :data="form"
        :field-list="formData.fieldList"
        :rules="formData.rules"
        :btnList="formData.btnList"
        :list-type-info="listTypeInfo"
        label-width="140px"
        @handleClick="handleClick"
      >
        <template v-slot:form-penalExemptionDayNum>
          <el-input v-model.number="form.penalExemptionDayNum" v-inputLimit="{ limit: 0, type: '+' }" style="width: 240px">
            <i slot="suffix">天</i>
          </el-input>
        </template>
      </elm-form>
    </div>
  </el-dialog>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  import { DATE } from '@/enums/commonEnum';
  import { useDictionary } from '@/hooks/data/useDictsData.js';
  import { useProject } from '@/hooks/event/useProject';
  import { RULES, FIELD_LIST, BTN_LIST, generateDateList } from '../constant/fields.jsx';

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
          generateDateList,
          dateList: DATE,
          periodList: [],
          penalList: [],
        },
        form: {
          projectId: '',
          projectName: '',
          generateDate: '',
          // generateTime: '',
          // billDate: '',
          penalExemptionDayNum: '',
          period: '',
          penalSettlePeriodType: '',
        },
        formData: {
          ref: null,
          rules: RULES,
          btnList: BTN_LIST,
          fieldList: FIELD_LIST,
        },
      };
    },
    computed: {
      dialogTitle() {
        return this.updateRow?.isEdit ? '修改配置' : '新建配置';
      },
    },
    async created() {
      if (this.updateRow?.isEdit) {
        const [generateDate] = this.updateRow.generateTime ? this.updateRow.generateTime.split(' ') : ['', ''];
        this.form = { ...this.updateRow, generateDate };
      } else {
        this.form.projectId = useProject().projectId;
        this.form.projectName = useProject().projectName;
      }
      const list = await useDictionary('SETPRD');
      this.listTypeInfo.periodList = list;
      this.listTypeInfo.penalList = list;

      // 违约金结算周期 目前只显示日和月
      this.listTypeInfo.penalList = {
        // eslint-disable-next-line dot-notation
        DAY: this.listTypeInfo.penalList['DAY'],
        // eslint-disable-next-line dot-notation
        MONTH: this.listTypeInfo.penalList['MONTH'],
      };
      // 只显示月
      this.listTypeInfo.periodList = {
        // eslint-disable-next-line dot-notation
        MONTH: this.listTypeInfo.periodList['MONTH'],
      };
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
      ...mapActions('saves', {
        handleSave: 'saveData',
      }),
      ...mapActions('updates', {
        handleUpdate: 'updateData',
      }),
      // 处理表单点击事件
      handleClick(evName) {
        switch (evName) {
          case 'save':
            this.formData.ref.validate(async (valid) => {
              if (valid) {
                if (this.updateRow?.isEdit) {
                  await this.handleUpdate({
                    params: {
                      ...this.form,
                      // generateTime: `${this.form.generateDate} ${this.form.generateTime}`,
                      id: this.updateRow.id,
                    },
                  });
                } else {
                  await this.handleSave({
                    params: {
                      ...this.form,
                      // generateTime: `${this.form.generateDate} ${this.form.generateTime}`,
                    },
                  });
                }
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
