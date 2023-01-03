/**
 * Created by WebStorm.
 * User: nirongxu
 * Date: 2018/12/15
 * Description: 文件描述
 */
import store from '@/store';
import router from '@/router';
import directivesEnum from '@/enums/directivesEnum.js';

const isLocalhost = import.meta.env.VITE_MODE_API_KEY === 'localhost';

export default {
  install(Vue) {
    // 单个按钮上增加指令进行权限控制
    Vue.directive('permission', {
      inserted: (el, binding) => {
        const btnCode = binding.value;
        if (!btnCode || isLocalhost) return true;
        const btnArr = store.state.menu?.buttonData?.[router.currentRoute.path]?.button || [];
        // 如果没有权限，移除该按钮
        const isPermit = btnArr && btnArr.length && btnArr.includes(btnCode);
        !isPermit && el.parentNode.removeChild(el);
        return !isPermit;
      },
    });
  },
  // 处理批量按钮的权限数据，返回当前有权限的按钮集合
  getPermissionBtn(arr) {
    // 这里的arr既可以是directivesEnum里面对应的key值集合，也可以是value集合
    if (isLocalhost) return arr;
    const btnArr = store.state.menu?.buttonData?.[router.currentRoute.path]?.button || [];
    return arr.filter((i) => btnArr.includes(directivesEnum[i]?.directives[0].value || i));
  },
};
