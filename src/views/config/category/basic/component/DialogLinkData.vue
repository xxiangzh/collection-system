<template>
  <div>
    <el-dialog :title="dialogData.title" lock-scroll class="normal-dialog" :visible.sync="dialogData.show" width="1200px">
      <div class="title-name">收费项：{{ this.dialogData.data.name }}</div>
      <search-form
        @update="
          searchParams = $event;
          getTableList();
        "
      ></search-form>
      <div class="operate-button">
        <el-button type="primary" :disabled="selectRows.length === 0" @click="handleClick('startTime')">开始时间设置</el-button>
        <el-button type="primary" :disabled="selectRows.length === 0" @click="handleClick('endTime')">结束时间设置</el-button>
        <el-button :disabled="selectRows.length === 0" @click="handleClick('cancelLink')">解除关联</el-button>
      </div>
      <VxeTableTemplate
        ref="linkObjectTable"
        :table-data="tableData"
        :tableColumns="columns"
        :is-loading="isLoading"
        :pad="15"
        :maxHeight="580"
        :isShowPager="false"
        row-key="id"
        :row-config="{ useKey: true, keyField: 'id' }"
        :checkbox-config="{ checkField: '_isCheck', checkMethod: ({ row }) => dialogData.data.state !== 0 }"
        @selectionChange="(rows) => (selectRows = rows)"
      />
      <span slot="footer" class="dialog-footer">
        <el-button type="primary" @click="handleClick('save')" :disabled="selectRows.length === 0" :loading="loading"
          >保存</el-button
        >
        <el-button @click="handleClick('cancel')">取消</el-button>
      </span>
    </el-dialog>

    <el-dialog
      :title="multiDialogData.title"
      lock-scroll
      class="normal-dialog"
      :visible.sync="multiDialogData.show"
      top="200px"
      width="380px"
    >
      <elm-form
        :ref-obj.sync="formData.ref"
        :data="formData.data"
        :field-list="formData.fieldList"
        :rules="formData.rules"
        :btnList="formData.btnList"
        label-width="70px"
      />
      <span slot="footer" class="dialog-footer">
        <el-button type="primary" @click="handleClick('multiSave')">提交</el-button>
        <el-button @click="handleClick('multiCancel')">取消</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script lang="jsx">
  import Api from '../service/api';
  import SearchForm from './DialogLinkDataSearchForm.vue';

  export default {
    name: 'DialogForm',
    components: { SearchForm },
    props: ['dialogData'],
    data() {
      return {
        tableData: [],
        isLoading: false,
        loading: false,
        selectRows: [],
        columns: [
          {
            type: 'checkbox',
            width: 50,
          },
          {
            title: '客户名称',
            field: 'customerName',
          },
          {
            title: '计费对象类型',
            field: 'chargeObjectTypeText',
          },
          {
            title: '计费对象',
            field: 'chargeObjectName',
          },
          {
            title: '关联类型',
            field: 'relationTypeText',
          },
          {
            title: '关联时间',
            field: 'relTime',
          },
          {
            title: '开始时间',
            field: 'effectStartDate',
            type: 'date',
            el: {
              valueFormat: 'yyyy-MM-dd',
              disabled: this.dialogData.data.state === 0,
            },
          },
          {
            title: '结束时间',
            field: 'effectEndDate',
            type: 'date',
            el: {
              valueFormat: 'yyyy-MM-dd',
              disabled: this.dialogData.data.state === 0,
            },
          },
        ],
        // 批量操作弹窗
        multiDialogData: {
          title: '',
          type: '',
          show: false,
        },
        formData: {
          ref: null,
          data: {
            startTime: null,
            endTime: null,
          },
          rules: {},
          btnList: [],
          fieldList: [
            {
              label: '开始时间',
              value: 'startTime',
              type: 'date',
              show: true,
              el: {
                clearable: false,
                'value-format': 'yyyy-MM-dd',
              },
            },
            {
              label: '结束时间',
              value: 'endTime',
              type: 'date',
              show: true,
              el: {
                clearable: false,
                'value-format': 'yyyy-MM-dd',
              },
            },
          ],
        },
        searchParams: {},
      };
    },
    created() {
      this.$nextTick(async () => {
        this.getTableList();
      });
    },
    methods: {
      async getTableList() {
        try {
          this.isLoading = true;
          const { data: tableData } = await Api.baseApi({ id: this.dialogData?.data?.id, ...this.searchParams }, 'relInfo');
          this.tableData = tableData;
        } finally {
          this.isLoading = false;
        }
      },
      async handleClick(evName) {
        switch (evName) {
          case 'startTime':
          case 'endTime':
            const _obj = {
              startTime: { title: '开始时间设置' },
              endTime: { title: '结束时间设置' },
            };
            this.multiDialogData = {
              show: true,
              title: _obj[evName].title,
              type: evName,
            };
            this.$findItem(this.formData.fieldList, 'startTime').show = evName === 'startTime';
            this.$findItem(this.formData.fieldList, 'endTime').show = evName === 'endTime';
            break;
          case 'multiCancel':
            this.multiDialogData.show = false;
            this.formData.ref.resetFields();
            break;
          case 'multiSave':
            const selectIds = this.selectRows.map((i) => i.id);
            this.tableData.forEach((item) => {
              if (selectIds.includes(item.id)) {
                item.effectStartDate =
                  this.multiDialogData.type === 'startTime' ? this.formData.data.startTime : item.effectStartDate;
                item.effectEndDate = this.multiDialogData.type === 'endTime' ? this.formData.data.endTime : item.effectEndDate;
              }
            });
            this.$message.success('批量修改成功');
            this.handleClick('multiCancel');
            break;
          case 'cancelLink':
            this.$confirm(`确定解除关联`, '解除关联', {
              confirmButtonText: '确定',
              cancelButtonText: '取消',
              customClass: 'danger-msg',
              center: true,
              roundButton: true,
              dangerouslyUseHTMLString: true,
              beforeClose: async (act, instance, done) => {
                try {
                  if (act === 'confirm') {
                    instance.confirmButtonLoading = true;
                    await Api.baseApi(
                      {
                        chargeObjects: this.selectRows,
                        productIds: [this.dialogData.data.productId],
                        projectId: this.dialogData.data.projectId,
                      },
                      'multiCancel'
                    );
                    this.$message.success('操作成功');
                    await this.getTableList();
                  }
                  done();
                  instance.confirmButtonLoading = false;
                } catch (error) {
                  console.log(error);
                  instance.confirmButtonLoading = false;
                }
              },
            });
            break;
          case 'save':
            try {
              this.loading = true;
              await Api.baseApi(
                this.selectRows.map((item) => ({
                  relationId: item.id,
                  effectStartDate: item.effectStartDate,
                  effectEndDate: item.effectEndDate,
                })),
                'relationManage'
              );
              this.$message.success('操作成功');
              this.$emit('input', false);
              await this.$store.dispatch(`table/getTableData`);
            } finally {
              this.loading = false;
            }
            break;
          case 'cancel':
            this.$emit('input', false);
            break;
          default:
            break;
        }
      },
    },
  };
</script>

<style lang="scss" scoped>
  .title-name {
    font-size: 16px;
    font-weight: bolder;
    color: $--color-text-primary;
    margin-bottom: 20px;
  }
</style>
