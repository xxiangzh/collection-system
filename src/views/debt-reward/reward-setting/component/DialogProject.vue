<template>
  <el-dialog :title="dialogData.title" lock-scroll class="normal-dialog" :visible.sync="dialogData.show" width="900px">
    <div class="reward-name">分润配置名称：{{ dialogData.data.clearName }}</div>
    <elm-form
      :ref-obj.sync="formData.ref"
      :data="formData.data"
      :rules="formData.rules"
      :field-list="formData.fieldList"
      :list-type-info="listTypeInfoList"
      :btnList="formData.btnList"
      @handleClick="handleClick"
      inline
      label-width="70px"
    />
    <el-transfer
      :titles="['未选择物业项目', '已选择物业项目']"
      :button-texts="['', '']"
      v-model="transferSelectData"
      filterable
      :data="transferData"
    />
    <span slot="footer" class="dialog-footer" v-if="!isDetail">
      <el-button type="primary" @click="handleClick('save')" :loading="loading">提交</el-button>
      <el-button @click="handleClick('cancel')">取消</el-button>
    </span>
  </el-dialog>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  import Api from '../service/api';

  export default {
    name: 'DialogProject',
    props: ['dialogData'],
    data() {
      return {
        listTypeInfoList: {
          cityList: {},
        },
        formData: {
          ref: null,
          data: {
            cityCode: '',
          },
          rules: {},
          btnList: [{ label: '查询', type: 'primary', event: 'search' }],
          fieldList: [
            {
              label: '所在城市',
              value: 'cityCode',
              type: 'select',
              list: 'cityList',
              defaultProps: {
                label: 'label',
                value: 'value',
              },
              el: {
                clearable: true,
              },
            },
            {
              type: 'button',
              className: 'form-item--btns',
            },
          ],
        },

        loading: false,
        allProjectList: {}, // 所有项目集合
        transferSelectData: [], // 已选项目id集合
        transferData: [], // 当前租户可选项目
        applyObjs: {}, // 已选但不存在于可选列表
      };
    },
    computed: {
      isDetail() {
        return this.dialogData.type === 'detail';
      },
    },
    async created() {
      const [projectList, { data: transferSelectData }, cityList] = await Promise.all([
        this.getProjectList(),
        Api.baseApi({ id: this.dialogData.data.id }, 'applyProjectList'),
        this.getSelectData({
          apiName: 'listCitiesByCurrentEmployee',
          alias: { label: 'text', value: 'code' },
        }),
      ]);
      // 城市列表
      this.listTypeInfoList.cityList = cityList;
      // 已选项目
      this.applyObjs = {};
      this.transferSelectData = transferSelectData?.map((item) => {
        if (!projectList[item.projectId]) {
          this.applyObjs[item.projectId] = {
            value: item.projectId,
            label: item.projectName,
          };
        }
        return item.projectId;
      });
      this.handleProjectList(projectList);
    },
    methods: {
      ...mapActions('table', ['getTableData']),
      ...mapActions('selects', ['getSelectData']),
      getProjectList(params = {}) {
        return this.getSelectData({
          apiName: 'projectAllList',
          params,
          alias: { label: 'name', value: 'id' },
          format: true,
        });
      },
      handleProjectList(list) {
        // 当前租户可选项目
        this.transferData = Object.values(list).map((item) => ({
          key: item.value,
          label: item.label,
          disabled: this.isDetail,
        }));
        if (this.isDetail) {
          this.transferData = this.transferData.filter((i) => this.transferSelectData.includes(i.key));
        }
        // 所有项目集合包括 当前租户可选项目 与 已选项目
        this.allProjectList = { ...list, ...this.applyObjs };
      },
      // 处理表单点击事件
      async handleClick(evName) {
        switch (evName) {
          case 'search':
            const projectList = await this.getProjectList(this.formData.data);
            this.handleProjectList(projectList);
            if (!this.isDetail) {
              this.transferSelectData = this.transferSelectData.filter(
                (i) => this.applyObjs[i] || (!this.applyObjs[i] && projectList[i])
              );
              this.transferChange(this.transferSelectData);
            }
            break;
          case 'save':
            try {
              this.loading = true;
              await Api.baseApi(
                {
                  assignProjects: this.transferSelectData.map((item) => ({
                    projectId: this.allProjectList[item].value,
                    projectName: this.allProjectList[item].label,
                  })),
                  clearId: this.dialogData.data.id,
                },
                'applyProject'
              );
              this.loading = false;
              this.$message.success('操作成功');
              this.$emit('input', false);
              await this.getTableData();
            } catch (error) {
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
  .normal-dialog::v-deep .el-transfer {
    display: flex;
    align-items: center;
    .el-transfer-panel__filter {
      width: 91%;
      .el-input__inner {
        border-radius: 0;
      }
    }
    .el-transfer-panel {
      width: 40%;
    }
    .el-transfer__buttons {
      display: flex;
      justify-content: center;
      align-items: center;
      width: 20%;
      .el-transfer__button {
        &:first-child {
          margin: 0;
          margin-right: 20px;
        }
      }
    }
    .el-input__prefix {
      top: 1px;
    }
  }
</style>
