<template>
  <div>
    <div class="operate-button">
      <el-button type="primary" @click="addOne" :disabled="$route.meta.typeName === 'detail'">追加一期</el-button>
      <el-button @click="delLastOne" :disabled="$route.meta.typeName === 'detail'">删除最后一期</el-button>
      <el-button @click="deleteByContractId" :disabled="$route.meta.typeName === 'detail'">删除全部未生效</el-button>
    </div>
    <el-form ref="formData" :model="formData">
      <elm-table
        border
        :columns="columns"
        :data="formData.data.previews"
        :highlight-current-row="true"
        cell-class-name="noMarginBottom"
      />
    </el-form>
  </div>
</template>

<script lang="jsx">
  import { formatTime } from '@/utils/util';
  import Api from '../service/api';

  export default {
    // 合同详细信息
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
              if (row.type === 'edit') {
                return (
                  <el-form-item prop={column.property}>
                    <el-input
                      type="number"
                      value={row[column.property]}
                      onInput={(val) => {
                        this.$set(row, column.property, val);
                        this.$set(
                          row,
                          'adjustedReceivableAmount',
                          (val ? parseFloat(val) : 0) + (row.adjustAmount ? parseFloat(row.adjustAmount) : 0)
                        );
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
            label: '调整值',
            prop: 'adjustAmount',
            render: (h, { row, column }) => {
              if (!row.realPayDate && this.$route.meta.typeName !== 'detail') {
                return (
                  <el-form-item prop={column.property}>
                    <el-input
                      type="number"
                      value={row[column.property]}
                      onInput={(val) => {
                        this.$set(row, column.property, val);
                        this.$set(
                          row,
                          'adjustedReceivableAmount',
                          (val ? parseFloat(val) : 0) + (row.receivableAmount ? parseFloat(row.receivableAmount) : 0)
                        );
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
      addOne() {
        if (this.formData.data.previews.length === 0) {
          this.$set(this.formData.data, 'previews', [
            ...this.formData.data.previews,
            {
              type: 'edit',
              issueNo: 1,
              startDate: this.formData.data.startDate,
              endDate: formatTime(
                new Date(
                  new Date(this.formData.data.startDate).getFullYear(),
                  new Date(this.formData.data.startDate).getMonth() + 1,
                  0
                )
              ),
            },
          ]);
        } else {
          let lastObj = this.formData.data.previews[this.formData.data.previews.length - 1];
          lastObj = {
            ...lastObj,
            startDate: new Date(lastObj.startDate),
            endDate: new Date(lastObj.endDate),
          };
          this.$set(this.formData.data, 'previews', [
            ...this.formData.data.previews,
            {
              type: 'edit',
              issueNo: parseInt(lastObj.issueNo, 10) + 1,
              startDate: formatTime(new Date(lastObj.startDate.getFullYear(), lastObj.startDate.getMonth() + 1, 1)),
              endDate: formatTime(new Date(lastObj.endDate.getFullYear(), lastObj.endDate.getMonth() + 2, 0)),
            },
          ]);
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
        } catch (error) {
          console.log(error);
        }
      },
      async delLastOne() {
        const lastObj = this.formData.data.previews[this.formData.data.previews.length - 1];
        if (!lastObj.realPayDate) {
          if (lastObj.type !== 'edit') {
            await Api.baseApi({ id: lastObj.issueNo }, 'deleteByPreviewId');
          }
          const preArr = this.formData.data.previews;
          preArr.pop();
          this.$set(this.formData.data, 'previews', preArr);
        }
      },
    },
  };
</script>

<style lang="scss" scoped>
  ::v-deep .noMarginBottom .el-form-item {
    margin-bottom: 0;
  }
</style>
