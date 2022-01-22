<template>
  <div>
    <div class="operate-button">
      <el-button type="primary" @click="addOne" :disabled="$route.meta.typeName === 'detail' || formData.data.disabledAddOne"
        >追加一期</el-button
      >
      <el-button
        @click="delLastOne"
        :disabled="$route.meta.typeName === 'detail' || (formData.data.previews && formData.data.previews.length === 0)"
        >删除最后一期</el-button
      >
      <el-button
        @click="deleteByContractId"
        :disabled="$route.meta.typeName === 'detail' || (formData.data.previews && formData.data.previews.length === 0)"
        >删除全部未生效</el-button
      >
    </div>
    <el-form ref="formData" :model="formData">
      <elm-table
        border
        :columns="columns"
        :data="formData.data.previews"
        :highlight-current-row="true"
        cell-class-name="noMarginBottom"
        show-summary
        :summary-method="
          (param) => getSummaries(param, ['receivableAmount', 'adjustAmount', 'adjustedReceivableAmount', 'realPaidAmount'])
        "
      />
    </el-form>
  </div>
</template>

<script lang="jsx">
  import { formatTime, getMonthDays, getSummaries, numberToFixed, formatDecimal } from '@/utils/util';
  import { isNum } from '@/utils/validate';
  import Api from '../service/api';

  export default {
    // 费用清单
    props: {
      formData: {
        default: {},
      },
    },
    data() {
      return {
        columns: [
          {
            label: '期号',
            prop: 'issueNo',
            width: 50,
          },
          {
            label: '起始日期',
            prop: 'startDate',
            render: (h, { row, column }) => <div>{formatTime(row[column.property], '{y}-{m}-{d}')}</div>,
          },
          {
            label: '结束日期',
            prop: 'endDate',
            render: (h, { row, column }) => <div>{formatTime(row[column.property], '{y}-{m}-{d}')}</div>,
          },
          {
            label: '应缴金额',
            prop: 'receivableAmount',
            render: (h, { row, column }) => {
              // if (row.type === 'edit') {
              //   return (
              //     <el-form-item prop={column.property}>
              //       <el-input
              //         type="number"
              //         value={row[column.property]}
              //         onInput={(val) => {
              //           this.$set(row, column.property, val);
              //           this.$set(
              //             row,
              //             'adjustedReceivableAmount',
              //             (val ? parseFloat(val) : 0) + (row.adjustAmount ? parseFloat(row.adjustAmount) : 0)
              //           );
              //         }}
              //       />
              //     </el-form-item>
              //   );
              // } else {
              return <div>{numberToFixed(row[column.property], 2)}</div>;
              // }
            },
          },
          {
            label: '调整值',
            prop: 'adjustAmount',
            render: (h, { row, column }) => {
              if (!row.realPayDate && this.$route.meta.typeName !== 'detail') {
                return (
                  <el-form-item prop={column.property}>
                    <el-input
                      type="text"
                      value={row[column.property]}
                      onBlur={(e) =>
                        this.$set(
                          row,
                          column.property,
                          numberToFixed(!e.target.value || Number(e.target.value) === 0 ? 0.0 : e.target.value, 2)
                        )
                      }
                      onInput={(val) => {
                        if (
                          (isNum(val) && parseFloat(val) < 100000000 && parseFloat(val) > -100000000) ||
                          val === '' ||
                          val === '-'
                        ) {
                          let VALUE = val;
                          // 当调整值 + 应缴 小于0， 调整值设为0
                          if (parseFloat(val) + parseFloat(row.receivableAmount) < 0) {
                            VALUE = 0 - row.receivableAmount;
                          } else if (isNum(val)) {
                            VALUE = val === '-' ? val : formatDecimal(val, 2, '+-');
                          }
                          this.$set(row, column.property, VALUE);
                          if (VALUE !== '-') {
                            this.$set(
                              row,
                              'adjustedReceivableAmount',
                              numberToFixed(
                                (VALUE ? parseFloat(VALUE) : 0) + (row.receivableAmount ? parseFloat(row.receivableAmount) : 0),
                                2
                              )
                            );
                          }
                        }
                      }}
                    />
                  </el-form-item>
                );
              } else {
                return <div>{row[column.property]}</div>;
              }
            },
          },
          {
            label: '实际应缴',
            prop: 'adjustedReceivableAmount',
            render: (h, { row, column }) => <div>{numberToFixed(row[column.property], 2)}</div>,
          },
          {
            label: '实际交款日',
            prop: 'realPayDate',
          },
          {
            label: '实缴金额',
            prop: 'realPaidAmount',
          },
        ],
      };
    },
    methods: {
      getSummaries,
      addOne() {
        if (this.formData.data.previews.length === 0) {
          const nextObj = {
            // type: 'edit',
            adjustAmount: 0,
            issueNo: 1,
            startDate: this.formData.data.startDate,
            endDate: formatTime(
              new Date(
                new Date(this.formData.data.startDate).getFullYear(),
                new Date(this.formData.data.startDate).getMonth() + 1,
                0
              )
            ),
          };
          const finalAmount = this.countAmount(nextObj.startDate, nextObj.endDate);
          nextObj.receivableAmount = numberToFixed(finalAmount, 2);
          nextObj.adjustedReceivableAmount = numberToFixed(finalAmount, 2);
          this.$set(this.formData.data, 'previews', [...this.formData.data.previews, nextObj]);
        } else {
          let lastObj = this.formData.data.previews[this.formData.data.previews.length - 1];
          lastObj = {
            ...lastObj,
            startDate: new Date(lastObj.startDate),
            endDate: new Date(lastObj.endDate),
          };
          const nextObj = {
            // type: 'edit',
            adjustAmount: 0,
            issueNo: parseInt(lastObj.issueNo, 10) + 1,
            // 追加起始日期
            startDate: formatTime(new Date(lastObj.startDate.getFullYear(), lastObj.startDate.getMonth() + 1, 1)),
            // 追加结束日期
            endDate: this.isOverEndDate(new Date(lastObj.endDate.getFullYear(), lastObj.endDate.getMonth() + 2, 0))
              ? this.formData.data.endDate
              : formatTime(new Date(lastObj.endDate.getFullYear(), lastObj.endDate.getMonth() + 2, 0)),
          };

          const finalAmount = this.countAmount(nextObj.startDate, nextObj.endDate);
          nextObj.receivableAmount = numberToFixed(finalAmount, 2);
          nextObj.adjustedReceivableAmount = numberToFixed(finalAmount, 2);
          this.$set(this.formData.data, 'previews', [...this.formData.data.previews, nextObj]);
          this.$set(this.formData.data, 'disabledAddOne', this.isOverEndDate(nextObj.endDate));
        }
      },
      async deleteByContractId() {
        try {
          await Api.baseApi({ id: this.$route.params.id }, 'deleteByContractId');
          this.$set(
            this.formData.data,
            'previews',
            this.formData.data.previews.filter((item) => item.realPayDate)
          );
          this.$set(this.formData.data, 'disabledAddOne', this.formData.data.previews.length !== 0);
        } catch (error) {
          console.log(error);
        }
      },
      async delLastOne() {
        const lastObj = this.formData.data.previews[this.formData.data.previews.length - 1];
        if (!lastObj.realPayDate) {
          // if (lastObj.type !== 'edit') {
          await Api.baseApi({ id: lastObj.issueNo }, 'deleteByPreviewId');
          // }
          const preArr = this.formData.data.previews;
          preArr.pop();
          this.$set(this.formData.data, 'previews', preArr);
          this.$set(
            this.formData.data,
            'disabledAddOne',
            preArr.length > 0 ? this.isOverEndDate(preArr[preArr.length - 1].endDate) : false
          );
        }
      },
      isOverEndDate(date) {
        return !(new Date(date).getTime() < new Date(this.formData.data.endDate).getTime());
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
  };
</script>

<style lang="scss" scoped>
  ::v-deep .noMarginBottom .el-form-item {
    margin-bottom: 0;
  }
</style>
