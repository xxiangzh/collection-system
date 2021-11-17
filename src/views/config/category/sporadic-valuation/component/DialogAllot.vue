<template>
  <div>
    <el-dialog
      title="分配项目"
      lock-scroll
      class="normal-dialog"
      :visible.sync="dialogVisible"
      @close="$emit('input', false)"
      width="1300px"
    >
      <div class="second-title"> 计价方案：装修恢复保证金 </div>
      <div class="search-content">
        <elm-form
          :ref-obj.sync="formData.ref"
          :data="formData.data"
          :field-list="formData.fieldList"
          :rules="formData.rules"
          :list-type-info="listTypeInfo"
          :btnList="formData.btnList"
          @handleClick="handleClick"
          label-width="auto"
          inline
        ></elm-form>
        <div class="">
          <el-button type="primary" size="small" @click="showAddDialog">+ 添加</el-button>
          <el-button size="small" @click="dialogVisible = false">取消</el-button>
        </div>
      </div>
      <elm-table
        border
        @pageChange="getTableList"
        :columns="columns"
        :data="tableData"
        :total="total"
        :listQuery.sync="params"
        :queryParams="GLOBAL.queryField"
        :highlight-current-row="false"
      />
      <span slot="footer" class="dialog-footer">
        <el-button type="primary" size="small">提交</el-button>
        <el-button size="small" @click="dialogVisible = false">取消</el-button>
      </span>
    </el-dialog>
    <dialog-add-project v-if="dialogShow" v-model="dialogShow"></dialog-add-project>
  </div>
</template>

<script lang="jsx">
  import dialogAddProject from './DialogAddProject.vue';
  import { COLUMNS_ALLOT } from '../constant/columns';

  export default {
    name: 'shareDialogConfirm',

    components: {
      dialogAddProject,
    },

    props: {
      updateRow: {
        type: Object,
        default: () => {
          return {
            // curProjectName: '',
            // month: '',
          };
        },
      },
    },

    data() {
      return {
        dialogVisible: true,
        dialogShow: true,
        /* ---------------------- 搜索区域 ---------------------*/
        listTypeInfo: {
          projectList: {}, // 物业项目
          shareRuleList: {}, // 分摊方案
        },

        formData: {
          ref: null,
          fieldList: [
            {
              label: '物业项目',
              value: 'projectId',
              type: 'input',
              // list: 'projectList',
              // defaultProps: {
              //   label: 'label',
              //   value: 'value',
              // },
              // required: true,
              el: {
                clearable: false,
              },
            },
            {
              type: 'button',
              className: 'form-item--btns',
            },
          ],
          rules: {},
          btnList: [
            { label: '查 询', type: 'primary', event: 'save' },
            // { label: '取 消', event: 'cancel' },
          ],

          data: {
            projectId: '', // 物业项目
            shareRuleId: '', // 分摊方案
            receivableDate: '', // 月份
          },
        },
        /* ---------------------- table ---------------------*/
        columns: [
          ...COLUMNS_ALLOT,
          {
            label: '操作',
            width: '100px',
            render: (h, { row }) => {
              return (
                <div class="action">
                  <el-button
                    type="text"
                    size="small"
                    onClick={() => {
                      console.log(row);
                      // this.handleDetail(params.row);
                    }}
                  >
                    修改
                  </el-button>
                  <el-button
                    type="text"
                    size="small"
                    onClick={() => {
                      console.log(row);
                      // this.handleDetail(params.row);
                    }}
                  >
                    删除
                  </el-button>
                </div>
              );
            },
          },
        ],
        tableData: [],
        total: 0,
        params: {
          page: 1,
          limit: 10,
        },
      };
    },
    computed: {
      monthDate() {
        return this.updateRow.month.split('-')[1];
      },
    },

    mounted() {},

    methods: {
      showAddDialog() {
        this.dialogShow = true;
        console.log(this.dialogShow);
      },
      getTableList() {},
      // 处理表单点击事件
      handleClick(evName) {
        switch (evName) {
          case 'save':
            this.formData.ref.validate(async (valid) => {
              if (valid) {
                // await generateShare({
                //   ...this.formData.data,
                // });
                // }
                this.$emit('input', false);
              }
            });
            break;
          case 'cancel':
            console.log('cancel');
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

<style lang="scss" scoped>
  .normal-dialog {
    ::v-deep .el-dialog__footer {
      text-align: center;
    }
    .second-title {
      font-size: 16px;
      font-weight: 700;
      color: #1b355a;
    }
    .search-content {
      display: flex;
      justify-content: space-between;
      margin-top: 10px;
    }
  }
</style>
