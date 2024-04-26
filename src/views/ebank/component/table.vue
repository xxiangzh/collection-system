<template>
  <div>
    <table cellpadding="0" cellspacing="0">
      <colgroup>
        <col width="160" />
        <col width="160" />
        <col width="100" />
        <col width="60" />
        <col width="60" />
        <col width="60" />
        <col width="100" />
        <col width="100" />
        <col width="100" />
        <col width="100" />
        <col width="100" />
        <col width="100" />
      </colgroup>
      <thead>
        <tr>
          <th>客户名称</th>
          <th colspan="5">郑丹</th>
          <th>托收账号</th>
          <th colspan="3"></th>
          <th>面积(m²)</th>
          <th>117.7500</th>
        </tr>
        <tr>
          <th rowspan="2">收费项目</th>
          <th rowspan="2">收费时段</th>
          <th rowspan="2">计费用量</th>
          <th colspan="3">单价</th>
          <th rowspan="2">本月费用</th>
          <th rowspan="2">往月欠款</th>
          <th rowspan="2">往月结转</th>
          <th rowspan="2">本月应缴</th>
          <th rowspan="2">上次读数</th>
          <th rowspan="2">本次读数</th>
        </tr>
        <tr>
          <th>阶梯1</th>
          <th>阶梯2</th>
          <th>阶梯3</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(item, index) in data.list" :key="index">
          <td>{{ item['收费项目'] }}</td>
          <td>{{ item['收费时段'] }}</td>
          <td>{{ item['计费用量'] }}</td>
          <template v-if="item.isLadderPrice">
            <td>{{ item['阶梯1'] }}</td>
            <td>{{ item['阶梯2'] }}</td>
            <td>{{ item['阶梯3'] }}</td>
          </template>
          <template v-else>
            <td colspan="3">{{ item['单价'] }}</td>
          </template>
          <td>{{ item['本月费用'] }}</td>
          <td>{{ item['往月欠款'] }}</td>
          <td>{{ item['往月结转'] }}</td>
          <td>{{ item['本月应缴'] }}</td>
          <template v-if="index < data.list.length - rrowspan">
            <td>{{ item['上次读数'] }}</td>
            <td>{{ item['本次读数'] }}</td>
          </template>
          <template v-else-if="index === data.list.length - rrowspan">
            <td colspan="2" :rowspan="rrowspan">
              <div class="rrowspan">
                <div>
                  <span>本月费用：</span>
                  <span>9759.00</span>
                </div>
                <div>
                  <span>往月欠款：</span>
                  <span>16909.04</span>
                </div>
                <div>
                  <span>往月违约金：</span>
                  <span>5098.03</span>
                </div>
                <div>
                  <span>本次违约金：</span>
                  <span>24661.03</span>
                </div>
                <div>
                  <span>往月结转：</span>
                  <span></span>
                </div>
                <div>
                  <span>本次实收：</span>
                  <span></span>
                </div>
                <div>
                  <span>预收下月：</span>
                  <span></span>
                </div>
              </div>
            </td>
          </template>
        </tr>
        <tr>
          <td>应缴总计</td>
          <td colspan="9" style="text-align: left">大写：伍万陆仟肆佰伍拾玖元壹角陆分整</td>
          <td colspan="2" style="text-align: left"> （小写）：￥56459.26</td>
        </tr>
        <tr style="height: auto">
          <td>说明</td>
          <td colspan="11">
            <div style="padding: 10px 0; line-height: 25px; text-align: left">
              1、每月5日发放本月的收费通知单，1日-10日为交款时间，10日20日为银行托收时间；2、每月5日发放本月的收费通知单，1日-10日为交款时间，10日20日为银行托收时间；每月5日发放本月的收费通知单，1日-10日为交款时间，10日20日为银行托收时间，每月5日发放本月的收费通知单；3、每月5日发放本月的收费通知单，1日-10日为交款时间，10日20日为银行托收时间；4、每月5日发放本月的收费通知单，1日-10日为交款时间，10日20日为银行托收时间；5、每月5日发放本月的收费通知单，1日-10日为交款时间，10日20日为银行托收时间。
            </div>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script>
  import Mock from 'mockjs';

  const rrowspan = 7;
  export default {
    props: {
      data: {
        type: Object,
        default: () => {
          const data = Mock.mock({
            客户名称: '郑丹',
            托收账号: '',
            面积: '117.7500',

            本月费用: '9759.00',
            往月欠款: '16909.04',
            往月违约金: '5098.03',
            本次违约金: '24661.03',
            往月结转: '',
            本次实收: '',
            预收下月: '',

            '应缴总计（大写）': '伍万陆仟肆佰伍拾玖元壹角陆分整',
            '应缴总计（小写）': '￥56459.26',
            说明: '',

            'list|1-10': [
              {
                收费项目: '居民水费',
                收费时段: '202104 至 202107',
                计费用量: '1000',
                'isLadderPrice|1-2': true,
                单价: ' 0.68',
                阶梯1: '2.67',
                阶梯2: '4.01',
                阶梯3: '8.01',
                本月费用: '7860.52',
                往月欠款: '13902.77',
                往月结转: '',
                本月应缴: '21763.29',
                'isEnergy|1-2': true,
                上次读数: '9000.000',
                本次读数: '10000.000',
              },
            ],
          });
          const energyList = [];
          const notEnergyList = [];
          data.list.forEach((item) => {
            if (item.isEnergy) {
              energyList.push(item);
            } else {
              notEnergyList.push(item);
            }
          });
          return {
            ...data,
            list: energyList.concat(
              notEnergyList,
              Array(
                data.list.length - energyList.length >= rrowspan ? 0 : rrowspan - (data.list.length - energyList.length)
              ).fill({})
            ),
          };
        },
      },
    },
    data() {
      return {
        rrowspan,
      };
    },
  };
</script>

<style lang="scss" scoped>
  table {
    border-left: 1px solid #eee;
    border-top: 1px solid #eee;
  }
  tr {
    height: 36px;
  }
  th,
  td {
    padding: 0 10px;
    border-right: 1px solid #eee;
    border-bottom: 1px solid #eee;
    text-align: center;
    color: #555;
    font-size: 14px;
  }
  th {
    background: #f5f9fb;
    color: #333;
    font-weight: 600;
  }
  .rrowspan {
    line-height: 36px;
    > div {
      display: flex;
      justify-content: space-between;
    }
  }
</style>
