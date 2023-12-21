<template>
  <el-dialog
    class="normal-dialog"
    title="催收策略分配"
    width="800px"
    :visible.sync="dialogVisible"
    @close="handleClick('cancel')"
  >
    <elm-form
      :data="formData.data"
      :field-list="formData.fieldList"
      :rules="formData.rules"
      :btnList="formData.btnList"
      :list-type-info="listTypeInfo"
      label-width="70px"
      @handleClick="handleClick"
      inline
    />
    <div class="allocate-page">
      <div class="cascader-title">
        <div>物业项目</div>
        <div>楼栋</div>
        <div>房间号</div>
      </div>
      <div
        class="panel el-cascader-panel is-bordered"
        v-loading="disableSubmit"
        element-loading-text="分配中..."
        element-loading-background="rgba(255, 255, 255, 0.6)"
      >
        <!-- 物业项目 -->
        <div class="el-scrollbar el-cascader-menu">
          <div class="el-cascader-menu__wrap">
            <ul class="el-scrollbar__view el-cascader-menu__list">
              <li
                v-for="item in projectList"
                :key="item.projectId"
                class="el-cascader-node"
                :class="{ 'in-active-path': projectId === item.projectId }"
              >
                <label class="el-checkbox" :class="{ 'is-checked': item.isCheck, 'el-icon-loading': item.isLoading }">
                  <span
                    v-show="!item.isLoading"
                    class="el-checkbox__input"
                    :class="{
                      'is-checked': item.isCheck || item.isAssignedAll,
                      'is-indeterminate': item.isIndeterminate,
                      'is-disabled': item.isAssignedAll,
                    }"
                    @change="!item.isAssignedAll && !item.isLoading && selectProject(item)"
                  >
                    <span class="el-checkbox__inner"></span>
                    <input type="checkbox" class="el-checkbox__original" />
                  </span>
                </label>
                <span class="el-cascader-node__label" @click="getRooms(item.projectId)">{{ item.projectName }}</span>
                <i class="el-icon-arrow-right el-cascader-node__postfix" @click="getRooms(item.projectId)"></i>
              </li>
            </ul>
          </div>
        </div>

        <!-- 楼栋 -->
        <div class="el-scrollbar el-cascader-menu">
          <div class="el-cascader-menu__wrap">
            <ul class="el-scrollbar__view el-cascader-menu__list">
              <li
                v-for="item in buildingList"
                :key="item.buildingId"
                class="el-cascader-node"
                :class="{ 'in-active-path': buildingId === item.buildingId }"
              >
                <label class="el-checkbox" :class="{ 'is-checked': item.isCheck }">
                  <span
                    class="el-checkbox__input"
                    :class="{
                      'is-checked': item.isCheck || item.isAssignedAll,
                      'is-indeterminate': item.isIndeterminate,
                      'is-disabled': item.isAssignedAll,
                    }"
                    @change="!item.isAssignedAll && selectBuilding(item)"
                  >
                    <span class="el-checkbox__inner"></span>
                    <input type="checkbox" class="el-checkbox__original" />
                  </span>
                </label>
                <span class="el-cascader-node__label" @click="setRooms(item.buildingId)">{{ item.buildingName }}</span>
                <i class="el-icon-arrow-right el-cascader-node__postfix" @click="setRooms(item.buildingId)"></i>
              </li>
            </ul>
          </div>
        </div>

        <!-- 房间号 -->
        <div class="el-scrollbar el-cascader-menu" ref="roomTable">
          <div class="el-cascader-menu__wrap">
            <ul class="el-scrollbar__view el-cascader-menu__list">
              <li class="el-cascader-node" v-for="item in roomList" :key="item.planHouseId">
                <label
                  class="el-checkbox"
                  :class="{
                    'is-checked': (selectData[projectId] && item.planHouseId in selectData[projectId]) || item.isAssigned,
                    'is-disabled': item.isAssigned,
                  }"
                >
                  <span
                    class="el-checkbox__input"
                    :class="{
                      'is-checked': (selectData[projectId] && item.planHouseId in selectData[projectId]) || item.isAssigned,
                      'is-disabled': item.isAssigned,
                    }"
                    @change="
                      !item.isAssigned && selectRoom(item, !(selectData[projectId] && item.planHouseId in selectData[projectId]))
                    "
                  >
                    <span class="el-checkbox__inner"></span>
                    <input type="checkbox" class="el-checkbox__original" />
                  </span>
                </label>
                <span class="el-cascader-node__label">{{ item.fullName }}</span>
                <i class="el-icon-arrow-right el-cascader-node__postfix"></i>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
    <template slot="footer">
      <el-button
        type="primary"
        @click="handleClick('save')"
        :disabled="JSON.stringify(selectData) === '{}' || Object.values(projectList).some((i) => i.isLoading)"
        :loading="disableSubmit"
        >确定</el-button
      >
      <el-button @click="handleClick('cancel')">取消</el-button>
    </template>
  </el-dialog>
</template>
<script>
  import { mapActions } from 'vuex';
  import { useProjectList } from '@/hooks/event/useProject';
  import api from '../constant/api';

  export default {
    props: {
      updateRow: {
        type: Object,
        default: () => {},
      },
    },
    data() {
      return {
        dialogVisible: true,
        disableSubmit: false,
        projectId: '', // 当前操作的物业项目
        projectList: {}, // 存储物业项目列表，选择状态及加载过的房屋列表
        roomList: [], // 当前显示出来的房间列表
        selectData: {}, // 所有选中的房间数据
        buildingId: '', // 当前操作的楼栋
        buildingList: [], // 当前显示出来的楼栋列表

        listTypeInfo: {
          bizTypeList: [
            { label: '业主自治项目', value: 'OWNERAUTO' },
            { label: '包干制项目', value: 'RESPONSI' },
            { label: '酬金制项目', value: 'REWARD' },
          ],
          projectStatusList: [
            { label: '在管', value: 'ONPOST' },
            { label: '撤场', value: 'WITHDRAW' },
            { label: '虚拟', value: 'ADDVIRTUAL' },
            { label: '前期', value: 'QIANQI' },
            { label: '案场', value: 'ANCHANG' },
          ],
          companyTreeList: [],
          projectList: [],
        },
        formData: {
          data: {},
          fieldList: [
            {
              label: '业务类型',
              value: 'bizType',
              type: 'select',
              list: 'bizTypeList',
              defaultProps: {
                label: 'label',
                value: 'value',
              },
              el: {
                filterable: true,
                clearable: true,
              },
            },
            {
              label: '项目状态',
              value: 'projectStatus',
              type: 'select',
              list: 'projectStatusList',
              defaultProps: {
                label: 'label',
                value: 'value',
              },
              el: {
                filterable: true,
                clearable: true,
              },
            },
            {
              label: '公司',
              value: 'companyId',
              type: 'select',
              list: 'companyTreeList',
              defaultProps: {
                label: 'label',
                value: 'value',
              },
              el: {
                filterable: true,
                clearable: true,
              },
            },
            {
              label: '物业项目',
              value: 'projectId',
              type: 'select',
              list: 'projectList',
              defaultProps: {
                label: 'label',
                value: 'value',
              },
              el: {
                filterable: true,
                clearable: true,
              },
            },
            {
              type: 'button',
              className: 'form-item--btns',
            },
          ],
          rules: {},
          btnList: [{ label: '查询', type: 'primary', event: 'search' }],
        },
      };
    },
    async mounted() {
      this.projectList = await this.getProjects();
      this.listTypeInfo.companyTreeList = await this.getSelectData({
        apiName: 'companyTreeList',
        params: {},
        alias: { label: 'name', value: 'id' },
      });
      const { projectList } = await useProjectList();
      this.listTypeInfo.projectList = projectList;
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
      async getProjects() {
        const params = {
          collectionRuleId: this.updateRow?.id,
          ...this.formData.data,
        };
        const [{ data }, { data: assignedData }] = await Promise.all([
          api.baseApi(params, 'noAssignProjects', {
            timeout: 5 * 60 * 1000,
          }),
          api.baseApi(params, 'assignedProjects', {
            timeout: 5 * 60 * 1000,
          }),
        ]);
        const obj = {};
        (data || []).forEach((project) => {
          obj[project.projectId] = project;
        });
        (assignedData || []).forEach((project) => {
          if (!obj[project.projectId]) {
            // 全部已分配
            project.isAssignedAll = true;
            obj[project.projectId] = project;
          } else {
            // 部分已分配，显示为横杠状态
            obj[project.projectId].isIndeterminate = true;
          }
        });
        return obj;
      },
      // 选择楼栋时，显示对应房间
      setRooms(buildingId) {
        this.buildingId = buildingId;
        this.roomList = this.buildingList.find((i) => i.buildingId === buildingId).children;
      },
      // 点击项目请求房间列表事件
      async getRooms(projectId) {
        // 初始化
        if (this.projectId !== projectId) {
          this.roomList = [];
          this.buildingId = '';
        }
        this.projectId = projectId;
        this.buildingList = [];

        if (this.projectList[projectId]?.isLoading === true) {
          return;
        }

        // 通过请求房间，处理数据后得出楼栋列表
        const _rList = this.projectList[projectId]?.roomList ?? (await this.queryRooms(projectId));
        if (!this.projectList[projectId]?.buildingList) {
          const buildingList = [];
          _rList.forEach((i) => {
            const { buildingId, buildingName } = i;
            const _obj = buildingList?.find((item) => item.buildingId === buildingId);
            if (!_obj) {
              buildingList.push({
                projectId,
                buildingId,
                buildingName,
                children: [i],
                isCheck: this.projectList[projectId].isCheck,
                isIndeterminate: false,
                isAssignedAll: false,
              });
            } else {
              _obj.children.push(i);
            }
          });
          // 缓存
          this.projectList[projectId].buildingList = buildingList.map((i) => ({
            // 楼栋勾选状态初始化
            ...i,
            isAssignedAll: i.children.filter((item) => !item.isAssigned).length === 0,
            isIndeterminate:
              i.children.filter((item) => !item.isAssigned).length === 0 ? false : i.children.find((item) => item.isAssigned),
          }));
        }
        if (this.projectId === projectId) {
          // 赋值缓存
          this.buildingList = this.projectList[projectId].buildingList;
        }
      },
      async queryRooms(projectId) {
        this.$set(this.projectList[projectId], 'isLoading', true);
        try {
          const [{ data = [] }, { data: assignedData }] = await Promise.all([
            api.baseApi(
              {
                collectionRuleId: this.updateRow?.id,
                projectId,
              },
              'noAssignRooms',
              {
                timeout: 5 * 60 * 1000,
              }
            ),
            api.baseApi(
              {
                collectionRuleId: this.updateRow?.id,
                projectId,
                pageNo: 1,
                pageSize: 100000, // 这里应该查所有，传100000，模拟去除分页
              },
              'assignedRooms',
              {
                timeout: 5 * 60 * 1000,
              }
            ),
          ]);
          assignedData?.records?.forEach((room) => {
            room.isAssigned = true;
            data.push(room);
          });
          data.sort((a, b) => (a.planHouseId > b.planHouseId ? 1 : -1));
          this.projectList[projectId].roomList = data; // 请求过一次的房屋列表存在对应的物业项目中
          this.$set(this.projectList[projectId], 'isLoading', false);
          return data;
        } catch (error) {
          this.$set(this.projectList[projectId], 'isLoading', false);
          throw new Error(error);
        }
      },
      // 项目和楼栋勾选时的共用事件
      async selectCommon(item, type) {
        const isCheck = !item.isCheck;
        this.$set(item, 'isCheck', isCheck);
        // 不同类型的处理
        let data = [];
        if (type === 'project') {
          data = this.projectList[item.projectId]?.roomList ?? (await this.queryRooms(item.projectId));
        } else if (type === 'building') {
          data = item.children;
        }
        if (isCheck) {
          const obj = {};
          (data || []).forEach((room) => {
            obj[room.planHouseId] = room;
          });
          this.$set(item, 'isIndeterminate', false);
          // 不同类型的处理
          if (type === 'project') {
            this.selectData[item.projectId] = obj;
          } else if (type === 'building') {
            this.selectData[item.projectId] = { ...this.selectData[item.projectId], ...obj };
          }
        } else {
          this.$set(
            item,
            'isIndeterminate',
            data.find((i) => i.isAssigned)
          );
          // 不同类型的处理
          if (type === 'project') {
            delete this.selectData[item.projectId];
          } else if (type === 'building') {
            Object.keys(this.selectData[item.projectId]).forEach((i) => {
              if (this.selectData[item.projectId][i].buildingId === item.buildingId) {
                delete this.selectData[item.projectId][i];
              }
            });
          }
        }
      },
      // 勾选楼栋事件
      selectBuilding(item) {
        this.setRooms(item.buildingId);
        this.selectCommon(item, 'building');

        // 处理项目状态
        this.projectList[item.projectId].isCheck = this.buildingList.filter((i) => !i.isAssignedAll && !i.isCheck).length === 0;
        this.projectList[item.projectId].isIndeterminate = this.projectList[item.projectId].isCheck
          ? false
          : this.buildingList.find((i) => i.isCheck || i.isIndeterminate || i.isAssignedAll);
      },
      // 物业项目复选框勾选/取消事件
      async selectProject(item) {
        await this.getRooms(item.projectId);
        await this.selectCommon(item, 'project');

        // 处理楼栋状态
        this.projectList[item.projectId]?.buildingList?.forEach((i) => {
          i.isIndeterminate = item.isCheck ? false : i.children.find((it) => it.isAssigned);
          i.isCheck = item.isCheck;
        });
      },
      // 房间复选框勾选/取消事件
      selectRoom(item, isCheck) {
        if (isCheck) {
          if (!this.selectData[this.projectId]) {
            this.selectData[this.projectId] = {};
          }
          this.selectData[this.projectId][item.planHouseId] = item;
        } else {
          delete this.selectData[this.projectId][item.planHouseId];
        }

        // 处理楼栋状态
        const currentBuild = this.buildingList.find((i) => i.buildingId === item.buildingId);
        currentBuild.isCheck =
          Object.values(this.selectData[this.projectId]).filter((i) => i.buildingId === item.buildingId).length ===
          this.roomList.length;
        currentBuild.isIndeterminate = currentBuild.isCheck
          ? false
          : Object.values(this.selectData[this.projectId]).find((i) => i.buildingId === item.buildingId) ||
            this.roomList.find((i) => i.isAssigned);

        // 处理项目状态
        const diffNum = this.projectList[this.projectId].roomList.length - Object.keys(this.selectData[this.projectId]).length;
        const obj = this.projectList[this.projectId];
        if (diffNum === this.projectList[this.projectId].roomList.length) {
          // 全不选
          delete this.selectData[this.projectId];
          this.$set(this.projectList, this.projectId, {
            ...obj,
            isCheck: false,
            isIndeterminate: this.buildingList.find((i) => i.isCheck || i.isIndeterminate || i.isAssignedAll),
          });
        } else if (diffNum === 0) {
          // 全选
          this.$set(this.projectList, this.projectId, { ...obj, isCheck: true, isIndeterminate: false });
        } else {
          this.$set(this.projectList, this.projectId, { ...obj, isCheck: false, isIndeterminate: true });
        }
      },
      // 处理表单点击事件
      async handleClick(evName) {
        switch (evName) {
          case 'save':
            this.disableSubmit = true;
            try {
              const items = [];
              for (const key in this.selectData) {
                if (this.selectData[key]) {
                  Object.values(this.selectData[key]).forEach((item) => {
                    // 已分配的不能再传给后端
                    if (!item.isAssigned) {
                      items.push({
                        projectId: item.projectId,
                        projectName: item.projectName,
                        chargeObjectId: item.planHouseId,
                        chargeObjectType: 'PLANHOUSE',
                        chargeObjectName: item.fullName,
                      });
                    }
                  });
                }
              }
              await api.baseApi(
                {
                  items,
                  id: this.updateRow?.id,
                },
                'distribute',
                {
                  timeout: 5 * 60 * 1000,
                }
              );
              this.$message.success('分配成功');
              this.$emit('input', {
                value: false,
                refresh: true,
                dialog: 'distribute',
              });
            } catch (error) {
              this.disableSubmit = false;
            }
            break;
          case 'cancel':
            this.$emit('input', false);
            break;
          case 'search':
            this.projectId = '';
            this.projectList = {};
            this.roomList = [];
            this.selectData = {};
            this.buildingId = '';
            this.buildingList = [];
            this.projectList = await this.getProjects();
            break;
          default:
            break;
        }
      },
    },
  };
</script>
<style lang="scss" scoped>
  $panelWidth: 240px;
  ::v-deep .el-scrollbar {
    overflow-y: auto;
  }
  ::v-deep .el-cascader-menu__list {
    width: $panelWidth;
  }
  ::v-deep .el-cascader-menu__wrap {
    width: calc(#{$panelWidth * 3});
    height: 400px;
  }
  .allocate-page {
    width: calc(#{$panelWidth * 3});
    margin: 0 auto;
  }
  .cascader-title {
    display: flex;
    > div {
      width: $panelWidth;
      height: 48px;
      background: #ffffff;
      border: 1px solid #eeeeee;
      border-bottom: none;
      padding: 14px 11px;
      font-size: 14px;
      font-weight: 500;
      color: $--color-text-primary;
      line-height: 20px;
      box-sizing: border-box;
      &:first-child {
        border-right: none;
      }
    }
  }
</style>
