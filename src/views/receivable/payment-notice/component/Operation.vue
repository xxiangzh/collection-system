<template>
  <div class="operate-button">
    <el-button type="primary" v-permission="'BATCH_PRINT'" @click="handleAction('batchPrint')">批量打印</el-button>
    <el-button @click="prints">批量打印1</el-button>
    <div
      ><ul class="print-ul">
        <li v-for="(item, index) of tableData" :key="index" :id="'printDiv' + index" style="page-break-after: always">
          <div>
            <p>{{ item.date }}</p>
            <p>{{ item.name }}</p>
            <p>{{ item.province }}</p>
            <p>{{ item.city }}</p>
            <p>{{ item.address }}</p>
            <p>{{ item.zip }}</p>
          </div>
        </li>
      </ul>
    </div>
  </div>
</template>

<script>
  import { mapActions } from 'vuex';

  export default {
    name: 'Operation',
    props: {
      params: {
        type: Object,
        default: () => ({}),
      },
    },

    data() {
      return {
        tableData: [
          {
            date: '2016-05-03',
            name: '王小虎',
            province: '上海',
            city: '普陀区',
            address: '上海市普陀区金沙江路 1518 弄',
            zip: 200333,
          },
          {
            date: '2016-05-02',
            name: '王小虎',
            province: '上海',
            city: '普陀区',
            address: '上海市普陀区金沙江路 1518 弄',
            zip: 200333,
          },
          {
            date: '2016-05-04',
            name: '王小虎',
            province: '上海',
            city: '普陀区',
            address: '上海市普陀区金沙江路 1518 弄',
            zip: 200333,
          },
          {
            date: '2016-05-01',
            name: '王小虎',
            province: '上海',
            city: '普陀区',
            address: '上海市普陀区金沙江路 1518 弄',
            zip: 200333,
          },
          {
            date: '2016-05-08',
            name: '王小虎',
            province: '上海',
            city: '普陀区',
            address: '上海市普陀区金沙江路 1518 弄',
            zip: 200333,
          },
          {
            date: '2016-05-06',
            name: '王小虎',
            province: '上海',
            city: '普陀区',
            address: '上海市普陀区金沙江路 1518 弄',
            zip: 200333,
          },
          {
            date: '2016-05-07',
            name: '王小虎',
            province: '上海',
            city: '普陀区',
            address: '上海市普陀区金沙江路 1518 弄',
            zip: 200333,
          },
        ],
      };
    },
    methods: {
      ...mapActions('upload', ['exportFile']),
      // 处理按钮的事件
      handleAction(evName) {
        this.$emit('action', evName);
      },

      prints() {
        const promiseAll = [];
        // const img = [];
        const newWin = window.open('');
        for (let i = 0; i < this.tableData.length; i++) {
          const imageToPrint = document.getElementById(`printDiv${i}`);
          imageToPrint.onload = function () {
            return false;
          };
          newWin.document.write(imageToPrint.outerHTML);
          // promiseAll[i] = new Promise((resolve, reject) => {
          //   img[i] = new Image();
          //   img[i].src = this.tableData[i];
          //   img[i].onload = function () {
          //     // 第i张加载完成
          //     resolve(img[i]);
          //   };
          //   img[i].onerror = function () {
          //     reject(img[i]);
          //   };
          // });
        }
        const styleSheet = `<style>li{list-style:none;display: flex;align-content:
                center;justify-content: space-around;}</style>`;
        // bca-disable-line
        newWin.document.head.innerHTML = styleSheet;
        newWin.document.close();
        newWin.focus();
        // 判断全部图片是否加载成功
        Promise.all(promiseAll)
          .then(() => {
            newWin.print();
            // newWin.close();
          })
          .catch(() => {
            newWin.close();
            // this.$Message.error('图片加载失败');
          });
      },
    },
  };
</script>
<style scoped>
  .print-ul {
    display: none;
    width: 100%;
    list-style: none;
    border: 1px solid #e8e8e8;
  }
</style>
