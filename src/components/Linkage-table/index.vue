<template>
  <div>
    <el-table
      :data="JZPFData"
      ref="JZPFData"
      v-loading="JZPFData_loading"
      border
      :span-method="objectJBXXMethod"
      height="calc(90vh - 140px)"
      :header-cell-style="{ background: '#deebff', color: '#606266' }"
      highlight-current-row
    >
      <!-- <el-table-column prop="projectStage" label="项目阶段" min-width="120">
        <template slot-scope="scope">
          <el-checkbox
            :disabled="allDisabled"
            v-model="scope.row.projectCheck"
            @change="projectStageChange(scope.row, scope.row.projectCheck)"
          >
          </el-checkbox>
          {{ scope.row.projectStage }}
        </template>
      </el-table-column> -->
      <!-- <el-table-column prop="implementation" label="实施阶段" min-width="120">
        <template slot-scope="scope">
          <el-checkbox :disabled="allDisabled" v-model="scope.row.implementationCheck"> </el-checkbox>
          {{ scope.row.implementation }}
        </template>
      </el-table-column> -->
      <el-table-column prop="content" label="建设内容" min-width="180">
        <template slot-scope="scope">
          <el-checkbox
            :disabled="allDisabled"
            v-model="scope.row.contentCheck"
            @change="contentChange(scope.row, scope.row.contentCheck)"
          ></el-checkbox>
          {{ scope.row.content }}
        </template>
      </el-table-column>
      <el-table-column prop="title" label="批复标题" min-width="120">
        <template slot-scope="scope">
          <el-checkbox :disabled="allDisabled" v-model="scope.row.implementationCheck"> </el-checkbox>
          {{ scope.row.implementation }}
          <div>{{ scope.row.title }}</div>
        </template>
      </el-table-column>
      <el-table-column prop="documentNum" label="批复文号" min-width="120">
        <template slot-scope="scope">
          <el-checkbox :disabled="allDisabled" v-model="scope.row.implementationCheck"> </el-checkbox>
          <el-input v-model="scope.row.documentNum" v-if="!allDisabled" size="mini"></el-input>
          <div v-else>{{ scope.row.documentNum }}</div>
        </template>
      </el-table-column>
      <el-table-column prop="unit" label="批复单位" min-width="120">
        <template slot-scope="scope">
          <el-input v-model="scope.row.unit" v-if="!allDisabled" size="mini"></el-input>
          <div v-else>{{ scope.row.unit }}</div>
        </template>
      </el-table-column>
      <el-table-column prop="summary" label="内容摘要" min-width="120">
        <template slot-scope="scope">
          <el-input v-model="scope.row.summary" v-if="!allDisabled" size="mini"></el-input>
          <div v-else>{{ scope.row.summary }}</div>
        </template>
      </el-table-column>
      <el-table-column prop="value1" label="上传/查看" min-width="120">
        <template>
          <el-button type="primary" plain size="mini">上传</el-button>
          <el-button type="primary" plain size="mini">查看</el-button>
        </template>
      </el-table-column>
    </el-table>
  </div>
</template>

<script>
  export default {
    name: 'LinkageTable',

    data() {
      return {
        JZPFData_loading: false,
        allDisabled: false,
        JZPFData: [
          {
            itemStage: '审批',
            implementStage: '*规划',
            content: '***',
            endtime: '2020',
          },
          {
            itemStage: '审批',
            implementStage: '*规划',
            content: '***',
            endtime: '2020',
          },
          // {
          //   itemStage: '审批',
          //   implementStage: '*规划',
          //   content: '***',
          //   endtime: '2020',
          // },
          // {
          //   itemStage: '审批',
          //   implementStage: '*建议书',
          //   content: '***',
          //   begintime: '2019',
          //   endtime: '2020',
          // },
          // {
          //   itemStage: '审批',
          //   implementStage: '*规模',
          //   content: '***',
          //   begintime: '2019',
          //   endtime: '2020',
          // },
          // {
          //   itemStage: '审批',
          //   implementStage: '*报告',
          //   content: '***',
          //   begintime: '2019',
          //   endtime: '2020',
          // },
          // {
          //   itemStage: '审批',
          //   implementStage: '*报告',
          //   content: '***',
          //   begintime: '2019',
          //   endtime: '2020',
          // },
        ],
      };
    },

    mounted() {},

    methods: {
      getJBXXTableData() {
        const spanOneArr = [];
        const spanTwoArr = [];
        let concatOne = 0;
        let concatTwo = 0;
        this.JZPFData.forEach((item, index) => {
          if (index === 0) {
            spanOneArr.push(1);
            spanTwoArr.push(1);
          } else {
            if (item.itemStage === this.JZPFData[index - 1].itemStage) {
              // 第一列需合并相同内容的判断条件
              spanOneArr[concatOne] += 1;
              spanOneArr.push(0);
            } else {
              spanOneArr.push(1);
              concatOne = index;
            }
            if (item.implementStage === this.JZPFData[index - 1].implementStage) {
              // 第二列和第16列需合并相同内容的判断条件
              spanTwoArr[concatTwo] += 1;
              spanTwoArr.push(0);
            } else {
              spanTwoArr.push(1);
              concatTwo = index;
            }
          }
        });
        return {
          one: spanOneArr,
          two: spanTwoArr,
        };
      },
      objectJBXXMethod({ rowIndex, columnIndex }) {
        if (columnIndex === 0) {
          const _row = this.getJBXXTableData(this.JZPFData).one[rowIndex];
          const _col = _row > 0 ? 1 : 0;
          return {
            rowspan: _row,
            colspan: _col,
          };
        }
        if (columnIndex === 1 || columnIndex === 15) {
          const _row = this.getJBXXTableData(this.JZPFData).two[rowIndex];
          const _col = _row > 0 ? 1 : 0;
          return {
            rowspan: _row,
            colspan: _col,
          };
        }
      },

      // 选择一条建设内容,则前面的实施阶段则勾选上
      contentChange(row, checkVal) {
        // 判断建设内容勾选了几条，如果勾选条数大于0则勾选，否则移除
        let checkNum = 0;
        this.JZPFData.forEach((item) => {
          if (item.implementStage === row.implementStage) {
            checkNum += item.contentState ? 1 : 0;
          }
          // 将建设内容勾选条对应的实施阶段进行勾选
          if (item.implementStage === row.implementStage && checkVal) {
            item.implementStageState = true;
          }
        });
        // 将建设内容整组未勾选的实施阶段进行去掉
        this.JZPFData.forEach((item) => {
          if (item.implementStage === row.implementStage && checkNum <= 0) {
            item.implementStageState = false;
          }
        });
      },
    },
  };
</script>

<style lang="scss" scoped></style>
