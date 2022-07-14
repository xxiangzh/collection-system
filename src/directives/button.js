/**
 * Created by WebStorm.
 * User: nirongxu
 * Date: 2018/12/15
 * Description: 文件描述
 */
import store from '@/store';
import router from '@/router';

const isLocalhost = import.meta.env.VITE_MODE_API_KEY === 'localhost';

export default {
  install(Vue) {
    Vue.directive('permission', {
      inserted: (el, binding) => {
        const buttonData = store.state.menu?.buttonData;
        const btnArr = buttonData[router.currentRoute.path]?.button || [];
        const btnCode = binding.value;
        if (!btnCode || isLocalhost) {
          return true;
        }
        if (btnArr && btnArr.length && btnArr.includes(btnCode)) {
          return false;
        } else {
          el.parentNode.removeChild(el);
          return true;
        }
      },
    });
  },
};
