<template>
  <el-dialog
    class="normal-dialog"
    title="催收策略分配"
    width="600px"
    :visible.sync="dialogVisible"
    @close="handleClick('cancel')"
  >
    <div class="allocate-page">
      <div class="cascader-title">
        <div>物业项目</div>
        <div>房间号</div>
      </div>
      <div
        class="panel el-cascader-panel is-bordered"
        v-loading="disableSubmit"
        element-loading-text="分配中..."
        element-loading-background="rgba(255, 255, 255, 0.6)"
      >
        <div class="el-scrollbar el-cascader-menu">
          <div class="el-cascader-menu__wrap">
            <ul class="el-scrollbar__view el-cascader-menu__list">
              <li
                v-for="item in projectList"
                :key="item.projectId"
                class="el-cascader-node"
                :class="{ 'in-active-path': projectId === item.projectId }"
              >
                <label class="el-checkbox" :class="{ 'is-checked': item.isCheck }">
                  <span
                    class="el-checkbox__input"
                    :class="{
                      'is-checked': item.isCheck || item.isAssignedAll,
                      'is-indeterminate': item.isIndeterminate,
                      'is-disabled': item.isAssignedAll,
                    }"
                    @change="!item.isAssignedAll && selectProject(item)"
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
        :disabled="JSON.stringify(selectData) === '{}'"
        :loading="disableSubmit"
        >确定</el-button
      >
      <el-button @click="handleClick('cancel')">取消</el-button>
    </template>
  </el-dialog>
</template>
<script>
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
      };
    },
    async mounted() {
      this.projectList = await this.getProjects();
    },
    methods: {
      async getProjects() {
        const [{ data }, { data: assignedData }] = await Promise.all([
          api.baseApi(
            {
              collectionRuleId: this.updateRow?.id,
            },
            'noAssignProjects'
          ),
          api.baseApi(
            {
              collectionRuleId: this.updateRow?.id,
            },
            'assignedProjects'
          ),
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
      // 点击项目请求房间列表事件
      async getRooms(projectId) {
        this.projectId = projectId;
        this.roomList = this.projectList[projectId]?.roomList ?? (await this.queryRooms(projectId));
      },
      async queryRooms(projectId) {
        const [{ data = [] }, { data: assignedData }] = await Promise.all([
          api.baseApi(
            {
              collectionRuleId: this.updateRow?.id,
              projectId,
            },
            'noAssignRooms'
          ),
          api.baseApi(
            {
              collectionRuleId: this.updateRow?.id,
              projectId,
              pageNo: 1,
              pageSize: 3000, // 这里应该查所有，暂时只查3000条
            },
            'assignedRooms'
          ),
        ]);
        assignedData?.records?.forEach((room) => {
          room.isAssigned = true;
          data.push(room);
        });
        data.sort((a, b) => (a.planHouseId > b.planHouseId ? 1 : -1));
        this.projectList[projectId].roomList = data; // 请求过一次的房屋列表存在对应的物业项目中
        return data;
      },

      // 物业项目复选框勾选/取消事件
      async selectProject(item) {
        const isCheck = !item.isCheck;
        this.$set(item, 'isCheck', isCheck);
        this.$set(item, 'isIndeterminate', false);

        if (isCheck) {
          const data = this.projectList[item.projectId]?.roomList ?? (await this.queryRooms(item.projectId));
          const obj = {};
          (data || []).forEach((room) => {
            obj[room.planHouseId] = room;
          });
          this.selectData[item.projectId] = obj;
        } else {
          delete this.selectData[item.projectId];
        }
        if (item.projectId !== this.projectId) {
          this.roomList = [];
        } else {
          this.roomList.push();
        }
        this.projectId = item.projectId;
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

        const diffNum = this.roomList.length - Object.keys(this.selectData[this.projectId]).length;
        const obj = this.projectList[this.projectId];
        if (diffNum === this.roomList.length) {
          delete this.selectData[this.projectId];
          this.$set(this.projectList, this.projectId, { ...obj, isCheck: false, isIndeterminate: false });
        } else if (diffNum === 0) {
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
                'distribute'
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
    width: calc(#{$panelWidth * 2});
    height: 400px;
  }
  .allocate-page {
    width: calc(#{$panelWidth * 2});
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
      color: #1b355a;
      line-height: 20px;
      box-sizing: border-box;
      &:first-child {
        border-right: none;
      }
    }
  }
</style>
