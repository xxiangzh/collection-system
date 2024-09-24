<template>
  <el-dialog
    :title="dialogTitle"
    lock-scroll
    class="normal-dialog"
    custom-class="reset-style"
    append-to-body
    top="5vh"
    width="895px"
    :visible.sync="objectAddVisible"
    @close="handleClick('cancel')"
  >
    <div>
      <elm-form
        :ref-obj.sync="formData.ref"
        :data="formData.data"
        :field-list="formData.fieldList"
        :rules="formData.rules"
        :list-type-info="listTypeInfo"
        :btnList="formData.btnList"
        inline
        label-position="left"
        label-width="auto"
        @handleEvent="handleEvent"
        @handleClick="handleClick"
      />
      <transfer-tree
        v-loading="isLoading"
        class="transfer-tree"
        v-model="relationList"
        :data="unRelationList"
        :props="{
          key: 'id',
          label: 'label',
          children: 'children',
        }"
        :titles="addType === 'del' ? ['可删除', '已选择删除'] : ['未分配', '已分配']"
        :render-content="renderFunc"
        :transformData="transformData"
      ></transfer-tree>
    </div>
    <span slot="footer" class="flex-center">
      <el-button type="primary" @click="handleClick('save')">保 存</el-button>
      <el-button @click="handleClick('cancel')">取 消</el-button>
    </span>
  </el-dialog>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  import { getTableData, saveAddRelation } from '../../service/interactors';
  import { OBJECT_ADD_LIST } from '../../constant/searchFields';
  import { COLUMNS_USAGE_ADD, COLUMNS_OTHER_ADD } from '../../constant/dialogColumns';

  import TransferTree from '@/components/Transfer-tree/index.vue';

  export default {
    name: 'MeterDialogAdd',
    components: { TransferTree },
    props: {
      updateRow: {
        type: Object,
      },
      addType: String,
    },
    data() {
      return {
        objectAddVisible: true,
        /* ---------------------- search 相关 ---------------------*/
        listTypeInfo: {
          buildingsList: [],
          floorList: [],
        },
        formData: {
          ref: null,
          data: {
            buildingId: '',
            floorNo: '',
            projectId: '',
            shareRuleId: '',
          },
          rules: {},
          btnList: [
            { label: '查询', type: 'primary', event: 'search' },
            { label: '重置', type: 'default', event: 'reset' },
          ],
          fieldList: OBJECT_ADD_LIST,
        },
        /* ---------------------- table 相关 ---------------------*/
        relationList: [],
        unRelationList: [],
        totalListNum: 0,
        isLoading: false,
        renderFunc(h, option) {
          const styleSearch = { color: 'red' };
          const styleUnSearch = {};
          return (
            <span style={option.data.isSort ? styleSearch : styleUnSearch}>
              {option.data.label}
              {option.data.newAddCount ? <span class="new-add-count">+{option.data.newAddCount}</span> : ''}
            </span>
          );
        },
      };
    },
    computed: {
      dialogTitle() {
        return this.addType === 'del' ? '删除分摊对象' : '添加分摊对象';
      },
    },
    watch: {
      'updateRow.shareRuleType': {
        handler(val) {
          switch (val) {
            case 'METER_USAGE': // 按户表用量分摊
              this.columns = COLUMNS_USAGE_ADD;
              break;
            default:
              this.columns = COLUMNS_OTHER_ADD;
              break;
          }
        },
        immediate: true,
      },
      'formData.data.buildingId': {
        handler(val) {
          if (!val) {
            this.listTypeInfo.floorList = [];
          }
          OBJECT_ADD_LIST.map((item) => {
            if (item.value === 'roomNo') {
              item.el.disabled = !val;
            }
            return item;
          });
        },
        immediate: true,
      },
    },
    mounted() {
      this.formData.data = {
        ...this.formData.data,
        projectId: this.updateRow.projectId,
      };
      // this.getTableList();
      this.getAllList();
      this.getBuildingList();
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
      checkIsChecked(el) {
        return this.addType === 'del' ? !el.isRelated : el.isRelated;
      },
      transformData(data, type) {
        if (type !== 'target' || !this.addType) return;
        const transformData = (list) => {
          let newAddCount = 0;
          let allDisabled = true;
          list.forEach((el) => {
            if (el?.children) {
              const [nAC, aD] = transformData(el.children);
              el.newAddCount = nAC;
              newAddCount += nAC;
              if (aD) {
                el.disabled = true;
              } else {
                allDisabled = false;
              }
            } else {
              if (this.checkIsChecked(el)) {
                el.disabled = true;
              }
              if (!this.checkIsChecked(el)) {
                allDisabled = false;
                newAddCount++;
              }
            }
          });
          return [newAddCount, allDisabled];
        };
        transformData(data);
      },
      async getTableList() {
        const params = {
          ...this.params,
          ...this.formData.data,
          shareRuleId: this.updateRow.shareRuleId,
        };
        this.isLoading = true;
        const data = await getTableData(params, 'getOriginalObjPage');
        if (this.totalListNum > data?.length) {
          this.handleSearchData(data);
        } else {
          this.unRelationList = data;
        }
        this.isLoading = false;
      },
      // 获取初始所有分摊对象
      async getAllList() {
        this.isLoading = true;
        const params = {
          shareRuleId: this.updateRow.shareRuleId,
          projectId: this.updateRow.projectId,
        };
        const data = await getTableData(params, 'getOriginalObjPage');
        this.floorSort(data);
        this.totalListNum = data?.length || 0;
        const relationFilter = (list) => {
          list.forEach((el) => {
            if (this.checkIsChecked(el)) {
              this.relationList.push(el.id);
            }
            if (el?.children) {
              relationFilter(el.children);
            }
          });
        };
        relationFilter(data);
        this.unRelationList = data;

        this.isLoading = false;
      },
      floorSort(data) {
        data.forEach((item) => {
          if (item.children) {
            const obj = {};
            item.children.forEach((it) => {
              obj[it.label] = it;
            });
            item.children = Object.values(obj);
          }
        });
        console.log(data);
      },
      // 将搜索到的数据进行置顶并标红
      handleSearchData(data) {
        const ids = [];
        const filterIds = (list) => {
          list.forEach((item) => {
            if (item?.children?.length === 0 || !item?.children) {
              ids.push(item.id);
            } else {
              ids.push(item.id);
              filterIds(item.children);
            }
          });
        };
        filterIds(data);

        const sortIds = (list) => {
          list.forEach((item) => {
            if (item?.children?.length === 0 || !item?.children) {
              item.isSort = ids.includes(item.id) ? 1 : 0;
            } else {
              item.isSort = ids.includes(item.id) ? 1 : 0;
              sortIds(item.children);
            }
          });
        };
        sortIds(this.unRelationList);
        this.handleSort();
      },

      // 排序
      handleSort() {
        this.unRelationList.sort((a, b) => {
          if (a.isSort > b.isSort) {
            return -1;
          }
          if (a.isSort < b.isSort) {
            return 1;
          }
          return 0;
        });

        this.unRelationList = JSON.parse(JSON.stringify(this.unRelationList));
      },

      async handleAdd() {
        const list = [];
        const roomFilter = (itemList) => {
          itemList.forEach((el) => {
            if (el.objType && this.relationList.includes(el.id) && !(this.addType && this.checkIsChecked(el))) {
              list.push({ chargeObjectId: el.id, chargeObjectType: el.objType });
            } else if (el.children) {
              roomFilter(el.children);
            }
          });
        };
        roomFilter(this.unRelationList);
        if (this.addType) {
          if (!list.length) {
            return this.$message.warning('没有需要提交更新的数据');
          }
          return this.$emit('addTypeSave', list);
        }
        const params = {
          shareRuleId: this.updateRow.shareRuleId,
          list,
        };
        await saveAddRelation(params, 'addRelation');
        this.$emit('input', false);
        this.$emit('refreshTable');
      },

      // 获取楼栋列表
      async getBuildingList() {
        this.listTypeInfo.buildingsList = await this.getSelectData({
          apiName: 'buildingsList',
          params: { projectId: this.updateRow?.projectId },
        });
      },

      // 获取楼层列表
      async getFloorList() {
        this.listTypeInfo.floorList = await this.getSelectData({
          apiName: 'floorList',
          params: { id: this.formData.data.buildingId },
        });
      },
      handleEvent(ev) {
        switch (ev) {
          case 'buildingId':
            if (this.formData.data.buildingId) {
              this.getFloorList();
            } else {
              this.listTypeInfo.floorList = [];
              this.formData.data.floorNo = '';
              this.formData.data.roomNo = '';
            }
            break;

          default:
            break;
        }
      },

      async handleClick(evName) {
        switch (evName) {
          case 'search':
            this.getTableList();
            break;
          case 'reset':
            await this.formData.ref.resetFields();
            this.getTableList();
            break;
          case 'save':
            await this.handleAdd();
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
        // margin-left: 14px;
      }
      &-account {
        font-size: 12px;
        .dialog-header-num {
          color: #2d73da;
        }
      }
    }
  }
  ::v-deep .transfer-tree {
    .el-transfer-panel {
      width: 356px;
    }
    .el-transfer-panel__body {
      height: 400px;
    }
    .el-transfer-panel__list {
      height: 400px;
    }
    .new-add-count {
      background: rgba(245, 80, 33, 0.1);
      font-size: 12px;
      color: #f55021;
      border-radius: 9px;
      height: 16px;
      line-height: 16px;
      display: inline-block;
      padding: 0 6px;
      margin-left: 8px;
    }
  }
  ::v-deep {
    .form-item--btns {
      margin-right: 0;
    }
  }
</style>
