<template>
  <el-dialog :title="title" lock-scroll class="normal-dialog" :visible.sync="shareNumVisible" @close="$emit('input', false)">
    <el-button class="mb-20" @click="handleExport">导出</el-button>
    <div class="dialog-header">
      <span class="dialog-header-title"> {{ updateRow.projectName }} </span>
      <!-- 分摊总额：<span class="dialog-header-num">{{ shareAmount }}</span> 元 |  -->
      <span class="dialog-header-account">
        分摊总户数：<span class="dialog-header-num">{{ shareCount }}</span>
        户
      </span>
    </div>
    <VxeTableTemplate
      :table-data="tableData"
      :tableColumns="columns"
      :is-loading="false"
      :pad="15"
      :maxHeight="528"
      :isShowPager="false"
      row-key="id"
    />
    <!-- <elm-table
      border
      @pageChange="getTableList"
      :columns="columns"
      :data="tableData"
      :total="total"
      :listQuery.sync="params"
      max-height="500"
      :queryParams="GLOBAL.queryField"
      :highlight-current-row="false"
    /> -->
    <span slot="footer" v-if="isOperate">
      <el-button type="primary" @click="handleClick('save')" v-preventReClick>生成应收</el-button>
      <el-button @click="handleClick('cancel')">取消</el-button>
    </span>
  </el-dialog>
</template>

<script>
  import { mapActions } from 'vuex';
  import { Loading } from 'element-ui';
  import { useProject } from '@/hooks/event/useProject';
  // import { QUERY_DATA } from '@/store/Enums';
  import { COLUMNS_DIALOG, COLUMNS_PROJECT } from '../constant/columns';
  import { getTableData } from '../service/interactors';
  import Api from '../service/api';

  export default {
    name: 'DialogForm',
    props: {
      updateRow: {
        type: Object,
        default: () => ({
          projectName: '',
        }),
      },
    },
    computed: {
      isOperate() {
        return this.updateRow.pageType === 'createdReceivable';
      },
      title() {
        return this.isOperate ? '生成应收' : '分摊对象';
      },
    },
    watch: {
      'updateRow.shareRuleType': {
        handler(val) {
          let columns;
          if (val === 'METER_USAGE') {
            // 指定项目用量
            columns = COLUMNS_PROJECT;
          } else {
            columns = COLUMNS_DIALOG;
          }
          // vxe-table 用 title 和 field
          this.columns = columns.map((column) => ({
            ...column,
            title: column.label,
            field: column.prop,
          }));
        },
        immediate: true,
      },
    },
    mounted() {
      this.getTableList();
    },
    data() {
      return {
        shareNumVisible: true,
        tableData: [],
        total: 0,
        params: {
          pageNo: 1,
          pageSize: 10000, // 分摊比例后端是根据所查条目计算的，当超过一页时会显示错误，前端先传 10000 不分页
        },
        amount: 0,
        columns: [],
        shareAmount: 0,
        shareCount: 0,
      };
    },
    methods: {
      ...mapActions('upload', ['exportFile']),
      async getTableList() {
        const params = {
          ...this.params,
          shareMonthId: this.updateRow?.shareMonthId,
          projectId: useProject().projectId,
        };
        this.isLoading = true;
        const { records, total, shareAmount, shareCount } = await getTableData(params, 'getObjPage');
        this.isLoading = false;
        this.tableData = records;
        this.shareAmount = shareAmount;
        this.shareCount = shareCount;
        this.total = total;
      },
      async handleExport() {
        const params = {
          ...this.params,
          shareMonthId: this.updateRow?.shareMonthId,
          projectId: useProject().projectId,
        };
        await this.exportFile({ ...params, typeName: 'receivable-share-detail-export-obj' });
      },
      async handleClick(evName) {
        switch (evName) {
          case 'save':
            const loading = Loading.service({
              lock: true,
              text: '处理中，请稍等',
              background: 'rgba(0, 0, 0, 0)',
              fullscreen: true,
            });
            try {
              await Api.baseApi(
                {
                  shareMonthId: this.updateRow?.shareMonthId,
                  receivableMonth: `${this.updateRow?.receivableMonth}-01`,
                  projectId: useProject().projectId,
                },
                'createdReceivable',
                {
                  timeout: 8 * 60 * 1000,
                }
              );
              this.$message.success('生成应收成功');
              this.$store.dispatch('table/getTableData');
              this.$emit('input', false);
              loading.close();
            } catch (error) {
              loading.close();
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
  .normal-dialog {
    .dialog-header {
      display: flex;
      justify-content: space-between;
      height: 30px;
      &-title {
        color: $--color-text-primary;
        font-size: 16px;
        font-weight: 600;
      }
      &-account {
        font-size: 12px;
        .dialog-header-num {
          color: #2d73da;
        }
      }
    }
  }
</style>
