<template>
  <el-dialog
    :title="dialogTitle"
    @close="handleClick('cancel')"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogVisible"
    width="1440px"
  >
    <div class="pl-10 pr-10">
      <elm-form
        :ref-obj.sync="formData.ref"
        :data="form"
        :field-list="formData.fieldList"
        :rules="formData.rules"
        :list-type-info="listTypeInfo"
        label-width="140px"
        class="form-col-4"
        label-position="top"
        @handleClick="handleClick"
      />
      <ApproveAlert :codes="['UPDATE_PRODUCT_RELATION', 'ADD_PRODUCT_RELATION']"></ApproveAlert>
      <elm-table
        border
        :columns="columns"
        :data="tableData"
        :highlight-current-row="false"
        :showPagination="false"
        v-loading="loading"
        :max-height="500"
        ref="table"
      />
      <div
        class="table-row-add"
        @click="addRow"
        v-if="!disabled && updateRow.relationType !== 'CTR' && updateRow.isCustomer !== false && !isLinkMeter"
        ><i class="el-icon-plus"></i>添加收费项</div
      >
    </div>
    <span slot="footer" class="dialog-footer" v-if="updateRow.action === 'editStartTime'">
      <el-button type="primary" @click="handleClick('save')" :disabled="this.tableData.length === 0" v-preventReClick>
        重新生成应收
      </el-button>
      <el-button @click="handleClick('cancel')">取消</el-button>
    </span>
  </el-dialog>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  import ElmPopover from '@/components/Elm-popover/index.vue';
  import ElmBadge from '@/components/Elm-badge/index.vue';
  import { useProject } from '@/hooks/event/useProject';
  import { OR } from '@/enums/commonEnum';
  import { multipliedByHundred, deepClone } from '@/utils/util';
  import { RULES, FIELD_LIST } from '../constant/fields.jsx';
  import {
    feeProductDetail,
    relationAppend,
    isRelationProductTable,
    relationDelete,
    editStartTime,
    getMeterList,
  } from '../service/interactors.js';
  import api from '../service/api';

  export default {
    name: 'DialogForm',
    props: {
      updateRow: {
        type: Object,
        default: () => {},
      },
    },
    data() {
      return {
        dialogVisible: true,
        listTypeInfo: {
          chargeObjectList: [],
        },
        form: {
          chargeObjectId: '',
          chargeObjectText: '',
          chargeObjectType: '',
          chargeObjectNo: '',
          projectName: '',
          projectId: '',
          customerName: '',
        },
        formData: {
          ref: null,
          rules: RULES,
          fieldList: FIELD_LIST,
        },
        columns: [
          {
            label: '收费项',
            prop: 'id',
            width: 170,
            render: (h, { row }) => {
              return row.editStatus ? (
                <el-select
                  v-model={row.productId}
                  disabled={row.isDisabled}
                  placeholder="请选择收费项(必填)"
                  size="mini"
                  filterable
                  onChange={() => this.handleChange(row)}
                >
                  {this.feeList.map((item) => {
                    return (
                      <el-option
                        key={item.id}
                        label={`${item.code ? `(${item.code}) ` : ''}${item.name}`}
                        value={item.id}
                        disabled={item.state === 0}
                      ></el-option>
                    );
                  })}
                </el-select>
              ) : (
                <span>{row.name}</span>
              );
            },
          },
          {
            label: '收费项编码',
            prop: 'code',
            width: 130,
            render: (h, { row }) => <span>{row.code || '-'}</span>,
          },
          // {
          //   label: '仪表号',
          //   prop: 'subMeterNo',
          //   showOverflowTooltip: true,
          //   render: (h, { row }) =>
          //     row.meterNos ? (
          //       <el-popover placement="right" width="400" trigger="click">
          //         <el-table data={row.meters} class="table">
          //           <el-table-column property="meterTypeText" label="类型" />
          //           <el-table-column property="name" label="名称" />
          //           <el-table-column property="no" label="表号" />
          //           <el-table-column property="magnification" label="倍率" />
          //         </el-table>
          //         <el-button slot="reference" type="text" style={{ color: '#5D5F64' }}>
          //           {row.meterNos}
          //           <i name="text" class="el-icon-tickets el-icon--right" />
          //         </el-button>
          //       </el-popover>
          //     ) : (
          //       <span>-</span>
          //     ),
          // },
          {
            label: '是否托收',
            prop: 'isCollection',
            showOverflowTooltip: true,
            render: (h, { row }) => {
              const label = OR[row.isCollection]?.label ?? '';
              return row.editStatus ? <el-input size="mini" v-model={label} disabled /> : <span>{label}</span>;
            },
          },
          {
            label: '违约金比例',
            prop: 'penaltyRatio',
            width: 100,
            render: (h, { row }) => {
              return row.editStatus ? (
                <el-input size="mini" value={`${multipliedByHundred(row.penaltyRatio)}%`} disabled />
              ) : (
                <span>{multipliedByHundred(row.penaltyRatio)}%</span>
              );
            },
          },
          {
            label: '计费方式',
            prop: 'feeRuleName',
            width: 130,
            showOverflowTooltip: true,
            render: (h, { row }) => {
              return row.editStatus ? (
                <el-input size="mini" v-model={row.feeRuleName} disabled />
              ) : (
                <span>{row.feeRuleName}</span>
              );
            },
          },
          {
            label: '仪表',
            prop: 'subMeterIdList',
            width: 170,
            render: (h, { row }) => {
              const value = row.subMeterIdList ?? row.subMeterList?.map((_) => _.id) ?? [];
              const subMeterAllList = row.subMeterAllList?.filter((i) => i.normalFlag !== false || value.includes(i.id));
              return row.editStatus || row.editMagnificationStatus ? (
                <el-select
                  value={value}
                  onChange={(val) => {
                    this.$set(row, 'subMeterIdList', val);
                    /* 关联仪表时无论什么时候选表一个表时都按表的倍率默认写入倍率的框 */
                    if (row.relationType !== 'CTR') {
                      if (val && val.length === 1) {
                        row.magnification = row.subMeterAllList.find((item) => item.id === val[0]).magnification;
                      } else {
                        row.magnification = row.isEnergy ? 1 : '';
                      }
                    }
                  }}
                  disabled={row.isDisabled || !(row.feeRuleId === '4' && row.isEnergy)}
                  placeholder="请选择仪表"
                  size="mini"
                  filterable
                  multiple
                >
                  {subMeterAllList?.map((item) => {
                    return <el-option key={item.id} label={item.name} value={item.id}></el-option>;
                  })}
                </el-select>
              ) : (
                <span>{row.subMeterList?.map((_) => _.name).join(',') || '-'}</span>
              );
            },
          },
          {
            label: '计费面积',
            prop: 'feeArea',
            width: 100,
            showOverflowTooltip: true,
            render: (h, { row }) => {
              // 按面积计费feeRuleId=1
              return (row.editStatus || row.editMagnificationStatus) && parseInt(row.feeRuleId, 10) === 1 && !this.isLinkMeter ? (
                <el-input-number
                  size="mini"
                  controls={false}
                  v-model={row.feeArea}
                  style={{ width: '100%' }}
                  disabled={!this.isEditFeeArea}
                ></el-input-number>
              ) : (
                <span>{parseInt(row.feeRuleId, 10) === 1 ? row.feeArea : '-'}</span>
              );
            },
          },
          {
            label: '计费单价',
            prop: 'priceString',
            showOverflowTooltip: true,
            render: (h, { row }) => <span>{(row.isLadderPrice ? `${row.priceString}` : `${row.price}`) || '-'}</span>,
          },
          {
            label: '仪表号',
            prop: 'subMeterNoList',
            width: 170,
            render: (h, { row }) => {
              return row.editStatus || row.editMagnificationStatus ? (
                <span>
                  {row.subMeterIdList?.map((item) => row.subMeterAllList?.find(({ id }) => item === id)?.no).join(',') || '-'}
                </span>
              ) : (
                <span>{row.subMeterList?.map((_) => _.no).join(',') || '-'}</span>
              );
            },
          },
          {
            label: '仪表类型',
            prop: 'subMeterTypeList',
            width: 80,
            render: (h, { row }) => {
              const length = (row.editStatus || row.editMagnificationStatus ? row.subMeterIdList : row.subMeterList)?.length;
              return <span>{length > 0 ? (length > 1 ? '分表' : '户表') : '-'}</span>;
            },
          },
          {
            label: '倍率',
            prop: 'magnification',
            render: (h, { row }) => {
              const subMeterLength = (row.subMeterIdList ?? row.subMeterList ?? []).length;
              const hasMultiSubMeter = subMeterLength > 1;
              const hasSubMeter = subMeterLength > 0;
              return ((row.editStatus && row.isEnergy) || (row.editMagnificationStatus && row.isEnergy)) &&
                !row.subMeterNo &&
                !hasMultiSubMeter &&
                !this.isLinkMeter ? (
                <el-input-number
                  size="mini"
                  controls={false}
                  v-model={row.magnification}
                  style={{ width: '100%' }}
                  disabled={row.relationType === 'CTR' || hasSubMeter}
                ></el-input-number>
              ) : (
                <span>{row.isEnergy && !hasMultiSubMeter ? row.magnification : '-'}</span>
              );
            },
          },
          {
            label: '状态',
            prop: 'isEnableText',
            width: 100,
            render: (h, { row }) => {
              return <ElmBadge status={row.isEnable ? 'success' : ''} text={row.isEnableText} />;
            },
          },
          {
            label: '开始时间',
            prop: 'effectStartDate',
            width: 180,
            render: (h, { row }) => {
              return (this.updateRow.action === 'editStartTime' || row.editStatus || row.editMagnificationStatus) &&
                !this.isLinkMeter ? (
                <el-date-picker
                  v-model={row.effectStartDate}
                  type="date"
                  style={{ width: '100%' }}
                  valueFormat="yyyy-MM-dd"
                  placeholder="选择开始时间"
                  picker-options={{
                    disabledDate: (time) => {
                      return row.effectEndDate && time.getTime() > new Date(row.effectEndDate).getTime();
                    },
                  }}
                  disabled={row.relationType === 'CTR'}
                />
              ) : (
                <span>{row.effectStartDate}</span>
              );
            },
          },
          {
            label: '终止时间',
            prop: 'effectEndDate',
            width: 180,
            render: (h, { row }) => {
              return (row.editStatus || row.editMagnificationStatus) && !this.isLinkMeter ? (
                <el-date-picker
                  v-model={row.effectEndDate}
                  type="date"
                  style={{ width: '100%' }}
                  valueFormat="yyyy-MM-dd"
                  placeholder="选择终止时间"
                  picker-options={{
                    disabledDate: (time) => {
                      return row.effectStartDate && time.getTime() < new Date(row.effectStartDate).getTime();
                    },
                  }}
                  disabled={row.relationType === 'CTR'}
                />
              ) : (
                <span>{row.effectEndDate}</span>
              );
            },
          },
          {
            label: '操作',
            width: 100,
            prop: 'name',
            fixed: 'right',
            hidden: true,
            render: (h, { $index, row }) => {
              return (
                <div>
                  {!(row.editStatus && row.isDisabled) &&
                    (row.editStatus || row.editMagnificationStatus ? (
                      <div>
                        <el-button type="text" size="medium" on-click={() => this.saveRow(row)}>
                          保存
                        </el-button>
                        <el-button type="delete" size="medium" on-click={() => this.cancelRow(row)}>
                          取消
                        </el-button>
                      </div>
                    ) : (
                      <div>
                        <el-button
                          type="text"
                          size="medium"
                          on-click={async () => {
                            this.$set(
                              row,
                              'subMeterAllList',
                              row.isEnergy
                                ? await getMeterList({ ...this.form, productId: row.productId, meterType: row.meterType })
                                : []
                            );
                            this.$set(
                              row,
                              'subMeterIdList',
                              row.subMeterList?.map((_) => _.id)
                            );
                            this.$set(row, 'editMagnificationStatus', true);
                          }}
                          disabled={this.selectFeeList.find((item) => item.id === row.productId)?.state === 0}
                        >
                          修改
                        </el-button>
                        {!this.isLinkMeter && (
                          <ElmPopover
                            uniqueId={$index}
                            on-confirm={() => this.delRow(row)}
                            {...this.directives.delete}
                            disabled={this.selectFeeList.find((item) => item.id === row.productId)?.state === 0}
                          />
                        )}
                      </div>
                    ))}
                </div>
              );
            },
          },
        ],
        tableData: [],
        rowForm: {
          feeRuleId: '',
          feeRuleName: '',
          id: '',
          isCollection: '',
          isLadderPrice: '',
          ladderPrice: '',
          magnification: undefined,
          name: '',
          penaltyRatio: '',
          price: '',
          productId: '',
          effectStartDate: null,
          effectEndDate: null,
          editStatus: true,
        },
        feeList: [],
        loading: false,
        selectFeeList: [], // 原始全部收费项列表
        copyDataList: ['magnification', 'effectStartDate', 'effectEndDate'],
      };
    },
    computed: {
      dialogTitle() {
        let title = '';
        switch (this.updateRow.action) {
          case 'detail':
            title = '查看关联详情';
            break;
          case 'edit':
            title = '关联详情';
            break;
          case 'editStartTime':
            title = '修改开始时间';
            break;
          default:
            break;
        }
        return title;
      },
      disabled() {
        return this.updateRow.action !== 'edit';
      },
      isEditFeeArea() {
        const btnArr = this.$store.state.menu?.buttonData?.[this.$router.currentRoute.path]?.button || [];
        return btnArr?.includes('EDIT_FEE_AREA');
      },
      isLinkMeter() {
        return !!this.updateRow.isLinkMeter;
      },
    },
    async created() {
      if (this.disabled) {
        this.columns = this.columns.filter((i) => !i.hidden);
      }
      this.form = {
        ...this.form,
        ...this.updateRow,
        projectId: useProject().projectId,
        projectName: useProject().projectName,
      };
      this.selectFeeList = await this.getSelectData({
        apiName: 'feeList',
        params: { projectId: this.form.projectId, orderBuzCode: '01,02' },
        format: false,
      });
      this.isRelationProductTable();
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
      ...mapActions('table', ['getTableData']),
      // 筛选收费项
      getFeeList() {
        const productIds = this.tableData.map((i) => i.productId);
        this.feeList = this.selectFeeList.filter((i) => {
          return !productIds.includes(i.id) && ![2, 3].includes(i.feeRuleId);
        });
      },
      async isRelationProductTable() {
        this.loading = true;
        const data = await isRelationProductTable(this.form);
        this.tableData = data.map((row) => {
          let newItem = {};
          const curItem = this.tableData.find((i) => i.id === row.id);
          if (curItem?.editMagnificationStatus) {
            // 如果还是编辑状态，则保留之前的数据
            newItem = curItem;
          } else {
            this.copyDataList.forEach((i) => {
              row[`copy_${i}`] = row[i];
            });
            newItem = {
              ...row,
              isEdit: false,
            };
          }
          return newItem;
        });
        // 若当前是修改开始时间
        if (this.updateRow.action === 'editStartTime') {
          this.tableData = this.tableData.filter(
            (i) =>
              !i.isEnergy &&
              i.effectStartDate &&
              new Date(i.effectStartDate).getFullYear() === new Date().getFullYear() &&
              new Date(i.effectStartDate).getMonth() === new Date().getMonth()
          );
        }
        this.getFeeList();
        this.loading = false;
      },
      // 更新指定行数据
      async refreshRow(row) {
        this.loading = true;
        const data = await isRelationProductTable(this.form);
        const index = this.tableData.findIndex((i) => i.id === row.id);
        this.$set(this.tableData, index, {
          ...data.find((i) => i.id === row.id),
          editMagnificationStatus: false,
        });
        this.copyDataList.forEach((i) => {
          this.$set(this.tableData, index, {
            ...this.tableData[index],
            [`copy_${i}`]: this.tableData[index][i],
          });
        });
        this.loading = false;
      },
      async handleChange(row) {
        const detail = await feeProductDetail({ ...this.form, productId: row.productId });
        detail.magnification = detail.isEnergy ? 1 : ''; // 能耗默认是1
        // 按面积计费
        if (parseInt(detail.feeRuleId, 10) === 1) {
          const { data } = await api.coreApi({ ...this.form }, 'getArea');
          detail.feeArea = data?.feeArea ?? 0;
        }
        this.$set(this.tableData, this.tableData.length - 1, {
          ...row,
          ...detail,
          subMeterAllList: detail.isEnergy
            ? await getMeterList({ ...this.form, productId: row.productId, meterType: detail.meterType })
            : [],
        });
      },
      // 添加一行
      addRow() {
        if (this.tableData.find((i) => i.editStatus)) return this.$message.error('请保存上一条');
        this.tableData = deepClone([...this.tableData, this.rowForm]);
        setTimeout(() => {
          const tableref = this.$el.querySelector('.el-table__body-wrapper');
          tableref.scrollTop = tableref.scrollHeight;
        }, 100);
      },
      // 每行保存
      async saveRow(row) {
        if (!row.productId) return this.$message.error('请选择收费项');
        if (row.isEnergy && (row.magnification === 0 || row.magnification === '0')) return this.$message.error('倍率不能为0');
        // 新增（批量） : 编辑（单条）
        const pList = row.editStatus ? this.tableData.filter((i) => i.editStatus) : [row];
        try {
          await relationAppend(
            {
              chargeObjects: [this.form],
              productList: pList,
              relationType: row.relationType,
            },
            {
              approveCode: row.editMagnificationStatus ? 'UPDATE_PRODUCT_RELATION' : 'ADD_PRODUCT_RELATION',
            }
          );
          this.$store.dispatch(`statistics/getStatisticData`);
          // 编辑
          if (row.editMagnificationStatus) {
            await this.refreshRow(row);
            row.editMagnificationStatus = false;
          } else {
            // 新增
            this.isRelationProductTable();
          }
        } catch (error) {
          console.log(error);
        }
      },
      // 取消行
      cancelRow(row) {
        // 编辑
        if (row.editMagnificationStatus) {
          row.editMagnificationStatus = false;
          this.copyDataList.forEach((i) => {
            row[i] = row[`copy_${i}`];
          });
        } else {
          // 新增
          this.tableData = this.tableData.filter((i) => !i.editStatus);
        }
      },
      // 删除行
      async delRow(row) {
        await relationDelete({
          chargeObjects: [this.form],
          productIds: [row.productId],
        });
        // 手动更新表格
        const rowIndex = this.tableData.findIndex((i) => i.id === row.id);
        this.tableData.splice(rowIndex, 1);
        this.getFeeList();
      },
      // 处理表单点击事件
      async handleClick(evName) {
        switch (evName) {
          case 'save':
            try {
              // 接口
              await editStartTime({
                ...this.form,
                startDTOList: this.tableData.map((i) => {
                  const { id, productId, effectStartDate } = i;
                  return { id, productId, effectStartDate };
                }),
              });
              this.handleClick('cancel');
              await this.getTableData();
            } catch (error) {
              console.log(error);
            }
            break;
          case 'cancel':
            this.formData.ref.resetFields();
            this.$emit('input', false);
            break;
          default:
            break;
        }
      },
    },
  };
</script>

<style scoped>
  .table-row-add {
    width: 100%;
    padding: 8px 0;
    background: rgba(45, 115, 218, 0.1);
    color: #2d73da;
    text-align: center;
    margin-top: 10px;
    cursor: pointer;
  }
</style>
