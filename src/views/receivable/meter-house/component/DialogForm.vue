<template>
  <el-dialog
    :title="dialogTitle"
    @close="handleClick('cancel')"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogVisible"
    width="450px"
  >
    <elm-form
      :ref-obj.sync="formData.ref"
      :data="form"
      :field-list="formData.fieldList"
      :rules="formData.rules"
      :btnList="formData.btnList"
      :list-type-info="listTypeInfo"
      label-width="110px"
      @handleClick="handleClick"
      @handleEvent="handleEvent"
    />
    <span slot="footer">
      <el-button type="primary" @click="handleClick('save')">确定</el-button>
      <el-button @click="handleClick('cancel')">取消</el-button>
    </span>
  </el-dialog>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  import { RULES, FIELD_LIST } from '../constant/fields.jsx';
  import { calProductAmount, getPriorPeriodReading, sendThis, isOverCost } from '../service/interactors';

  export default {
    name: 'DialogForm',
    props: {
      updateRow: {
        type: Object,
        default: () => {},
      },
    },
    data() {
      const priorPeriodReading = (rule, value, callback) => {
        if (value > this.form.currentPeriodReading) {
          callback(new Error('上期读数要小于本期读数!'));
        } else {
          callback();
        }
      };
      const currentPeriodReading = (rule, value, callback) => {
        if (value < this.form.priorPeriodReading) {
          callback(new Error('本期读数要大于上期读数!'));
        } else {
          callback();
        }
      };
      return {
        dialogVisible: true,
        listTypeInfo: {
          buildingsList: [],
          feeList: [],
          spaceList: [],
        },
        form: {
          projectName: '',
          buildingId: '',
          chargeObjectId: '',
          productId: '',
          priorPeriodReading: undefined,
          currentPeriodReading: undefined,
          amount: '',
          receivableAmount: undefined,
          currentPeriodUsage: '',
          readingStatus: '4',
        },
        formData: {
          ref: null,
          rules: {
            ...RULES,
            priorPeriodReading: [{ validator: priorPeriodReading, trigger: 'blur' }],
            currentPeriodReading: [{ validator: currentPeriodReading, trigger: 'blur' }],
          },
          btnList: [],
          fieldList: [],
        },
      };
    },
    computed: {
      dialogTitle() {
        return this.updateRow.type === 'create' ? '新增抄表' : '抄表读数修改';
      },
    },
    async created() {
      sendThis(this);
      this.form = { ...this.form, ...this.updateRow };
      this.listTypeInfo.buildingsList = await this.getSelectData({
        apiName: 'buildingsList',
        params: { projectId: this.form.projectId },
        keepRest: true,
      });
      if (this.form.buildingId) await this.getSpaceList();
      if (this.form.buildingId && this.form.chargeObjectId) await this.getFeeList();
      const disabledArr = ['buildingId', 'chargeObjectId', 'productId', 'receivableMonth'];
      this.formData.fieldList =
        this.form.source !== 'import'
          ? [
              ...FIELD_LIST.map((item) => {
                return this.updateRow.type === 'create' && disabledArr.includes(item.value)
                  ? {
                      ...item,
                      el: {
                        ...item.el,
                        disabled: false,
                      },
                    }
                  : item;
              }),
              {
                label: '金额',
                value: 'amount',
                type: 'input',
                el: {
                  disabled: true,
                },
              },
              {
                label: '应收金额',
                value: 'receivableAmount',
                type: 'inputNumber',
                el: {
                  precision: 2,
                  controls: false,
                  min: 0,
                  placeholder: '请输入应收金额',
                  disabled: true,
                },
              },
            ]
          : FIELD_LIST;
    },
    methods: {
      ...mapActions('updates', ['updateData']),
      ...mapActions('saves', ['saveData']),
      ...mapActions('selects', ['getSelectData']),

      async getFeeList() {
        this.listTypeInfo.feeList = await this.getSelectData({
          apiName: 'relationRoomFeeList',
          params: {
            projectId: this.form.projectId,
            buildingId: this.form.buildingId,
            roomNo: this.listTypeInfo.spaceList[this.form.chargeObjectId]?.name,
          },
          alias: { label: 'name', value: 'id' },
          keepRest: true,
        });
      },
      async getSpaceList() {
        this.listTypeInfo.spaceList = await this.getSelectData({
          apiName: 'spaceList',
          params: { projectId: this.form.projectId, buildingId: this.form.buildingId },
          alias: { label: 'fullName', value: 'sourceId' },
          keepRest: true,
        });
      },

      async handleEvent(ev, val) {
        switch (ev) {
          case 'buildingId':
          case 'chargeObjectId':
          case 'productId':
          case 'receivableMonth':
            switch (ev) {
              case 'buildingId':
                this.form.chargeObjectId = '';
                this.form.productId = '';
                if (val) {
                  this.getSpaceList();
                } else {
                  this.listTypeInfo.spaceList = [];
                  this.listTypeInfo.feeList = [];
                }
                break;
              case 'chargeObjectId':
                this.form.productId = '';
                if (val) {
                  this.form.chargeObjectType = this.listTypeInfo.spaceList[val]?.type;
                  this.getFeeList();
                } else {
                  this.listTypeInfo.feeList = [];
                }
                break;
              case 'productId':
                this.form.costWarnThreshold = this.listTypeInfo.feeList[val]?.costWarnThreshold;
                this.form.magnification = this.listTypeInfo.feeList[val]?.magnification;
                break;
              default:
                break;
            }
            this.form.priorPeriodReading = await getPriorPeriodReading({
              ...this.form,
              readingStatus: '4',
            });
            if (this.form.priorPeriodReading === undefined) {
              this.form.currentPeriodReading = undefined;
              this.form.amount = '';
              this.form.receivableAmount = undefined;
            }
            break;
          case 'priorPeriodReading':
          case 'currentPeriodReading':
            // 计算金额
            this.form.currentPeriodUsage = this.Big(this.form.currentPeriodReading)
              .minus(this.form.priorPeriodReading)
              .toNumber();
            this.form.amount = await calProductAmount(this.form);
            this.form.receivableAmount = this.form.amount;
            break;
          default:
            break;
        }
      },
      // 处理表单点击事件
      handleClick(evName) {
        switch (evName) {
          case 'save':
            if (this.form.priorPeriodReading > this.form.currentPeriodReading) {
              return this.$message.error('本期读数要大于上期读数!');
            }
            this.formData.ref.validate(async (valid) => {
              if (valid) {
                const paramsForm = {
                  ...this.form,
                  receivableAmount: null,
                };
                const { costWarnThreshold, priorPeriodReading, currentPeriodReading, magnification } = this.form;
                const overCostNum = this.Big(currentPeriodReading).minus(priorPeriodReading).minus(costWarnThreshold).toNumber();
                if (this.form.source === 'import') {
                  this.form.currentPeriodUsage = this.Big(currentPeriodReading)
                    .minus(priorPeriodReading)
                    .times(magnification)
                    .toNumber();
                  isOverCost(overCostNum, costWarnThreshold, () => this.$emit('save', this.form));
                } else {
                  switch (this.updateRow.type) {
                    case 'create':
                      isOverCost(overCostNum, costWarnThreshold, () => this.saveData({ params: { dataItemList: [paramsForm] } }));
                      break;
                    case 'edit':
                      isOverCost(overCostNum, costWarnThreshold, () =>
                        this.updateData({ params: { dataItemList: [paramsForm] } })
                      );
                      break;
                    default:
                      break;
                  }
                }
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
