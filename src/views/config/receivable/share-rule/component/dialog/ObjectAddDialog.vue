<template>
  <el-dialog
    title="添加分摊对象"
    lock-scroll
    class="normal-dialog"
    custom-class="reset-style"
    append-to-body
    top="5vh"
    width="70%"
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
        v-model="relationList"
        :data="unRelationList"
        :props="{
          key: 'id',
          label: 'label',
          children: 'children',
        }"
        :titles="['未分配', '已分配']"
        :render-content="renderFunc"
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
  // import { QUERY_DATA } from '@/store/Enums';
  import { getTableData, saveAddRelation } from '../../service/interactors';
  import { OBJECT_LIST } from '../../constant/searchFields';
  import { COLUMNS_USAGE_ADD, COLUMNS_OTHER_ADD } from '../../constant/dialogColumns';

  import TransferTree from '@/components/Transfer-tree/index.vue';

  export default {
    name: 'MeterDialogAdd',
    components: { TransferTree },
    props: {
      // projectId: {
      //   type: Number || String,
      // },
      updateRow: {
        type: Object,
      },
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
          fieldList: OBJECT_LIST,
        },
        /* ---------------------- table 相关 ---------------------*/
        relationList: [],
        unRelationList: [],
        data: [
          {
            // id: 1,
            label: '一级 1',
            isRelated: true,
            children: [
              {
                // id: 4,
                label: '二级 1-1',
                isRelated: true,
                children: [
                  {
                    id: 9,
                    label: '三级 1-1-1',
                    isRelated: true,
                  },
                  {
                    id: 10,
                    label: '三级 1-1-2',
                    isRelated: false,
                  },
                ],
              },
              {
                // id: 40,
                label: '二级 1-2',
                isRelated: false,
                children: [
                  {
                    id: 90,
                    label: '三级 1-2-1',
                    isRelated: false,
                  },
                  {
                    id: 100,
                    label: '三级 1-2-2',
                    isRelated: false,
                  },
                ],
              },
            ],
          },
          {
            // id: 2,
            label: '一级 2',
            isRelated: false,
            children: [
              {
                id: 5,
                label: '二级 2-1',
                isRelated: false,
              },
              {
                id: 6,
                label: '二级 2-2',
                isRelated: false,
              },
            ],
          },
          {
            // id: 3,
            label: '一级 3',
            isRelated: false,
            children: [
              {
                id: 7,
                label: '二级 3-1',
                isRelated: false,
              },
              {
                id: 8,
                label: '二级 3-2',
                isRelated: false,
              },
            ],
          },
          {
            // id: 30,
            label: '一级 4',
            isRelated: false,
            children: [
              {
                id: 70,
                label: '二级 4-1',
                isRelated: false,
              },
              {
                id: 80,
                label: '二级 4-2',
                isRelated: false,
              },
            ],
          },
        ],
        value: [70],
        renderFunc(h, option) {
          console.log(option.data, 'option');
          const styleSearch = { color: 'red' };
          const styleUnSearch = {};
          return <span style={option.data.isSort ? styleSearch : styleUnSearch}>{option.data.label}</span>;
        },
      };
    },
    watch: {
      'updateRow.shareRuleType': {
        handler(val) {
          switch (val) {
            case 'SHTYPE04': // 按户表用量分摊
              this.columns = COLUMNS_USAGE_ADD;
              break;
            default:
              this.columns = COLUMNS_OTHER_ADD;
              break;
          }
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
      async getTableList() {
        const params = {
          ...this.params,
          ...this.formData.data,
          shareRuleId: this.updateRow.shareRuleId,
        };
        this.isLoading = true;
        const { records, total } = await getTableData(params, 'getOriginalObjPage');

        this.handleSearchData([
          {
            id: 3,
            label: '一级 3',
            children: [
              {
                id: 7,
                label: '二级 3-1',
              },
              // {
              //   id: 8,
              //   label: '二级 3-2',
              // },
            ],
          },
        ]);
        this.isLoading = false;
        this.tableData = records;
        this.total = total;
      },
      // 获取初始所有分摊对象
      async getAllList() {
        this.isLoading = true;
        const params = {
          pageNo: 1,
          pageSize: 100,
          buildingId: '',
          floorNo: '',
          roomNo: '',
          shareRuleName: '方案',
          projectId: 77,
          shareRuleId: 67,
          shareRuleType: 'SHTYPE01',
          // shareRuleId: this.updateRow.shareRuleId,
          // projectId: this.updateRow.projectId,
        };
        const { records } = await getTableData(params, 'getOriginalObjPage');
        this.relationList = this.value;
        this.unRelationList = this.data;
        console.log(records);

        this.isLoading = false;
      },

      // 将搜索到的数据进行置顶并标红
      handleSearchData(data) {
        // const ids = data.map((el) => el.id);
        const ids = [];
        const filterIds = (list) => {
          list.forEach((item) => {
            console.log(item, 'item');
            if (item?.children?.length === 0 || !item?.children) {
              ids.push(item.id);
            } else {
              ids.push(item.id);
              filterIds(item.children);
            }
          });
        };
        filterIds(data);
        console.log(ids, 'ids');

        const sortIds = (list) => {
          list.forEach((item) => {
            if (item?.children?.length === 0 || !item?.children) {
              if (ids.includes(item.id)) {
                item.isSort = 1;
              } else {
                item.isSort = 0;
              }
            } else {
              if (ids.includes(item.id)) {
                item.isSort = 1;
              } else {
                item.isSort = 0;
              }
              sortIds(item.children);
            }
          });
        };
        sortIds(this.unRelationList);
        // this.unRelationList = this.unRelationList.map((el) => {
        //   if (ids.includes(el.id)) {
        //     el.isSort = 1;
        //     // this.$set(el, 'isSort', 1);
        //   } else {
        //     el.isSort = 0;
        //   }
        //   return el;
        // });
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

      handleSelectRow(selection) {
        this.selectRows = selection;
      },
      async handleAdd() {
        if (!this.selectRows?.length) {
          this.$message.warning('请先勾选分摊对象！');
          return;
        }
        const list = this.selectRows.map((item) => {
          return {
            chargeObjectId: item.objId,
            chargeObjectType: item.objType,
          };
        });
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
          alias: { label: ['name', 'unitName'], value: 'id' },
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
        color: #1b355a;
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
</style>
