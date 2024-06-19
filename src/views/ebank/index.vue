<template>
  <div>
    <div class="header flex-between">
      <div class="title-icon"></div>
      <el-button type="text" @click="loginout">退出登录</el-button>
    </div>
    <div class="content">
      <elm-form
        class="pt-15"
        :ref-obj.sync="formData.ref"
        :data="formData.data"
        :field-list="formData.fieldList"
        :rules="{}"
        :list-type-info="listTypeInfo"
        inline
        label-position="left"
        label-width="auto"
        @handleEvent="handleEvent"
      >
      </elm-form>
      <div class="print-template-dom">
        <div v-loading="loading">
          <div v-if="htmlContent" class="flex-between pt-5 pb-15" style="color: #333">
            <div class="flex-between">
              <div class="sub-icon mr-10"></div>
              <span style="font-weight: 600; font-size: 20px" ref="title"></span>
            </div>
            <span>客户代码：<span ref="customerID"></span> | 房屋编号：<span ref="loudongName"></span></span>
          </div>
          <div v-if="htmlContent" id="checkPageCompleteJs" v-html="htmlContent" ref="content"></div>
          <el-empty v-else description="暂无数据"></el-empty>
        </div>
      </div>
    </div>
    <span class="footer flex-center">
      <el-button @click="handleClick('cancel')">取消</el-button>
      <el-button type="primary" @click="handleClick('save')" :disabled="disabled">网银支付</el-button>
    </span>
  </div>
</template>

<script>
  import { mapActions, mapState } from 'vuex';
  import { unifiedURI } from 'configs/baseUrl';
  import Api from './service/api';
  import { paymentNoticePreview } from '@/api/common';
  import { formatTime } from '@/utils/util.js';
  import { setToken, removeToken } from '@/utils/auth';

  export default {
    data() {
      return {
        listTypeInfo: {
          tenantList: [],
          projectList: [],
          buildingsList: [],
          roomNoList: [],
          customerList: [],
        },
        formData: {
          ref: null,
          data: {
            tenantId: '',
            projectId: '',
            buildingId: '',
            roomId: '',
            customerId: '',
          },
          fieldList: [
            {
              label: '租户',
              value: 'tenantId',
              type: 'select',
              list: 'tenantList',
              event: 'tenantId',
              defaultProps: {
                label: 'name',
                value: 'id',
              },
              el: {
                filterable: true,
                clearable: false,
              },
            },
            {
              label: '物业项目',
              value: 'projectId',
              type: 'select',
              list: 'projectList',
              event: 'projectId',
              defaultProps: {
                label: 'label',
                value: 'value',
              },
              el: {
                filterable: true,
                clearable: false,
                // disabled: true,
              },
            },
            {
              label: '楼栋单元',
              value: 'buildingId',
              type: 'select',
              list: 'buildingsList',
              event: 'buildingId',
              defaultProps: {
                label: 'label',
                value: 'value',
              },
              el: {
                clearable: false,
                filterable: true,
              },
            },
            {
              label: '房屋',
              value: 'roomId',
              type: 'select',
              list: 'roomNoList',
              event: 'roomId',
              defaultProps: {
                label: 'roomNo',
                value: 'id',
              },
              el: {
                clearable: false,
                filterable: true,
              },
            },
            {
              label: '客户',
              value: 'customerId',
              type: 'select',
              list: 'customerList',
              event: 'customerId',
              defaultProps: {
                label: 'name',
                value: 'id',
              },
              el: {
                clearable: false,
                filterable: true,
              },
            },
          ],
        },
        loading: false,
        htmlContent: ``,
        disabled: true,
      };
    },
    computed: {
      ...mapState('user', ['userData']),
    },
    async created() {
      const { data: tenantList } = await Api.fetch({ isOwner: 1 }, 'getListTenant');
      this.listTypeInfo.tenantList = tenantList;
      const tenant = tenantList.find(({ id }) => id === this.userData.tenantId);
      if (tenant) {
        this.formData.data.tenantId = tenant.id;
      } else {
        const tenantId = tenantList[0]?.id;
        if (tenantId != null) {
          this.formData.data.tenantId = tenantId;
          await this.switchTenant();
        }
      }
      await this.getProjectList();
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
      async switchTenant() {
        const {
          data: { token },
        } = await Api.fetch({ account: this.userData.account, tenantId: this.formData.data.tenantId }, 'switchTenant');
        setToken(token);
      },
      async getProjectList() {
        const { data: projectList } = await Api.fetch({}, 'projectListByCurrentOwner');
        this.listTypeInfo.projectList = projectList
          .filter((item) => item.tenantId === this.formData.data.tenantId)
          .map((item) => ({ label: item.name, value: item.id }));
        this.formData.data.projectId = this.listTypeInfo.projectList[0]?.value;
        this.handleEvent('projectId');
      },
      async getBuildingsList() {
        const { data: userHouse } = await Api.fetch({}, 'userHouse');
        this.userHouse = userHouse.filter((item) => item.projectId === this.formData.data.projectId);
        const buildingsList = {};
        this.userHouse.forEach((item) => {
          if (!buildingsList[item.buildingId]) {
            buildingsList[item.buildingId] = {
              label: item.buildingName,
              value: item.buildingId,
            };
          }
        });
        this.listTypeInfo.buildingsList = Object.values(buildingsList);
        this.formData.data.buildingId = this.listTypeInfo.buildingsList[0]?.value;
        console.log(this.listTypeInfo.buildingsList);
      },
      async getRoomNoList() {
        const roomNoList = {};
        this.userHouse.forEach((item) => {
          if (item.buildingId === this.formData.data.buildingId && !roomNoList[item.spaceId]) {
            roomNoList[item.spaceId] = {
              roomNo: item.spaceName,
              id: item.spaceId,
            };
          }
        });
        this.listTypeInfo.roomNoList = Object.values(roomNoList);
        this.formData.data.roomId = this.listTypeInfo.roomNoList[0]?.id;
        console.log(this.listTypeInfo.roomNoList);
      },
      async getCustomerList() {
        const customerList = {};
        this.userHouse.forEach((item) => {
          if (
            item.buildingId === this.formData.data.buildingId &&
            item.spaceId === this.formData.data.roomId &&
            !customerList[item.customerId]
          ) {
            customerList[item.customerId] = {
              name: item.customerName,
              id: item.customerId,
            };
          }
        });
        this.listTypeInfo.customerList = Object.values(customerList);
        this.formData.data.customerId = this.listTypeInfo.customerList[0]?.id;
      },
      async preview() {
        try {
          this.loading = true;
          const { chargeObjectId, chargeObjectName, chargeObjectType, projectId, customerSourceId, customerType } =
            this.formData.data;
          const { data } = await paymentNoticePreview({
            chargeObjectId,
            chargeObjectName,
            chargeObjectType,
            projectId,
            customerId: customerSourceId,
            customerType,
          });
          console.log(data);
          this.htmlContent = data.contentHtml;
          this.disabled = false;
          this.loading = false;
          this.$nextTick(() => {
            const proName = this.$refs.content.querySelector('.proName').innerText;
            const monthTitle = this.$refs.content.querySelector('.monthTitle').innerText;
            const loudongName = this.$refs.content.querySelector('.loudongName').innerText;
            this.$refs.title.innerText = `${proName} | ${monthTitle}收费通知单`;
            this.$refs.customerID.innerText = this.formData.data.customerId;
            this.$refs.loudongName.innerText = loudongName;
          });
        } catch (error) {
          this.htmlContent = '';
          this.disabled = true;
          this.loading = false;
        }
      },
      getAllPayOrders(list) {
        const [payOrders, payPenals] = [[], []];
        let payAmount = this.Big(0);
        list?.forEach((item) => {
          payAmount = payAmount.plus(item.totalPendingAmount);
          item.billItems.forEach((tmp) => {
            payOrders.push(...tmp.unPayOrderList.filter((i) => this.Big(i.orderLineAmount).toNumber() > 0));
            if (Number(tmp.penalAmount)) {
              payPenals.push(...tmp.unPayPenalList);
            }
          });
        });
        return { payOrders, payPenals, payAmount: payAmount.toNumber() };
      },
      async handleEvent(ev) {
        switch (ev) {
          case 'tenantId':
            await this.switchTenant();
            await this.getProjectList();
            break;
          case 'projectId':
            await this.getBuildingsList();
            if (!this.inited) {
              this.handleEvent('buildingId');
            } else {
              this.formData.data.buildingId = null;
              this.formData.data.roomId = null;
              this.formData.data.customerId = null;
            }
            break;
          case 'buildingId':
            await this.getRoomNoList();
            if (!this.inited) {
              this.handleEvent('roomId');
            } else {
              this.formData.data.roomId = null;
              this.formData.data.customerId = null;
            }
            break;
          case 'roomId':
            this.getCustomerList();
            if (!this.inited) {
              this.handleEvent('customerId');
            } else {
              this.formData.data.customerId = null;
            }
            break;
          case 'customerId':
            const house = this.userHouse.find(
              (item) =>
                item.buildingId === this.formData.data.buildingId &&
                item.spaceId === this.formData.data.roomId &&
                item.customerId === this.formData.data.customerId
            );
            if (house) {
              this.inited = true;
              this.formData.data.chargeObjectId = house.chargeObjectId;
              this.formData.data.chargeObjectType = house.chargeObjectType;
              this.formData.data.chargeObjectName = house.fullName;
              this.formData.data.customerType = house.customerType;
              this.formData.data.customerName = house.customerName;
              this.formData.data.masterOwnerId = house.masterOwnerId;
              this.formData.data.customerSourceId = house.customerSourceId;
              this.preview();
            }
            break;

          default:
            break;
        }
      },
      async handleClick(ev) {
        const { projectId, customerSourceId, customerType, chargeObjectId, chargeObjectType, customerName } = this.formData.data;
        switch (ev) {
          case 'save':
            const {
              data: { billDetails },
            } = await Api.fetch(
              {
                projectId,
                chargeObjectId,
                chargeObjectType,
                customerId: customerSourceId,
                customerType,
                customerName,
                nonCodeFlag: true,
              },
              'bill'
            );
            const { payOrders, payPenals, payAmount } = this.getAllPayOrders(billDetails);
            console.log({ payOrders, payPenals, payAmount });
            const {
              data: [serialNo],
            } = await Api.fetch({}, 'getSerialNo', { method: 'get' });
            const { userName, employeeId } = this.$store.state.user.userData;
            const { data } = await Api.fetch(
              JSON.stringify({
                projectId,
                payChannel: 'PAY_KUAIQIAN',
                payWay: 'KQWY_PAY',
                submitTime: formatTime(new Date()),
                serialNo,
                payAmount,
                chargeChannel: 'WEB',
                terminalIp: '192.168.4.48',
                oldSys: false,
                sharingDataList: [],
                payOrders,
                payPenals,
                chargeBusinessType: 'NORMAL',
                advanceType: 'NORMAL',
                paySubChannel: '14',
                customerId: customerSourceId,
                customerType,
                chargeObjectId,
                chargeObjectType,
                chargeEmployeeId: employeeId,
                payUser: userName,
                payeeUser: userName,
              }),
              'payRequest'
            );
            window.open(data, '_self');
            break;
          case 'cancel':
            window.close();
            break;

          default:
            break;
        }
      },
      loginout() {
        removeToken();
        window.location.replace(`${unifiedURI()}#/owner-login?redirect=${window.encodeURIComponent(window.location.href)}`);
      },
    },
  };
</script>

<style scoped lang="scss">
  .header {
    background: #f5f9fb;
    height: 48px;
    line-height: 48px;
    padding-left: calc(50% - 604px);
    padding-right: calc(50% - 604px);
    font-size: 24px;
    font-weight: 600;
    color: #444444;
    .title-icon {
      width: 84px;
      height: 32px;
      background: url('@/assets/img/title_icon.png') no-repeat;
      background-size: cover;
    }
  }
  .content {
    width: 1218px;
    margin: 0 auto;
    padding-bottom: 100px;
    ::v-deep {
      .el-form-item {
        .el-form-item__label-wrap {
          margin-left: 0px !important;
        }
        &:last-child {
          margin-right: 0;
        }
      }
    }
    .sub-icon {
      width: 24px;
      height: 24px;
      background: url('@/assets/img/sub_icon.png') no-repeat;
      background-size: cover;
    }
  }
  .footer {
    position: fixed;
    width: 100%;
    left: 0;
    bottom: 0;
    background: #f5f9fb;
    box-shadow: inset 0px 1px 0px 0px #eeeeee;
    padding: 15px 0;
    .el-button {
      width: 120px;
      height: 42px;
    }
    .el-button--primary {
      background: #14c9cc;
      border-color: #14c9cc;
      &:hover {
        background: #41d3d5;
        border-color: #41d3d5;
      }
      &.is-disabled {
        background: #84e1e3;
        border-color: #84e1e3;
      }
    }
  }
  .print-template-dom ::v-deep {
    padding: 0;
    .TopHead {
      display: none;
    }
    .receipt-title {
      display: none;
    }

    .receipt-table {
      tr {
        height: 36px;
      }
      td {
        border: none;
        padding: 0 10px;
        border-right: 1px solid #eee;
        border-bottom: 1px solid #eee;
        text-align: center;
        color: #555;
        font-size: 14px !important;
      }
      thead td {
        background: #f5f9fb;
        color: #333;
        font-weight: 600;
      }
      td[valign='top'] {
        p {
          line-height: 36px;
        }
      }
    }

    table {
      border-left: 1px solid #eee;
      border-top: 1px solid #eee;
      border-collapse: unset;
    }
  }
  .el-button--text {
    color: #14c9cc;
  }
</style>
<style lang="scss">
  @import '@/components/PrintTemplate/common.scss';
</style>
