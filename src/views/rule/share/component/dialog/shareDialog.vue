<template>
  <div>
    <el-dialog
      title="分摊对象"
      lock-scroll
      class="normal-dialog"
      :visible.sync="dialogVisible"
      width="768px"
      @close="handleClick('cancel')"
    >
      <el-form :inline="true" label-position="top" :model="form" class="demo-form-inline">
        <el-form-item label="分摊方案名称" required>
          <el-input :disabled="true" v-model="form.name"></el-input>
        </el-form-item>
        <el-form-item label="分摊方案编码" required>
          <el-input :disabled="true" v-model="form.code"></el-input>
        </el-form-item>
        <el-form-item label="分摊对象" required> <el-input :disabled="true" v-model="form.typeText"></el-input> </el-form-item>
      </el-form>
      <elm-table :columns="columns" :data="listData" border></elm-table>
      <el-button type="primary" plain style="width: 100%; margin-top: 10px" @click="addTableRow">+ 添加房间号</el-button>
      <span slot="footer" class="dialog-footer">
        <el-button type="primary" @click="saveAll">保 存</el-button>
        <el-button @click="dialogVisible = false">取 消</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  // import { getSpaceData } from '@/api/select';
  import { useProject } from '@/hooks/event/useProject';
  import { COLUMNS_AREA, COLUMNS_HOME, COLUMNS_LIST_USAGE, COLUMNS_WEIGHT } from '../../constant/dialogColumns';
  import { saveAddRelation, getRelationsList } from '../../service/interactors';

  export default {
    name: 'shareObjDialog',
    props: {
      updateRow: {
        type: Object,
        default: () => {},
      },
    },
    data() {
      return {
        dialogVisible: true,
        form: {
          name: '',
          code: '',
          typeText: '',
        },

        columns: [],
        operation: [
          {
            label: '操作',
            // width: '350px',
            render: (h, { row }) => {
              return row.isSave ? (
                <span>
                  <el-button
                    size="mini"
                    type="text"
                    onClick={() => {
                      this.saveItem(row);
                    }}
                  >
                    确定
                  </el-button>
                  <el-button size="mini" type="delete" onClick={() => this.delRow(row)}>
                    取消
                  </el-button>
                </span>
              ) : (
                <span>
                  <el-button size="mini" type="delete" onClick={() => this.delRow(row)}>
                    删除
                  </el-button>
                </span>
              );
            },
          },
        ],
        weightColumn: [
          {
            label: '权重',
            render: (h, { row }) => {
              return !row.isSave ? (
                <span>{row.weight}</span>
              ) : (
                <el-input
                  value={row.weight}
                  onInput={(e) => {
                    row.weight = e.replace(/[^0-9.]/g, '');
                    this.calTotalArea();
                  }}
                  placeholder=""
                ></el-input>
              );
            },
            showOverflowTooltip: true,
          },
        ],
        roomNumList: {}, // 房间号list对象
        roomList: [
          {
            label: '房间号',
            render: (h, { row }) => {
              return !row.isSave ? (
                <span>{row.spaceName}</span>
              ) : (
                <el-select
                  value={row.label}
                  value-key="id"
                  filterable
                  onChange={(v) => {
                    Object.assign(row, v);
                    this.calTotalArea();
                  }}
                >
                  {Object.keys(this.roomNumList).map((item, index) => {
                    return (
                      <el-option value={this.roomNumList[item]} label={this.roomNumList[item].label} key={index}></el-option>
                    );
                  })}
                </el-select>
              );
            },
            // width: 170,
            showOverflowTooltip: true,
          },
        ],
        listData: [],
      };
    },
    watch: {
      'form.type': {
        handler(val) {
          switch (val) {
            case 'SHTYPE03': // 按户分摊"
              this.columns = this.roomList.concat(COLUMNS_HOME, this.operation);
              break;

            case 'SHTYPE01': // 按面积分摊
              this.columns = this.roomList.concat(COLUMNS_AREA, this.operation);
              break;
            case 'SHTYPE04': // 按户表用量分摊
              this.columns = this.roomList.concat(COLUMNS_LIST_USAGE, this.operation);
              break;
            case 'SHTYPE02': // 按权重分摊
              this.columns = this.roomList.concat(this.weightColumn, COLUMNS_WEIGHT, this.operation);
              break;

            default:
              break;
          }
        },
      },
    },
    async created() {
      this.form = {
        ...this.updateRow,
      };
      const { projectId } = await useProject();
      this.projectId = projectId;
      console.log(this.form.type, 'type');
      const isChart =
        this.form.type === 'SHTYPE04'
          ? {
              apiName: 'getMeterByParam',
              params: { id: this.form.id },
              alias: { label: 'buildFloorRoom', value: 'id' },
              keepRest: true,
            }
          : {
              apiName: 'getSpaceData',
              params: { projectId: 27 }, // TODO: 待切换真实数据
              alias: { label: 'spaceName', value: 'id' },
              keepRest: true,
            };
      this.roomNumList = await this.getSelectData(isChart);
      this.listData = await getRelationsList({ id: this.form.id });
    },
    mounted() {},

    methods: {
      ...mapActions('selects', ['getSelectData']),
      handleClick() {
        this.$emit('input', false);
      },
      // 新增一行 可以同时增加多行
      addTableRow() {
        // let isAdd;
        // this.listData.forEach((el) => {
        //   if (el.newAdd) {
        //     isAdd = true;
        //   }
        // });
        // if (isAdd) return;
        this.listData.push({
          newAdd: true,
          isSave: true,
          weight: '',
          // spaceName: '',
          label: '',
          total: 0,
          index: new Date().getTime() + this.listData.length,
        });
        this.calTotalArea();
      },
      // 删除一行
      delRow(row) {
        if (row.newAdd) {
          this.removeByValue(this.listData, 'index', row.index);
        } else {
          this.removeByValue(this.listData, 'id', row.id);
        }
        this.calTotalArea();
      },
      // 新增行时相关计算
      calTotalArea() {
        let total = 0;
        // console.log(total);
        if (this.form.type === 'SHTYPE01') {
          this.listData.forEach((el) => {
            total += el.buildArea ?? 0;
          });
        } else if (this.form.type === 'SHTYPE02') {
          console.log(this.listData, 'r');
          this.listData.forEach((el) => {
            total += +el.weight ?? 0;
          });
        } else if (this.form.type === 'SHTYPE03') {
          total = this.listData.length;
        }
        this.listData.forEach((el) => {
          el.total = total;
        });
        console.log(this.listData, 'data');
      },
      // 保存单条 TODO: 待优化
      saveItem(row) {
        if (row.label) {
          row.isSave = false;
        }
        if (this.form.type === 'SHTYPE02' && !row.weight) {
          row.isSave = true;
        }
      },
      // 全部保存调用接口
      saveAll() {
        // 如果有还没有保存单条的数据，不允许点击全部保存，调用接口
        const isNotSave = this.listData.every((el) => {
          return !el.isSave;
        });
        if (!isNotSave) {
          this.$message.warning('请先保存或者取消单条数据');
          return;
        }

        // 根据不同的分摊对象   获取不同的分子
        switch (this.form.type) {
          case 'SHTYPE03': // 按户分摊"
            this.listData.forEach((el) => {
              el.molecule = 1;
            });
            break;

          case 'SHTYPE01': // 按面积分摊
            this.listData.forEach((el) => {
              el.molecule = el.buildArea;
            });
            break;
          case 'SHTYPE04': // 按户表用量分摊
            break;
          case 'SHTYPE02': // 按权重分摊
            this.listData.forEach((el) => {
              el.molecule = el.weight;
            });
            break;

          default:
            break;
        }

        const params = {
          list: [],
          shareRuleId: this.form.id,
        };
        // 按户表用量分摊 不可传weight和weightProportion字段
        if (this.form.type === 'SHTYPE04') {
          this.listData.forEach((item) => {
            const obj = {};
            obj.relationId = item.relationId || item.id;
            obj.relationType = item.relationType || item.spaceType;
            params.list.push(obj);
          });
        } else {
          this.listData.forEach((item) => {
            const obj = {};
            obj.weight = (item.molecule / item.total).toFixed(4);
            obj.weightProportion = `${item.molecule}/${item.total}`;
            obj.relationId = item.relationId || item.id;
            obj.relationType = item.relationType || item.spaceType;
            params.list.push(obj);
          });
        }
        saveAddRelation(params);
        this.dialogVisible = false;
      },

      // 根据指定属性删除数组中的对象
      removeByValue(arr, attr, value) {
        let index = 0;
        for (const i in arr) {
          if (arr[i][attr] === value) {
            index = i;
            break;
          }
        }
        arr.splice(index, 1);
      },
    },
  };
</script>

<style lang="scss" scoped>
  .normal-dialog {
    ::v-deep .el-dialog__footer {
      text-align: center;
    }
    .el-dialog__body {
      padding: 25px 40px 20px 40px;
    }
  }
</style>
