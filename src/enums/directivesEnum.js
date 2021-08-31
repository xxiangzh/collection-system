/**
 *  authsetting	权限设置
 *  offline 下线
 *  subscribe 订阅
 *  unsubscribe 取消订阅
 *  renewal 续期
 *  cancel 注销
 */
export default {
  save: {
    directives: [{ name: 'permission', value: 'save' }],
  },
  update: {
    directives: [{ name: 'permission', value: 'update' }],
  },
  delete: {
    directives: [{ name: 'permission', value: 'delete' }],
  },
  authsetting: {
    directives: [{ name: 'permission', value: 'authsetting' }],
  },
  offline: {
    directives: [{ name: 'permission', value: 'offline' }],
  },
  subscribe: {
    directives: [{ name: 'permission', value: 'subscribe' }],
  },
  unsubscribe: {
    directives: [{ name: 'permission', value: 'unsubscribe' }],
  },
  renewal: {
    directives: [{ name: 'permission', value: 'renewal' }],
  },
  cancel: {
    directives: [{ name: 'permission', value: 'cancel' }],
  },
};
