<template>
  <div>
    <el-dialog
      :title="dialogTitle"
      lock-scroll
      class="normal-dialog"
      :visible.sync="dialogVisible"
      width="450px"
      @close="handleClick('cancel')"
    >
      <elm-form
        :ref-obj.sync="formData.ref"
        :data="formData.data"
        :field-list="formData.fieldList"
        :rules="formData.rules"
        :list-type-info="listTypeInfo"
        @handleEvent="handleEvent"
        label-width="120px"
      >
        <template slot="form-customerId">
          <div @click.capture.stop="formData.data.targetFlag && handleClick('customerId')">
            <el-select
              v-model="formData.data.customerId"
              placeholder="请选择客户"
              :filterable="false"
              :disabled="!formData.data.targetFlag"
            >
              <el-option
                v-for="(item, index) in listTypeInfo.customerList"
                :key="index"
                :label="item.customerName"
                :value="item.customerId"
              />
            </el-select>
          </div>
        </template>
      </elm-form>
      <template v-slot:footer>
        <el-button type="primary" @click="handleClick('save')" :loading="disableSubmit">保存</el-button>
        <el-button @click="handleClick('cancel')">取消</el-button>
      </template>
    </el-dialog>
    <dialog-customer-select
      v-if="customerSelectShow"
      v-model="customerSelectShow"
      @select="selectCustomer"
    ></dialog-customer-select>
  </div>
</template>

<script>
  import { mapActions } from 'vuex';
  import { OR } from '@/enums/commonEnum';
  import DialogCustomerSelect from './DialogCustomerSelect.vue';
  import { isValidPhone } from '@/utils/validate';
  import { formatTime } from '@/utils/util.js';

  export default {
    name: 'DialogForm',
    components: { DialogCustomerSelect },
    props: {
      updateRow: {
        type: Object,
        default: () => {},
      },
    },
    computed: {
      dialogTitle() {
        return this.updateRow?.isEdit ? '修改黑名单' : '新建黑名单';
      },
    },
    data() {
      return {
        dialogVisible: true,
        // 禁止重复提交
        disableSubmit: false,
        listTypeInfo: {
          orList: OR,
          customerList: [],
        },
        formData: {
          ref: null,
          data: {
            targetFlag: true,
          },
          rules: {
            customerId: [
              {
                required: true,
                message: '请选择客户',
                validator: (rule, value, callback) => {
                  if (!value && this.formData.data.targetFlag) {
                    callback(new Error(rule.message));
                  } else {
                    callback();
                  }
                },
              },
            ],
            mobile: [
              {
                message: '请输入正确的手机号多个用逗号(,)隔开',
                validator: (rule, value, callback) => {
                  if (value && value.split(',').some((v) => !isValidPhone(v))) {
                    callback(rule.message);
                  } else {
                    callback();
                  }
                },
                trigger: 'blur',
              },
            ],
          },
          btnList: [],
          fieldList: [
            {
              label: '客户名称',
              value: 'customerId',
              type: 'slot',
            },
            {
              label: '物业项目',
              value: 'projectId',
              type: 'select',
              list: 'customerList',
              defaultProps: {
                label: 'projectName',
                value: 'projectId',
              },
              el: {
                disabled: true,
                placeholder: '-',
              },
            },
            {
              label: '楼栋单元房间号',
              value: 'fullName',
              type: 'input',
              el: {
                disabled: true,
                placeholder: '-',
              },
            },
            {
              label: '手机号',
              value: 'mobile',
              type: 'input',
              required: true,
              el: {
                clearable: true,
                placeholder: '请输入手机号多个用逗号(,)隔开',
              },
            },
            {
              label: '指定客户',
              value: 'targetFlag',
              event: 'targetFlag',
              type: 'select',
              list: 'orList',
              required: true,
              defaultProps: {
                label: 'label',
                value: 'value',
              },
              el: {
                clearable: false,
              },
            },
            {
              label: '到期日',
              value: 'expirationDate',
              type: 'date',
              required: true,
              el: {
                type: 'date',
                clearable: true,
                valueFormat: 'yyyy-MM-dd',
                'picker-options': {
                  disabledDate(time) {
                    return time.getTime() < new Date(`${formatTime(new Date(), '{y}-{m}-{d}')} 00:00:00`).getTime();
                  },
                },
              },
            },
            {
              label: '备注',
              value: 'comment',
              type: 'input',
              required: true,
              el: {
                type: 'textarea',
                autosize: { minRows: 2, maxRows: 10 },
                maxlength: 200,
              },
            },
          ],
        },
        customerSelectShow: false,
      };
    },
    async created() {
      if (this.updateRow?.isEdit) {
        this.formData.data = {
          ...this.formData.data,
          ...this.updateRow,
        };
        if (this.formData.data.targetFlag) {
          this.listTypeInfo.customerList = [{ ...this.updateRow }];
          this.formData.data.fullName = `${this.updateRow.buildingName || ''}${this.updateRow.roomNo || ''}`;
        }
      }
      this.handleEvent('targetFlag', this.formData.data.targetFlag);
    },
    methods: {
      ...mapActions('saves', ['saveData']),
      ...mapActions('updates', ['updateData']),
      async handleEvent(ev, val) {
        switch (ev) {
          case 'targetFlag':
            if (!val) {
              this.formData.ref?.validateField('customerId');
              this.formData.data = {
                ...this.formData.data,
                projectId: '',
                chargeObjectId: '',
                chargeObjectType: '',
                customerId: '',
                customerType: '',
                customerName: '',
                projectName: '',
                fullName: '',
              };
            }
            this.$findItem(this.formData.fieldList, 'mobile').required = !val;
            break;
          default:
            break;
        }
      },
      selectCustomer(selection) {
        const { projectId, customerId, customerType, mobile, sourceId, type, customerName, projectName, fullName } = selection;
        this.formData.data = {
          ...this.formData.data,
          ...{
            projectId,
            chargeObjectId: sourceId,
            chargeObjectType: type,
            customerId,
            customerType,
            mobile,
            customerName,
            projectName,
            fullName,
          },
        };
        this.listTypeInfo.customerList = [selection];
      },
      // 处理表单点击事件
      handleClick(evName) {
        switch (evName) {
          case 'save':
            this.formData.ref.validate(async (valid) => {
              if (valid) {
                this.disableSubmit = true;
                try {
                  if (this.updateRow?.isEdit) {
                    await this.updateData({
                      params: this.formData.data,
                    });
                  } else {
                    await this.saveData({
                      params: this.formData.data,
                    });
                  }
                  this.$emit('input', false);
                } catch (error) {
                  this.disableSubmit = false;
                }
              }
            });
            break;
          case 'cancel':
            this.$emit('input', false);
            break;
          case 'customerId':
            this.customerSelectShow = true;
            break;
          default:
            break;
        }
      },
    },
  };
</script>
