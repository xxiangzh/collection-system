<template>
  <el-empty description="暂无数据" :image-size="100" v-if="isEmpty" />
  <div v-else v-loading="listLoading">
    <div v-for="(item, index) in list" :key="index">
      <div class="itemLine">
        <span class="itemTitle">数据审核</span>
        <span class="itemTime">{{ item.created_at }}</span>
      </div>
      <div class="itemLine">
        <span class="itemContent ellipsis-multiline">{{ item.content }}</span>
        <span> </span>
      </div>
      <el-button type="text" class="buttonLink" @click="routeLink()">立即查看 ></el-button>
      <el-divider v-if="index !== list.length - 1" />
    </div>
    <el-pagination
      background
      @current-change="getList"
      :current-page.sync="listQuery.pageNo"
      :page-size="listQuery.pageSize"
      :page-sizes="[10]"
      layout="total, prev, pager, next"
      :total="total"
      style="margin-top: 10px"
    />
  </div>
</template>

<script>
  import { mapState } from 'vuex';
  import Api from '../service/api';
  import router from '@/router';

  export default {
    data() {
      return {
        listLoading: false,
        isEmpty: false,
        list: [],
        listQuery: {
          pageNo: 1,
          pageSize: 10,
        },
        total: 0,
      };
    },
    computed: {
      ...mapState('user', ['userData']),
    },
    created() {
      this.getList();
    },
    methods: {
      async getList() {
        if (!this.userData.mobile) return;
        this.listLoading = true;
        try {
          const { pageNo, pageSize } = this.listQuery;
          const {
            data: { list, total },
          } = await Api.getMessageList(
            {
              start: pageNo,
              limit: pageSize,
              source: 4,
              phone: this.userData.mobile,
              tenant_id: this.userData.tenantId,
            },
            this.userData.mobile
          );
          this.list = list;
          this.total = total;
          this.isEmpty = !total;
          this.listLoading = false;
        } catch (error) {
          this.isEmpty = true;
          this.listLoading = false;
        }
      },
      routeLink() {
        this.$emit('input', false);
        router.push({
          path: `/approve/manage`,
          query: {},
        });
      },
    },
  };
</script>

<style lang="scss" scoped>
  .itemLine {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 15px;
    font-size: 14px;
    color: #666666;
    line-height: 20px;

    .itemTitle {
      color: #333333;
    }
    .itemTime {
      color: #999999;
    }
  }
  .buttonLink {
    padding: 0;
    border: 0;
  }
  .ellipsis-multiline {
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    overflow: hidden;
    text-overflow: ellipsis;
  }
</style>
