import { Metric, DietEntry, TrainingItem, Product, Partner, Post, Healer } from './types';

export const metrics: Metric[] = [
  { label: '体重管理曲线', value: '62.4', unit: 'kg', description: '过去7天体重呈平稳下降趋势', icon: 'Activity', color: 'primary' },
  { label: '今日步数', value: '8,432', unit: '/ 10k', description: '消耗能量 324 kcal', icon: 'Footprints', color: 'tertiary' },
];

export const dietEntries: DietEntry[] = [
  { time: '早餐 · 08:30', label: '五谷杂粮粥 + 水煮蛋', food: '', calories: 320, color: 'tertiary' },
  { time: '午餐 · 12:15', label: '清蒸鲈鱼 + 西蓝花 + 糙米饭', food: '', calories: 450, color: 'primary' },
  { time: '加餐 · 15:45', label: '时令琵琶果', food: '', calories: 85, color: 'secondary' },
];

export const trainingCategories = [
  { label: '中式功法', icon: 'Sprout', active: true },
  { label: '现代有氧', icon: 'Bike', active: false },
  { label: '力量训练', icon: 'Dumbbell', active: false },
  { label: '碎片锻炼', icon: 'Timer', active: false },
];

export const featuredTraining: TrainingItem = {
  title: '碎片化太极：晨起舒展',
  subtitle: '整合传统陈氏太极精髓，针对现代人颈椎设计，仅需15分钟即可焕发活力。',
  image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=1000',
  duration: '15 分钟',
  level: '入门'
};

export const targetedTraining: TrainingItem[] = [
  { title: '10分钟腹部轰炸', subtitle: '高效核心增强', image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&q=80&w=200' },
  { title: '臀腿极致塑形', subtitle: '下肢力量与线条', image: 'https://images.unsplash.com/photo-1434608519344-49d77a699e1d?auto=format&fit=crop&q=80&w=200' },
  { title: '开肩美背哑铃', subtitle: '改善圆肩驼背', image: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&q=80&w=200' },
];

export const products: Product[] = [
  { id: '1', name: '体质调理包 · 祛湿清心', description: '九种草本 科学配比', price: 128, image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=400', tag: 'RECOMMENDED' },
  { id: '2', name: '节气食材盒 · 春分旬味', description: '产地直采 极速配送', price: 89, image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&q=80&w=400', tag: 'HOT' },
];

export const partners: Partner[] = [
  { id: '1', name: '云卷舒舒', distance: '2.3km', bio: '寻减肥搭子，每日傍晚环湖慢跑 5km...', tags: ['减肥减脂', '户外运动'], avatar: 'https://i.pravatar.cc/150?u=1' },
  { id: '2', name: '松间客', distance: '0.8km', bio: '寻找早起八段锦搭子，风雨无阻...', tags: ['中医养生', '力量训练'], avatar: 'https://i.pravatar.cc/150?u=2' },
];

export const posts: Post[] = [
  { id: '1', author: '素心居士', content: '春分这一碗汤，喝出好气色。加入了银耳、枸杞和当季的梨。清润去火，最适合这个干燥的午后...', image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&q=80&w=600', time: '1小时前', likes: 243 },
  { id: '2', author: 'ANONYMOUS MOOD', content: '“今天第100天坚持不喝奶茶，皮肤真的变亮了。原来内调比外抹贵妇面霜真的有用。”', time: '3小时前', likes: 89, isAnonymous: true },
];

export const healers: Healer[] = [
  { id: '1', name: '萌宠小猫', description: '静静聆听你的心跳', avatar: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80&w=200' },
  { id: '2', name: '甜心姐姐', description: '给你最温暖的拥抱', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200', active: true },
  { id: '3', name: '知心闺蜜', description: '分享所有不能言说的秘密', avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&q=80&w=200' },
  { id: '4', name: '温柔哥哥', description: '理性的指引与感性的支持', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200' },
];
