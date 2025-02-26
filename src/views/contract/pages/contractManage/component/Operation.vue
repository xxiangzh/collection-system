<template>
  <div class="operate-button">
    <el-tabs v-model="curTab" class="tabs-line" @tab-click="tabClick">
      <el-tab-pane
        v-for="({ contractStatusText, contractStatus, total }, index) in statistData"
        :key="index"
        :label="contractStatusText"
        :name="contractStatus"
      >
        <div slot="label">
          {{ contractStatusText
          }}<span class="tabTotalCount" v-if="contractStatus === 'RENEWING' || contractStatus === 'NOSUBMIT'">{{ total }}</span>
        </div>
      </el-tab-pane>
    </el-tabs>

    <div class="mt-15 mb-15">
      <elm-buttons
        :groupOptions="{}"
        :buttons="[
          {
            name: '新建',
            type: 'primary',
            icon: 'el-icon-plus',
            permission: 'CREATE',
            click: () => {
              $router.push(`${$route.path}/detail/add`);
            },
          },
          {
            name: '下载合同模板',
            click: () => {
              exportTemplate();
            },
            permission: 'DOWNLOAD_CONTRACT',
            group: 'download',
          },
          { name: '导入', permission: 'IMPORT_CONTRACT', group: 'upload', click: ({ file }) => handleUpload({ file }) },
        ]"
      ></elm-buttons>
      <!-- <el-button type="primary" icon="el-icon-plus" v-permission="'CREATE'" @click="$router.push(`${$route.path}/detail/add`)"
        >新建</el-button
      >
      <el-button @click="exportTemplate()" v-permission="'DOWNLOAD_CONTRACT'">下载合同模板</el-button>
      <el-upload
        action="#"
        style="display: inline-block; margin: 0 10px"
        :http-request="({ file }) => handleUpload({ file })"
        :show-file-list="false"
      >
        <el-button v-permission="'IMPORT_CONTRACT'">导入</el-button>
      </el-upload> -->
    </div>
  </div>
</template>

<script>
  import { mapState, mapActions } from 'vuex';
  import { SET_SEARCH_KEYS } from '@/store/mutation-types/common';
  import { useProject } from '@/hooks/event/useProject';

  export default {
    name: 'Operation',
    data() {
      return {
        curTab: '0',
      };
    },
    props: {
      formData: {
        default: () => {},
      },
    },
    computed: {
      ...mapState({
        statistData: (state) =>
          state.statistics.statistData?.sort?.((a, b) => {
            const arr = ['RENEWING', 'NOSUBMIT', 'NEW', 'RENEW', 'MODIFIED', 'TERMINATED', 'EXPIRED', 'ALL'];
            return arr.indexOf(a.contractStatus) > arr.indexOf(b.contractStatus) ? 1 : -1;
          }) ?? [],
      }),
      keywords: {
        get() {
          return this.$store.state.common.keywords;
        },
        set(value) {
          this.$store.commit(`common/${SET_SEARCH_KEYS}`, value);
        },
      },
    },
    watch: {
      'keywords.contractStatus': {
        handler(val) {
          if (val) {
            this.curTab =
              this.statistData?.length > 0 && this.statistData.map((i) => i.contractStatus).includes(val) ? val : 'ALL';
          } else {
            this.$set(this.keywords, 'contractStatus', this.curTab === 'ALL' ? null : this.curTab);
          }
          this.$emit('changeForm', {
            data: { contractStatus: val || (this.curTab === 'ALL' ? null : this.curTab) },
            noInitParams: this.curTab === 'ALL' ? {} : { contractStatus: this.curTab },
          });
        },
      },
      '$route.query.contractStatus': {
        handler(val) {
          if (!val) {
            // 点击左侧菜单时会重置地址栏参数，通过跳转保证地址栏参数不变
            this.$router.replace({
              query: {
                contractStatus: this.curTab,
              },
            });
          }
        },
      },
      curTab(val) {
        if (this.statistData.length > 0 && this.statistData.find((v) => v.contractStatus === val)) {
          // 切换tab时修改地址栏参数
          this.$router.replace({
            query: {
              contractStatus: val,
            },
          });
        }
      },
    },
    activated() {
      if (this.statistData.length > 0 && this.statistData.find((v) => v.contractStatus === this.curTab)) {
        this.$router.replace({
          query: {
            contractStatus: this.curTab,
          },
        });
      }
    },
    methods: {
      ...mapActions('statistics', ['getStatisticData']),
      ...mapActions('table', ['getTableData']),
      ...mapActions('upload', ['exportFile', 'exportTemplate', 'upload']),
      async handleUpload({ file }) {
        await this.upload({ file });
        this.$store.dispatch(`table/getTableData`);
      },
      // 设置contractStatus为默认参数，并更新搜索筛选中contractStatus
      keywordsFun() {
        this.$emit('changeForm', {
          data: { contractStatus: this.curTab === 'ALL' ? null : this.curTab },
          noInitParams: this.curTab === 'ALL' ? {} : { contractStatus: this.curTab },
        });
        this.$store.dispatch(`common/defaultQuery`, {
          contractStatus: this.curTab === 'ALL' ? null : this.curTab,
          projectId: useProject().projectId,
        });
      },
      tabClick() {
        this.keywordsFun();
        this.getTable();
        this.getStatisticData();
      },
      getTable() {
        // 后端接口中contractStatus条件为空报错，传null
        this.$set(this.keywords, 'contractStatus', this.curTab === 'ALL' ? null : this.curTab);
        this.getTableData(this.keywords);
      },
    },
    async created() {
      // 这里的逻辑是得先请求getStatisticData获取tab列表，再根据tab列表第一个获取table数据，tab列表和搜索筛选中contractStatus联动
      await this.getStatisticData({ params: { projectId: useProject().projectId } });
      this.curTab = this.$route.query.contractStatus || Object.values(this.statistData)[0].contractStatus;
      this.keywordsFun();
      this.getTable();
    },
  };
</script>
<style lang="scss" scoped>
  .tabTotalCount {
    padding: 3px 6px;
    margin-left: 4px;
    background: #f55023;
    color: #fff;
    border-radius: 20px;
    font-size: 12px;
  }
  .operate-button {
    margin-bottom: 0;
  }
</style>
