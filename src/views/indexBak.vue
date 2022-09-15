<template>
  <div class="dashboard">
    <vxe-table-template
      :max-height="maxHeight"
      :table-data="tableData"
      :page-data="pageData"
      :is-loading="isLoading"
      @pageChange="pageChange"
      :pad="15"
    >
      <template #top>
        <vxe-column type="seq" width="60"></vxe-column>
        <vxe-column field="name" title="Name"></vxe-column>
        <vxe-column
          field="sex"
          title="Sex"
          :filters="[
            { value: 'Women', label: '女' },
            { value: 'Man', label: '男' },
          ]"
          :formatter="formatterSex"
        ></vxe-column>
        <vxe-column field="age" title="Age"></vxe-column>
        <vxe-column title="操作" fixed="right" width="200">
          <template #default="{ row }">
            <el-button type="text" size="mini" @click="handleClick(row)">按钮1</el-button>
            <el-button type="text" size="mini">按钮2</el-button>
          </template>
        </vxe-column>
      </template>
    </vxe-table-template>
    <!-- <h2>欢迎使用{{ systemInfo.title }}</h2>
      <img :src="bgImg" /> -->
  </div>
</template>

<script>
  import { mapState } from 'vuex';
  import bgImg from '@/assets/index.png';
  import VxeTableTemplate from '@/components/VxeTableTemplate/index.vue';

  export default {
    name: 'home',
    components: {
      VxeTableTemplate,
    },
    data() {
      return {
        bgImg,
        tableData: [],
        pageData: {
          currentPage: 1,
          pageSize: 100,
        },
        isLoading: false,
        maxHeight: 0,
      };
    },
    mounted() {
      this.isLoading = true;
      setTimeout(() => {
        this.mockList(1000).then((data) => {
          this.isLoading = false;
          this.tableData = [...data];
          this.pageData.total = data.length;
          this.calcMaxHeight();
        });
      }, 1000);
    },
    computed: {
      ...mapState({
        systemInfo: (state) => state.menu.systemInfo,
      }),
    },
    methods: {
      mockList(size) {
        return new Promise((resolve) => {
          const list = [];
          for (let index = 0; index < size; index++) {
            list.push({
              name: `名称${index}`,
              sex: 'Man',
              num: 123,
              age: 18,
              num2: 234,
              rate: 3,
              address: 'shenzhen',
            });
          }
          resolve(list);
        });
      },
      formatterSex({ cellValue }) {
        return cellValue === 'Man' ? '男' : '女';
      },
      handleClick(row) {
        console.log(row);
      },
      pageChange(msg) {
        this.pageData.currentPage = msg.currentPage;
        this.pageData.pageSize = msg.pageSize;
      },
      /* 计算maxHeight */
      calcMaxHeight() {
        const windowH = document.documentElement.clientHeight;
        const topH = parseInt(document.querySelector('.page_wrap').getBoundingClientRect().top, 10);
        this.maxHeight = windowH - topH - 50;
      },
    },
  };
</script>

<style lang="scss" scoped>
  .dashboard {
    text-align: center;
    background: #fff;
    height: calc(100vh - 120px);
    // display: flex;
    // justify-content: center;
    // align-items: center;
    h2 {
      font-size: 18px;
      text-align: center;
      color: #666666;
    }
    img {
      margin-top: -50px;
    }
  }
</style>
