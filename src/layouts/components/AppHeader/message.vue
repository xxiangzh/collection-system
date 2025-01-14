<template>
  <div>
    <el-badge v-if="isSFSystem" :value="totalCount" :max="99" :hidden="totalCount === 0" class="item" style="margin-right: 10px">
      <i class="el-icon-bell" style="font-size: 18px; margin-left: 15px; cursor: pointer" @click="showMessageDialog = true" />
    </el-badge>
    <DialogCheck
      v-if="showMessageDialog"
      v-model="showMessageDialog"
      :getErrorList="getErrorList"
      @count="(v) => (messageCount = v)"
    />
  </div>
</template>

<script>
  import { mapState } from 'vuex';
  import DialogCheck from './DialogCheck/index.vue';
  import { getSystemId } from '@/utils/auth';
  import Api from './service/api';

  export default {
    components: {
      DialogCheck,
    },
    data() {
      return {
        messageCount: 0,
        unreadMessageCount: 0,
        showMessageDialog: false,
      };
    },
    computed: {
      ...mapState('user', ['userData']),
      isSFSystem() {
        return getSystemId() === '8';
      },
      totalCount() {
        return this.messageCount + this.unreadMessageCount;
      },
    },
    mounted() {
      if (this.isSFSystem) {
        this.getErrorList().then((value) => {
          this.messageCount = value.tableData.length;
        });

        this.getCount();
        setInterval(this.getCount, 20 * 1000);
      }
    },
    methods: {
      async getErrorList() {
        try {
          const { data } = await Api.baseApi({}, 'dataCheck');
          const tableData = [];
          data.forEach((item) => {
            Object.values(item.result).forEach((i) => {
              if (i.errorDetails) {
                i.errorDetails.forEach((v) => {
                  v.receivableMonth = item.receivableMonth;
                });
                tableData.push(...i.errorDetails);
              }
            });
          });
          return {
            data,
            tableData,
          };
        } catch (error) {
          console.log(error);
        }
      },
      async getCount() {
        if (!this.userData.mobile) return;
        const {
          data: { count },
        } = await Api.getUnreadMessageCount(
          { source: 4, phone: this.userData.mobile, tenant_id: this.userData.tenantId },
          this.userData.mobile
        );
        this.unreadMessageCount = count;
      },
    },
  };
</script>

<style lang="scss" scoped>
  ::v-deep.el-badge.item .el-badge__content {
    line-height: 15px;
  }
</style>
