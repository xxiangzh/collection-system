<template>
  <div class="collection-org" v-loading="isLoading">
    <el-row>
      <el-col :span="24">
        <div class="bg-purple">
          <ul class="collection-org-header">
            <li>广州银联主商户号</li>
          </ul>
          <ul>
            <li>商户号：</li>
            <li>{{ uData.shopperNo }}</li>
          </ul>
          <ul>
            <li>商户名称：</li>
            <li>{{ uData.shopperName }}</li>
          </ul>
          <ul>
            <li>用户名：</li>
            <li>{{ uData.shopperAccount }}</li>
          </ul>
          <div class="collection-org-footer">
            <el-button type="primary" v-permission="'UPDATE'" @click="handleClick('edit')">{{
              uData.id ? '编辑' : '新建'
            }}</el-button>
          </div>
        </div>
      </el-col>
    </el-row>
    <dialog-form v-if="dialogShow" v-model="dialogShow" :update-row="uData"></dialog-form>
  </div>
</template>

<script>
  import { mapState, mapActions } from 'vuex';
  import DialogForm from './component/DialogForm.vue';

  export default {
    components: {
      DialogForm,
    },
    data() {
      return {
        dialogShow: false,
        uData: {},
      };
    },
    computed: {
      ...mapState({
        tableData: (state) => state.table.tableData,
        isLoading: (state) => state.common.isLoading,
      }),
    },
    created() {
      this.getTableList();
    },
    watch: {
      tableData: {
        handler() {
          this.uData = {
            ...this.uData,
            ...this.tableData[0],
          };
        },
        deep: true,
      },
    },
    methods: {
      ...mapActions('table', ['getTableData']),
      async getTableList() {
        await this.getTableData();
      },
      /**
       * @create 新增
       * @edit 修改
       * @delete 删除
       */
      handleClick(action) {
        switch (action) {
          case 'edit':
            this.dialogShow = true;
            break;
          default:
            break;
        }
      },
    },
  };
</script>

<style lang="scss" scoped>
  .collection-org {
    background: #fff !important;
    padding: 15px;
    font-size: 14px;
    color: $--color-text-primary;
    min-height: calc(100vh - 170px);
    .search-form {
      padding: 0px !important;
    }
    .bg-purple {
      padding: 25px;
      background: #f8f8f8;
      min-height: 500px;
      position: relative;
    }
    ul {
      display: flex;
      align-items: center;
      justify-self: start;
      li {
        margin-bottom: 20px;
        &:first-child {
          text-align: right;
          width: 70px;
        }

        &:last-child {
          text-align: right;
          font-weight: bolder;
          padding-left: 24px;
        }
      }
    }
    .w-85 {
      li {
        margin-bottom: 20px;
        &:first-child {
          width: 85px;
          margin-left: -10px;
        }
      }
    }
    &-header {
      margin-bottom: 25px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      li {
        &:first-child {
          font-size: 18px;
          font-weight: bolder;
          width: auto !important;
        }
      }
    }
    &-footer {
      border-top: 1px solid #e2e2e2;
      padding: 15px 0;
      display: flex;
      justify-content: center;
      position: absolute;
      bottom: 0px;
      left: 0px;
      right: 0px;
    }
  }
</style>
