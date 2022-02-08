<template>
  <div>
    <div class="operate-button">
      <el-tooltip content="请先选择物业项目" placement="top" :disabled="!!formData.data.projectId">
        <div class="el-button" style="padding: 0; border: 0">
          <el-button
            :disabled="$route.meta.typeName === 'detail' || !formData.data.projectId"
            type="primary"
            @click="dialogShow = true"
            >+ 添加子项</el-button
          >
        </div>
      </el-tooltip>
      <el-button :disabled="selectArr.length === 0" @click="del">删除</el-button>
    </div>
    <el-form :ref="formData.ref.ContractDetailMessage" :model="formData.data">
      <elm-table
        border
        :columns="columns"
        :data="formData.data.items"
        :highlight-current-row="true"
        @selection-change="(val) => (selectArr = val)"
        cell-class-name="noMarginBottom"
      />
    </el-form>
    <add-child v-if="dialogShow" v-model="dialogShow" @action="handleAddChild" :projectId="formData.data.projectId" />
  </div>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  import { diffDate, isEmpty, getMonthDays, numberToFixed, formatDecimal } from '@/utils/util';
  import { isNum } from '@/utils/validate';
  import AddChild from './component/AddChild.vue';
  import Api from '../../service/api';

  export default {
    // 合同详细信息
    components: {
      AddChild,
    },
    props: {
      formData: {
        default: {},
      },
    },
    data() {
      return {
        dialogShow: false,
        selectArr: [],
        feeList: [],
        columns: [
          {
            type: 'selection',
            selectable: () => (this.$route.meta.typeName === 'detail' ? false : true),
          },
          {
            label: '序号',
            type: 'index',
            width: 50,
          },
          {
            label: '物业信息',
            prop: 'spaceFullName',
          },
          {
            label: '收费项目',
            prop: 'feeProductId',
            render: (h, { $index, row, column }) => {
              return (
                <el-form-item
                  prop={`items.${$index}.${column.property}`}
                  rules={{ required: true, message: `${column.label}不能为空` }}
                >
                  <el-select
                    disabled={this.$route.meta.typeName === 'detail'}
                    type="text"
                    value={row[column.property]}
                    placeholder="请选择收费项目"
                    filterable={true}
                    clearable={true}
                    onInput={(val) => {
                      this.$set(row, column.property, val);
                    }}
                  >
                    {Object.values(this.feeList).map(({ label, value }) => {
                      return <el-option key={value} label={label} value={value}></el-option>;
                    })}
                  </el-select>
                </el-form-item>
              );
            },
            renderHeader: (h, { column }) => {
              return (
                <div>
                  <span style="color: red">* </span>
                  <span>{column.label}</span>
                </div>
              );
            },
          },
          {
            label: '起租日期',
            width: 300,
            prop: 'startDate',
            render: (h, { $index, row, column }) => {
              return (
                <el-form-item
                  prop={`items.${$index}.${column.property}`}
                  rules={{ required: true, message: `${column.label}不能为空` }}
                >
                  <el-date-picker
                    disabled={this.$route.meta.typeName === 'detail'}
                    value={row[column.property]}
                    type="date"
                    placeholder="请选择起租日期"
                    valueFormat="yyyy-MM-dd HH:mm:ss"
                    onInput={(val) => {
                      this.$set(row, column.property, val);
                      this.$set(row, 'termStr', val && row.endDate ? diffDate(val, row.endDate).str : '');
                      this.$set(row, 'term', val && row.endDate ? this.getDays(val, row.endDate) : 0);
                      this.$set(
                        row,
                        'totalPrice',
                        val && row.endDate && !isEmpty(row.price)
                          ? numberToFixed(row.price * this.getPriceMonth(val, row.endDate), 2)
                          : 0
                      );
                      this.$route.meta.typeName !== 'add' && this.updateFee();
                    }}
                    picker-options={{
                      disabledDate: (time) => {
                        return (
                          time.getTime() < new Date(this.formData.data.startDate).getTime() ||
                          (row.endDate && time.getTime() > new Date(row.endDate).getTime())
                        );
                      },
                    }}
                  />
                </el-form-item>
              );
            },
            renderHeader: (h, { column }) => {
              return (
                <div>
                  <span style="color: red">* </span>
                  <span>{column.label}</span>
                </div>
              );
            },
          },
          {
            label: '到租日期',
            width: 300,
            prop: 'endDate',
            render: (h, { $index, row, column }) => {
              return (
                <el-form-item
                  prop={`items.${$index}.${column.property}`}
                  rules={{ required: true, message: `${column.label}不能为空` }}
                >
                  <el-date-picker
                    disabled={this.$route.meta.typeName === 'detail'}
                    value={row[column.property]}
                    type="date"
                    placeholder="请选择到租日期"
                    valueFormat="yyyy-MM-dd HH:mm:ss"
                    onInput={(val) => {
                      this.$set(row, column.property, val);
                      this.$set(row, 'termStr', val && row.startDate ? diffDate(row.startDate, val).str : '');
                      this.$set(row, 'term', val && row.startDate ? this.getDays(row.startDate, val) : 0);
                      this.$set(
                        row,
                        'totalPrice',
                        val && row.startDate && !isEmpty(row.price)
                          ? numberToFixed(row.price * this.getPriceMonth(row.startDate, val), 2)
                          : 0
                      );
                      this.$route.meta.typeName !== 'add' && this.updateFee();
                    }}
                    picker-options={{
                      disabledDate: (time) => {
                        return (
                          time.getTime() > new Date(this.formData.data.endDate).getTime() ||
                          (row.startDate && time.getTime() < new Date(row.startDate).getTime())
                        );
                      },
                    }}
                  />
                </el-form-item>
              );
            },
            renderHeader: (h, { column }) => {
              return (
                <div>
                  <span style="color: red">* </span>
                  <span>{column.label}</span>
                </div>
              );
            },
          },
          {
            label: '租期',
            prop: 'termStr',
          },
          {
            label: '租金单价',
            prop: 'price',
            render: (h, { $index, row, column }) => {
              return (
                <el-form-item
                  prop={`items.${$index}.${column.property}`}
                  rules={{ required: true, message: `${column.label}不能为空` }}
                >
                  <el-input
                    disabled={this.$route.meta.typeName === 'detail'}
                    type="text"
                    value={row[column.property]}
                    placeholder="请输入租金单价"
                    onBlur={(e) =>
                      this.$set(
                        row,
                        column.property,
                        numberToFixed(
                          !e.target.value ? e.target.value : Number(e.target.value) === 0 ? 0 : parseFloat(e.target.value),
                          2
                        )
                      )
                    }
                    onInput={(val) => {
                      if ((isNum(val) && parseFloat(val) < 100000000) || val === '') {
                        const matchVal = formatDecimal(val, 2, '+');
                        this.$set(row, column.property, matchVal);
                        this.$set(
                          row,
                          'totalPrice',
                          row.startDate && row.endDate && matchVal && matchVal !== '-'
                            ? numberToFixed(matchVal * this.getPriceMonth(row.startDate, row.endDate), 2)
                            : 0
                        );
                        this.$route.meta.typeName !== 'add' && this.updateFee();
                      }
                    }}
                  />
                </el-form-item>
              );
            },
            renderHeader: (h, { column }) => {
              return (
                <div>
                  <span style="color: red">* </span>
                  <span>{column.label}</span>
                </div>
              );
            },
          },
          {
            label: '租金总价',
            prop: 'totalPrice',
            render: (h, { $index, row, column }) => {
              return (
                <el-form-item
                  prop={`items.${$index}.${column.property}`}
                  rules={{ required: true, message: `${column.label}不能为空` }}
                >
                  <el-input
                    disabled={this.$route.meta.typeName === 'detail'}
                    type="text"
                    value={row[column.property]}
                    placeholder="请输入租金总价"
                    onBlur={(e) =>
                      this.$set(
                        row,
                        column.property,
                        numberToFixed(
                          !e.target.value ? e.target.value : Number(e.target.value) === 0 ? 0 : parseFloat(e.target.value),
                          2
                        )
                      )
                    }
                    onInput={(val) => {
                      if (
                        (isNum(val) && parseFloat(val) < 100000000 * this.getPriceMonth(row.startDate, row.endDate)) ||
                        val === ''
                      ) {
                        const matchVal = formatDecimal(val, 2, '+');
                        this.$set(row, column.property, matchVal);
                      }
                    }}
                  />
                </el-form-item>
              );
            },
            renderHeader: (h, { column }) => {
              return (
                <div>
                  <span style="color: red">* </span>
                  <span>{column.label}</span>
                </div>
              );
            },
          },
        ],
      };
    },
    watch: {
      'formData.data.projectId': {
        async handler(id) {
          this.feeList = await this.getSelectData({
            apiName: 'feeList',
            params: { projectId: id, feeRuleId: 3, orderBuzCode: '02' },
          });
        },
      },
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
      handleAddChild(val) {
        if (!this.formData.data.items) this.$set(this.formData.data, 'items', []);
        this.$set(this.formData.data, 'items', [
          ...this.formData.data.items,
          ...val.map((i, index) => {
            return {
              ...i,
              startDate: this.formData.data.startDate,
              endDate: this.formData.data.endDate,
              termStr: diffDate(this.formData.data.startDate, this.formData.data.endDate).str,
              term: this.getDays(this.formData.data.startDate, this.formData.data.endDate),
              uIndex: this.formData.data.items[this.formData.data.items.length - 1]
                ? this.formData.data.items[this.formData.data.items.length - 1].uIndex + index + 1
                : index,
            };
          }),
        ]);
      },
      async del() {
        const arr = this.formData.data.items.filter((item) => !new Set(this.selectArr.map((i) => i.uIndex)).has(item.uIndex));
        await Api.baseApi(
          this.selectArr.map((item) => item.id),
          'deleteItemId'
        );
        this.$set(this.formData.data, 'items', arr);
        this.$route.meta.typeName !== 'add' && this.updateFee();
        this.$forceUpdate();
      },
      getDays(startDate, endDate) {
        const times = new Date(endDate).getTime() - new Date(startDate).getTime();
        return parseInt(times / (1000 * 60 * 60 * 24), 10) + 1;
      },
      getPriceMonth(startDate, endDate) {
        const sDate = new Date(startDate);
        const eDate = new Date(endDate);
        const start = {
          y: sDate.getFullYear(),
          m: sDate.getMonth() + 1,
          d: sDate.getDate(),
        };
        const end = {
          y: eDate.getFullYear(),
          m: eDate.getMonth() + 1,
          d: eDate.getDate(),
        };
        if (start.y === end.y && start.m === end.m) {
          const MonthDays = getMonthDays(end.y, end.m);
          return (end.d - start.d + 1) / MonthDays;
        } else {
          const WHOLE_MONTH_COUNT = (end.y - start.y) * 12 + end.m - start.m - 1;
          const sMonthDays = getMonthDays(start.y, start.m);
          const eMonthDays = getMonthDays(end.y, end.m);
          const LAST_DAYS = (sMonthDays - start.d + 1) / sMonthDays + end.d / eMonthDays;
          return WHOLE_MONTH_COUNT + LAST_DAYS;
        }
      },
      updateFee() {
        const previews = this.formData.data.previews.map((item) => {
          const finalAmount = this.countAmount(item.startDate, item.endDate);
          return {
            ...item,
            receivableAmount: numberToFixed(finalAmount, 2),
            adjustAmount:
              parseFloat(item.adjustAmount) + parseFloat(finalAmount) < 0 ? 0 - parseFloat(finalAmount) : item.adjustAmount,
            adjustedReceivableAmount:
              parseFloat(item.adjustAmount) + parseFloat(finalAmount) < 0
                ? 0
                : numberToFixed(parseFloat(finalAmount) + parseFloat(item.adjustAmount), 2),
          };
        });
        this.$set(this.formData.data, 'previews', previews);
      },
      countAmount(startDate, endDate) {
        let receivableAmount = 0;
        this.formData.data.items.forEach((item) => {
          const eDate = new Date(item.endDate);
          const sDate = new Date(item.startDate);
          if (!(new Date(startDate).getTime() > eDate.getTime())) {
            const countEndDate = new Date(endDate).getTime() > eDate.getTime() ? eDate : new Date(endDate);
            const countStartDate = new Date(startDate).getTime() > sDate.getTime() ? new Date(startDate) : sDate;
            const COUNTS =
              (countEndDate.getDate() - countStartDate.getDate() + 1) /
              getMonthDays(countEndDate.getFullYear(), countEndDate.getMonth() + 1);
            receivableAmount += item.price ? COUNTS * item.price : 0;
          }
        });
        return receivableAmount;
      },
    },
    async mounted() {
      this.$set(this.formData.ref, 'ContractDetailMessage', this.$refs[this.formData.ref.ContractDetailMessage]);
      if (this.formData.data.projectId) {
        this.feeList = await this.getSelectData({ apiName: 'feeList', params: { id: this.form.data.projectId, feeRuleId: 3 } });
      }
    },
  };
</script>
<style lang="scss" scoped>
  ::v-deep .noMarginBottom .cell {
    .el-form-item {
      margin-bottom: 0;
    }
    .el-form-item.is-error {
      margin-bottom: 18px;
    }
  }
</style>
