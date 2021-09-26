<template>
  <div>
    <el-dialog
      title="分摊对象"
      lock-scroll
      class="normal-dialog"
      :visible.sync="dialogVisible"
      width="950px"
      @close="handleClick('cancel')"
    >
      <el-form :inline="true" label-position="top" :model="form" class="demo-form-inline">
        <el-form-item label="分摊方案名称" required>
          <el-input :disabled="true" v-model="form.user"></el-input>
        </el-form-item>
        <el-form-item label="分摊方案编码" required>
          <el-input :disabled="true" v-model="form.user2"></el-input>
        </el-form-item>
        <el-form-item label="分摊对象" required>
          <el-select v-model="form.type" placeholder="请选择">
            <el-option v-for="item in shareWaylist" :key="item.value" :label="item.label" :value="item.value"> </el-option>
          </el-select>
        </el-form-item>
      </el-form>
      <elm-table :columns="columns" :data="listData.list"></elm-table>
      <el-button type="primary" plain style="width: 100%" @click="addTableRow">+添加房间号</el-button>
    </el-dialog>
  </div>
</template>

<script lang="jsx">
  import { useDictionary } from '@/hooks/data/useDictsData.js';

  export default {
    name: 'shareObjDialog',
    data() {
      return {
        dialogVisible: true,
        shareWaylist: [], // 分摊方式
        form: {
          user: '1',
          user2: '2',
          type: '',
        },

        columns: [
          {
            // prop: 'phone',
            label: '手机号',
            render: (h, { row }) => {
              return !row.newAdd ? <span>{row.phone}</span> : <el-select> </el-select>;
            },
          },
          {
            // prop: 'name',
            label: '姓名',
            render: (h, { row }) => {
              return !row.newAdd ? <span>{row.name}</span> : <el-select> </el-select>;
            },
          },
          {
            // prop: 'address',
            label: '住址',
            render: (h, { row }) => {
              return !row.newAdd ? <span>{row.address}</span> : <el-select> </el-select>;
            },
          },
          {
            label: '操作',
            width: '350px',
            render: (h, { row }) => {
              return row.newAdd ? (
                <span>
                  <el-button size="mini">保存</el-button>
                  <el-button size="mini">取消</el-button>
                </span>
              ) : (
                <span>
                  <el-button size="mini">删除</el-button>
                </span>
              );
            },
          },
        ],
        listData: {
          list: [
            {
              phone: 15216101212,
              name: '张三',
              sex: 1,
              address: '保利城花园',
            },
            {
              phone: 15216101562,
              name: '李四',
              sex: 0,
              address: '国人大厦',
            },
          ],
        },
      };
    },
    async created() {
      this.shareWaylist = await useDictionary('SHTYPE');
    },
    mounted() {},

    methods: {
      handleClick() {},
      addTableRow() {
        this.listData.list.push({
          newAdd: true,
        });
      },
    },
  };
</script>

<style lang="scss" scoped></style>
