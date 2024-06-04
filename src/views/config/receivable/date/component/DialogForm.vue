<template>
  <el-dialog
    @close="handleClick('cancel')"
    :title="dialogTitle"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogVisible"
    width="480px"
  >
    <elm-form
      :ref-obj.sync="formData.ref"
      :data="form"
      :field-list="formData.fieldList"
      :rules="formData.rules"
      :btnList="formData.btnList"
      :list-type-info="listTypeInfo"
      label-width="130px"
      @handleEvent="handleEvent"
      @handleClick="handleClick"
    >
      <template v-slot:form-meterGenerateDate>
        <div class="tips_wrap">
          <el-select v-model="form.meterGenerateDate" placeholder="请选择按月生成日期">
            <el-option v-for="item in listTypeInfo.dateList" :key="item.value" :label="item.label" :value="item.value">
            </el-option>
          </el-select>
          <el-popover placement="right" trigger="hover" width="180" content="指能耗/分摊等固定按月生成的生成日期">
            <div class="content_wrap" slot="reference">
              <div class="icon_wrap">
                <span class="question_icon">?</span>
              </div>
            </div>
          </el-popover>
        </div>
      </template>
    </elm-form>
  </el-dialog>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  import { NewDATE, AllDATE } from '@/enums/commonEnum';
  import { useDictionary } from '@/hooks/data/useDictsData.js';
  import { useProject } from '@/hooks/event/useProject';
  import { RULES, FIELD_LIST, BTN_LIST } from '../constant/fields.jsx';
  import Api from '../service/api';

  export default {
    name: 'DialogForm',
    props: {
      updateRow: {
        type: Object,
        default: () => {},
      },
      value: {
        type: Boolean,
        default: false,
      },
    },
    computed: {
      dialogTitle() {
        return this.updateRow?.isEdit ? '修改配置' : '新建配置';
      },
      dialogVisible: {
        get() {
          return this.value;
        },
        set(val) {
          this.$emit('input', val);
        },
      },
    },
    data() {
      return {
        listTypeInfo: {
          generateDateList: NewDATE,
          dateList: NewDATE,
          allDateList: AllDATE,
          periodList: [],
          generateMonthList: [],
          wechatAccountIdList: [],
        },
        form: {
          projectId: '',
          projectName: '',
          generateDate: '',
          period: '',
          generateMonth: '',
          meterGenerateDate: '',
          paymentNoticeDate: '',
          paymentNoticeDateArr: [],
        },
        formData: {
          ref: null,
          rules: RULES,
          btnList: BTN_LIST,
          fieldList: FIELD_LIST,
        },
        delayMonthList: [],
      };
    },
    async created() {
      const list = await useDictionary('RECPERIOD');
      this.listTypeInfo.periodList = [list.HALFYEAR, list.QUATER, list.YEAR, list.MONTH];
      this.delayMonthList = await this.getSelectData({
        apiName: 'getGenerateMonth',
        format: false,
        alias: { label: 'name', value: 'productId' },
      });
      const { data: wechatAccountIdList } = await Api.portalApi({}, 'wechatList');
      this.listTypeInfo.wechatAccountIdList = wechatAccountIdList;
      if (this.updateRow?.isEdit) {
        this.handleEvent('priodChange', this.updateRow.period);
        const [generateDate] = this.updateRow.generateDate ? this.updateRow.generateDate.split(' ') : ['', ''];
        const paymentNoticeDateArr = this.updateRow.paymentNoticeDate?.split(',').filter((_) => _?.trim()) ?? [];
        this.form = { ...this.updateRow, generateDate, paymentNoticeDateArr };
        if (this.form.wechatAccountId) {
          this.form.wechatAccountId = `${this.form.wechatAccountId}`;
        }
        // 转为字符串
        this.form.generateMonth = `${this.form.generateMonth}`;
      } else {
        this.form.projectId = useProject().projectId;
        this.form.projectName = useProject().projectName;
      }
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
      ...mapActions('saves', {
        handleSave: 'saveData',
      }),
      ...mapActions('updates', {
        handleUpdate: 'updateData',
      }),
      handleEvent(evName, val) {
        evName === 'priodChange' &&
          ((this.form.generateMonth = ''), (this.listTypeInfo.generateMonthList = this.dealMonth(this.delayMonthList[val])));
      },
      dealMonth(data) {
        const result = [];
        // eslint-disable-next-line guard-for-in
        for (const key in data) {
          result.push({ label: data[key], value: key });
        }
        return result;
      },
      // 处理表单点击事件
      handleClick(evName) {
        switch (evName) {
          case 'save':
            this.formData.ref.validate(async (valid) => {
              if (valid) {
                const params = {
                  ...this.form,
                  paymentNoticeDate: (this.form.paymentNoticeDateArr ?? []).join(','),
                };
                if (this.updateRow?.isEdit) {
                  await this.handleUpdate({
                    params: {
                      ...params,
                      id: this.updateRow.id,
                    },
                    immediate: false,
                  });
                } else {
                  await this.handleSave({
                    params: {
                      ...params,
                    },
                    immediate: false,
                  });
                }
                this.dialogVisible = false;
                this.$emit('updateTable');
              }
            });
            break;
          case 'cancel':
            this.formData.ref.resetFields();
            this.dialogVisible = false;
            break;
          default:
            break;
        }
      },
    },
  };
</script>
<style lang="scss" scoped>
  .tips_wrap {
    display: flex;
    align-items: center;
  }
  .content_wrap {
    display: flex;
    padding: 4px;
    margin-left: 6px;
    .icon_wrap {
      display: flex;
      position: relative;
      width: 16px;
      height: 16px;
      border: 1px solid #9da1aa;
      border-radius: 50%;
      justify-content: center;
      align-items: center;

      overflow: hidden;
      cursor: pointer;
      .question_icon {
        color: #9da1aa;
        font-size: 10px;
      }
    }
  }
</style>
