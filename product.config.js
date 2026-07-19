/*
 * 商业配置中心：修改价格、免费额度或上线支付入口只需改这里。
 * 不要把支付私钥、数据库密码写入前端；它们只能放在服务端环境变量中。
 */
window.TypewiseConfig = {
  freeDailyArticles: 3,
  currency: 'CNY',
  plans: [
    { id: 'free', name: '免费版', price: 0, period: '永久免费', quota: 3, features: ['每天 3 篇完整练习', '内置写作与词汇素材', '本地保存练习记录'] },
    { id: 'monthly', name: '备考月卡', price: 19, period: '每月', quota: Infinity, featured: true, features: ['不限篇数练习', '无限导入个人文章', '学习记录与速度趋势', '优先体验新功能'] },
    { id: 'quarterly', name: '冲刺季卡', price: 49, period: '每 3 个月', quota: Infinity, features: ['包含月卡全部权益', '相当于 ¥16.3 / 月', '适合考前集中训练'] }
  ],
  // 接入支付后填入你的后端创建订单地址，例如 https://api.example.com/checkout。
  // 前端会将 planId 发送给该地址；由服务端生成支付订单并验证回调。
  checkoutEndpoint: '',
  // 接入 Supabase、Firebase、Auth0 等认证后填入，由后端/SDK负责真正的登录与会话。
  authProvider: 'local-demo'
};
