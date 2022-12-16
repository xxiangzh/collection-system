/**
 * 表格右侧操作项，超过SHOW_NUM就展开更多
 * 
 * @param {*} h 渲染函数
 * @param {*} BTN_ARR 所有的按钮集合
 * @param {*} SHOW_BTN_ARR 展示的按钮集合（一般是按钮权限判断后的集合）
 * @param {*} SHOW_NUM num个按钮之后显示"更多"
 * @returns 
 */
export function TableHandleMore(h, BTN_ARR, SHOW_BTN_ARR, SHOW_NUM=3) {
  let ELSE_ARR = []
  return (
    <div>
      {
        SHOW_BTN_ARR.map((item, index) => {
          // 当序号小于规定数量SHOW_NUM，或者当“更多”里面只有一项的时候，正常输出
          if(index < SHOW_NUM || (index === SHOW_NUM && SHOW_BTN_ARR.length - index === 1)) {
            return BTN_ARR[item]
          } else {
            ELSE_ARR.push(BTN_ARR[item])
          }
        })
      }
      {
        ELSE_ARR.length > 0 && (
          <el-dropdown style="margin-left: 8px">
            <el-button type="text">
              更多<i class="el-icon-arrow-down el-icon--right"></i>
            </el-button>
            <el-dropdown-menu slot="dropdown" class="handleMoreMenu">
              {ELSE_ARR.map(i => <el-dropdown-item>{i}</el-dropdown-item>)}
            </el-dropdown-menu>
          </el-dropdown>
        )
      }
    </div>
  );
}