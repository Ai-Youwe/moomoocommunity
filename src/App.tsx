/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Menu, Search, Activity, Footprints, Dumbbell, Timer, 
  Sprout, Bike, Play, ArrowRight, Camera, Heart, 
  MessageCircle, Share2, EyeOff, Send, Home, 
  Edit3, Users, Sparkles, User, PlusCircle, 
  Accessibility, Star, Flame, Utensils, Award,
  ChevronRight, Verified, CheckCircle2, Bolt,
  Waves, Wind, PawPrint
} from 'lucide-react';
import { cn } from './lib/utils';
import * as data from './data';

type View = 'home' | 'practice' | 'community' | 'healing' | 'my';

export default function App() {
  const [activeView, setActiveView] = useState<View>('home');

  const renderView = () => {
    switch (activeView) {
      case 'home': return <HomeView />;
      case 'practice': return <PracticeView />;
      case 'community': return <CommunityView />;
      case 'healing': return <HealingView />;
      case 'my': return <MyView />;
      default: return <HomeView />;
    }
  };

  return (
    <div className="min-h-screen pb-24">
      <TopBar />
      <main className="max-w-screen-xl mx-auto px-6 pt-20">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeView}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            {renderView()}
          </motion.div>
        </AnimatePresence>
      </main>
      <BottomNav activeView={activeView} setActiveView={setActiveView} />
    </div>
  );
}

function TopBar() {
  return (
    <header className="fixed top-0 w-full z-50 h-16 bg-surface/80 backdrop-blur-md flex justify-between items-center px-6 max-w-screen-xl left-1/2 -translate-x-1/2">
      <div className="flex items-center gap-4">
        <Menu className="text-primary cursor-pointer w-6 h-6" />
        <h1 className="font-headline text-2xl font-bold italic text-primary tracking-tight">MooMoo 社区</h1>
      </div>
      <div className="flex items-center gap-4">
        <Search className="text-secondary w-5 h-5 cursor-pointer" />
        <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-primary/20">
          <img 
            src="https://i.pravatar.cc/150?u=me" 
            alt="Profile" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
      </div>
    </header>
  );
}

function BottomNav({ activeView, setActiveView }: { activeView: View, setActiveView: (v: View) => void }) {
  const items = [
    { id: 'home', label: '首页', icon: Home },
    { id: 'practice', label: '练习', icon: Edit3 },
    { id: 'community', label: '社区', icon: Users },
    { id: 'healing', label: '愈见', icon: Sparkles },
    { id: 'my', label: '我的', icon: User },
  ];

  return (
    <nav className="fixed bottom-0 left-0 w-full z-50 bg-surface/80 backdrop-blur-xl rounded-t-[1.5rem] shadow-[0_-8px_32px_rgba(28,28,23,0.04)] flex justify-around items-center px-4 pb-8 pt-3">
      {items.map((item) => {
        const Icon = item.icon;
        const isActive = activeView === item.id;
        return (
          <button
            key={item.id}
            onClick={() => setActiveView(item.id as View)}
            className={cn(
              "flex flex-col items-center justify-center transition-all duration-300 ease-out px-4 py-1 rounded-2xl",
              isActive ? "bg-primary/10 text-primary" : "text-secondary opacity-70 hover:scale-105"
            )}
          >
            <Icon className={cn("w-6 h-6", isActive && "fill-current")} />
            <span className="font-headline text-[11px] tracking-widest mt-1">{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
}

function HomeView() {
  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="relative rounded-2xl overflow-hidden min-h-[220px] flex items-end p-8 bg-surface-container-low group">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=1000" 
            alt="Spring Equinox" 
            className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent"></div>
        </div>
        <div className="relative z-10 w-full flex justify-between items-end">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 backdrop-blur-md rounded-full mb-3">
              <Sprout className="text-primary w-4 h-4 fill-current" />
              <span className="text-xs font-bold tracking-widest text-primary">今日春分 · 养肝舒时</span>
            </div>
            <h2 className="font-headline text-4xl text-on-surface leading-tight">疏木生发，<br/>静观春和。</h2>
          </div>
          <div className="hidden md:block text-right">
            <p className="text-secondary text-sm font-medium">建议练习：八段锦 · 攒拳怒目</p>
            <p className="text-secondary/60 text-xs mt-1">宜：登高、饮青蒿茶</p>
          </div>
        </div>
      </section>

      {/* Metrics Section */}
      <section>
        <div className="flex justify-between items-center mb-6">
          <h3 className="font-headline text-xl">身心状态</h3>
          <span className="text-secondary text-sm opacity-60">滑动查看更多</span>
        </div>
        <div className="flex overflow-x-auto gap-6 pb-6 hide-scrollbar -mx-6 px-6">
          {data.metrics.map((metric, i) => (
            <div key={i} className="flex-shrink-0 w-80 bg-white rounded-2xl p-6 shadow-sm border border-primary/5">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <p className="text-secondary text-xs font-medium tracking-wider mb-1">{metric.label}</p>
                  <h4 className="text-2xl font-bold">{metric.value} <span className="text-sm font-normal text-secondary/60">{metric.unit}</span></h4>
                </div>
                <div className="w-10 h-10 rounded-full bg-primary/5 flex items-center justify-center">
                  {metric.icon === 'Activity' ? <Activity className="text-primary w-5 h-5" /> : <Footprints className="text-tertiary w-5 h-5" />}
                </div>
              </div>
              <div className="h-20 flex items-end gap-1.5 px-1">
                {[40, 65, 58, 50, 52, 48, 45].map((h, j) => (
                  <div 
                    key={j} 
                    className={cn(
                      "w-full rounded-t-lg transition-all duration-500",
                      j === 6 ? "bg-primary h-[45%]" : "bg-primary/10",
                      j === 1 && "h-[65%]",
                      j === 2 && "h-[58%]",
                      j === 3 && "h-[50%]",
                      j === 4 && "h-[52%]",
                      j === 5 && "h-[48%]",
                      j === 0 && "h-[40%]"
                    )}
                  />
                ))}
              </div>
              <p className="text-[10px] text-secondary/40 mt-3 text-center tracking-tighter">{metric.description}</p>
              <p className="mt-4 text-sm font-headline italic text-primary/70 text-center leading-relaxed px-2">"万物苏萌山水醒，春分草木渐丰盈。"</p>
            </div>
          ))}
        </div>
      </section>

      {/* Diet Section */}
      <section>
        <div className="flex justify-between items-center mb-6">
          <h3 className="font-headline text-xl">饮食日记</h3>
          <button className="text-primary text-sm flex items-center gap-1 font-medium">
            查看报告 <ArrowRight className="w-4 h-4" />
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-1 aspect-square bg-primary-container relative rounded-2xl overflow-hidden flex flex-col items-center justify-center p-8 group cursor-pointer">
            <div className="absolute inset-0 bg-primary opacity-10 group-hover:opacity-20 transition-opacity"></div>
            <Camera className="text-on-primary-container w-12 h-12 mb-4 fill-current" />
            <h5 className="text-on-primary-container font-bold text-lg">AI 识餐</h5>
            <p className="text-on-primary-container/70 text-xs text-center mt-2 leading-relaxed">拍照记录每一餐，智能分析营养成分与节气适配度</p>
          </div>
          <div className="md:col-span-2 bg-surface-container-low rounded-2xl p-8">
            <div className="space-y-6">
              {data.dietEntries.map((entry, i) => (
                <div key={i} className={cn("flex items-center gap-4", i !== 0 && "border-t border-primary/5 pt-6")}>
                  <div className={cn("w-2 h-2 rounded-full", `bg-${entry.color}`)} />
                  <div className="flex-grow">
                    <p className="text-xs text-secondary/60 uppercase tracking-tighter">{entry.time}</p>
                    <p className="text-sm font-medium">{entry.label}</p>
                  </div>
                  <p className="text-xs font-bold text-on-surface">{entry.calories} kcal</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function PracticeView() {
  return (
    <div className="space-y-12">
      {/* Daily Lesson */}
      <section className="bg-surface-container-low rounded-3xl p-8 flex flex-col md:flex-row items-center gap-8">
        <div className="flex-1 space-y-4">
          <span className="inline-block px-3 py-1 bg-tertiary/10 text-tertiary rounded-full text-xs font-semibold tracking-wider uppercase">今日功课</span>
          <h2 className="font-headline text-4xl text-on-surface leading-tight">呼吸之间，<br/>见天地与众生。</h2>
          <p className="text-secondary max-w-md">在大师级运动库中开启您的每日修行，从古法功法到现代健身，寻找身体的平衡之美。</p>
          <div className="pt-4">
            <button className="bg-primary hover:scale-[1.02] transition-transform text-on-primary px-8 py-3 rounded-2xl font-semibold shadow-sm flex items-center gap-2">
              <span>继续练习：八段锦</span>
              <Play className="w-4 h-4 fill-current" />
            </button>
          </div>
        </div>
        <div className="flex-1 relative w-full aspect-[4/3] md:aspect-auto">
          <img 
            src="https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=800" 
            alt="Mindful movement" 
            className="rounded-2xl shadow-xl object-cover w-full h-full"
            referrerPolicy="no-referrer"
          />
        </div>
      </section>

      {/* Categories */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h3 className="font-headline text-2xl text-on-surface">全方位运动分类</h3>
          <button className="text-primary text-sm font-medium hover:underline">查看全部</button>
        </div>
        <div className="flex gap-4 overflow-x-auto no-scrollbar pb-4 -mx-6 px-6">
          {data.trainingCategories.map((cat, i) => (
            <button 
              key={i} 
              className={cn(
                "flex-none px-6 py-3 rounded-full flex items-center gap-2 transition-all",
                cat.active ? "bg-primary text-on-primary shadow-lg shadow-primary/20" : "bg-surface-container-high text-secondary hover:bg-primary-container hover:text-on-primary-container"
              )}
            >
              {cat.icon === 'Sprout' && <Sprout className="w-5 h-5" />}
              {cat.icon === 'Bike' && <Bike className="w-5 h-5" />}
              {cat.icon === 'Dumbbell' && <Dumbbell className="w-5 h-5" />}
              {cat.icon === 'Timer' && <Timer className="w-5 h-5" />}
              <span>{cat.label}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Featured Training */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 relative group overflow-hidden rounded-2xl bg-surface-container-high h-[420px]">
          <img 
            src={data.featuredTraining.image} 
            alt={data.featuredTraining.title} 
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-on-surface/80 via-transparent to-transparent"></div>
          <div className="absolute bottom-0 left-0 p-8 text-white">
            <div className="flex items-center gap-2 mb-3">
              <Star className="text-primary-container w-4 h-4 fill-current" />
              <span className="text-xs uppercase tracking-widest font-bold">大师推荐</span>
            </div>
            <h4 className="font-headline text-3xl mb-2">{data.featuredTraining.title}</h4>
            <p className="text-white/80 max-w-md mb-6">{data.featuredTraining.subtitle}</p>
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2 text-sm"><Timer className="w-4 h-4" /> {data.featuredTraining.duration}</div>
              <div className="flex items-center gap-2 text-sm"><Activity className="w-4 h-4" /> {data.featuredTraining.level}</div>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-6">
          <div className="flex-1 relative group overflow-hidden rounded-2xl bg-surface-container h-[200px]">
            <img 
              src="https://images.unsplash.com/photo-1475666675596-cca2035b3d79?auto=format&fit=crop&q=80&w=400" 
              alt="Cardio" 
              className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-110 transition-transform duration-500"
              referrerPolicy="no-referrer"
            />
            <div className="relative p-6 h-full flex flex-col justify-between">
              <div className="bg-primary/10 w-fit p-2 rounded-xl"><Bike className="text-primary w-5 h-5" /></div>
              <div>
                <h5 className="font-bold text-lg mb-1">城市骑行脉动</h5>
                <p className="text-xs text-secondary">高强度间歇有氧训练</p>
              </div>
            </div>
          </div>
          <div className="flex-1 relative group overflow-hidden rounded-2xl bg-surface-container h-[200px]">
            <img 
              src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&q=80&w=400" 
              alt="Strength" 
              className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-110 transition-transform duration-500"
              referrerPolicy="no-referrer"
            />
            <div className="relative p-6 h-full flex flex-col justify-between">
              <div className="bg-tertiary/10 w-fit p-2 rounded-xl"><Dumbbell className="text-tertiary w-5 h-5" /></div>
              <div>
                <h5 className="font-bold text-lg mb-1">美背哑铃塑造</h5>
                <p className="text-xs text-secondary">针对性体态矫正训练</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Traditional Section */}
      <section>
        <h3 className="font-headline text-2xl text-on-surface mb-8">东方美学功法</h3>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { title: '八段锦', desc: '调理脏腑 延年益寿', icon: Sprout },
            { title: '五禽戏', desc: '仿生导引 灵活肢体', icon: PawPrint },
            { title: '易筋经', desc: '舒筋活络 强壮骨骼', icon: Waves },
            { title: '六字诀', desc: '呼气发声 脏腑排毒', icon: Wind },
          ].map((item, i) => {
            const Icon = item.icon;
            return (
              <div key={i} className="bg-surface-container-low rounded-2xl p-6 border border-primary/5 text-center hover:shadow-lg transition-all group cursor-pointer">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-primary-container group-hover:text-on-primary-container transition-colors">
                  <Icon className="w-6 h-6" />
                </div>
                <h5 className="font-bold text-on-surface mb-1">{item.title}</h5>
                <p className="text-xs text-secondary">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

function CommunityView() {
  return (
    <div className="space-y-12 pb-12">
      {/* Challenge Banner */}
      <section className="relative h-64 w-full rounded-3xl overflow-hidden shadow-sm bg-primary-container/20">
        <img 
          src="https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&q=80&w=1000" 
          alt="Challenge" 
          className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-80"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/60 to-transparent"></div>
        <div className="relative h-full flex flex-col justify-center px-10 space-y-2">
          <span className="inline-block px-3 py-1 bg-tertiary text-white text-xs font-bold rounded-full w-max tracking-widest">LIMITED EVENT</span>
          <h2 className="font-headline text-4xl text-white">春分·平衡挑战赛</h2>
          <p className="text-white/90 font-medium max-w-md">顺时养生，记录你的早起打卡与春季食补。赢取限量“纸鸢”勋章。</p>
          <button className="mt-4 bg-white text-primary px-6 py-2 rounded-full font-bold text-sm w-max hover:scale-105 transition-transform shadow-lg">立即开启</button>
        </div>
      </section>

      {/* Mall Section */}
      <section className="space-y-6">
        <div className="flex justify-between items-end">
          <div>
            <h3 className="font-headline text-2xl text-on-surface">时令优选</h3>
            <p className="text-secondary text-sm">以食为药，调理春日身心</p>
          </div>
          <button className="text-primary font-bold text-sm flex items-center gap-1">
            进入商城 <ArrowRight className="w-4 h-4" />
          </button>
        </div>
        <div className="flex gap-6 overflow-x-auto pb-4 hide-scrollbar snap-x -mx-6 px-6">
          {data.products.map((product) => (
            <div key={product.id} className="flex-shrink-0 w-64 snap-start group">
              <div className="h-80 bg-surface-container-low rounded-3xl overflow-hidden relative mb-3">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                {product.tag && (
                  <div className="absolute top-4 left-4 bg-tertiary text-white px-3 py-1 rounded-full text-xs font-bold">
                    {product.tag}
                  </div>
                )}
                <div className="absolute top-4 right-4 bg-white/80 backdrop-blur-md p-2 rounded-full shadow-sm">
                  <Heart className="text-tertiary w-5 h-5" />
                </div>
              </div>
              <h4 className="font-bold text-lg">{product.name}</h4>
              <p className="text-secondary text-sm">{product.description}</p>
              <div className="flex justify-between items-center mt-2">
                <span className="text-tertiary font-bold text-xl">¥{product.price}</span>
                <button className="bg-primary text-white p-2 rounded-full"><PlusCircle className="w-5 h-5" /></button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Partner Matching */}
      <section className="space-y-6">
        <h3 className="font-headline text-2xl">养生搭子</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {data.partners.map((partner) => (
            <div key={partner.id} className="bg-surface-container-low rounded-3xl p-6 flex gap-6 items-center border border-primary/5 hover:shadow-xl transition-shadow cursor-pointer group">
              <div className="relative">
                <div className="w-20 h-20 rounded-2xl overflow-hidden">
                  <img 
                    src={partner.avatar} 
                    alt={partner.name} 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="absolute -bottom-2 -right-2 bg-primary text-white p-1 rounded-lg">
                  <Verified className="w-3 h-3" />
                </div>
              </div>
              <div className="flex-1 space-y-1">
                <div className="flex justify-between">
                  <span className="font-bold text-lg">{partner.name}</span>
                  <span className="text-xs text-secondary bg-secondary/10 px-2 py-0.5 rounded-full">{partner.distance}</span>
                </div>
                <p className="text-sm text-secondary line-clamp-1">{partner.bio}</p>
                <div className="flex gap-2 pt-2">
                  {partner.tags.map((tag, i) => (
                    <span key={i} className="text-[10px] tracking-wider border border-primary/30 text-primary px-2 py-0.5 rounded-full">{tag}</span>
                  ))}
                </div>
              </div>
              <MessageCircle className="text-primary group-hover:translate-x-1 transition-transform" />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function HealingView() {
  return (
    <div className="space-y-12 pb-12">
      {/* Role Selection */}
      <section className="space-y-6">
        <div className="flex items-baseline justify-between">
          <h2 className="font-headline text-3xl tracking-tight text-on-surface">选择你的愈见伙伴</h2>
          <span className="text-secondary text-sm font-label tracking-widest uppercase">PERSONAL GUIDES</span>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {data.healers.map((healer) => (
            <div 
              key={healer.id} 
              className={cn(
                "group relative bg-surface-container-low rounded-2xl p-4 flex flex-col items-center text-center transition-all duration-500 hover:bg-primary/5 hover:scale-[1.02] cursor-pointer",
                healer.active && "ring-2 ring-tertiary/20 bg-surface-container-high"
              )}
            >
              <div className={cn("w-20 h-20 rounded-full overflow-hidden mb-4 ring-4", healer.active ? "ring-tertiary/10" : "ring-primary/10")}>
                <img 
                  src={healer.avatar} 
                  alt={healer.name} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <h3 className={cn("font-headline text-lg", healer.active ? "text-tertiary" : "text-primary")}>{healer.name}</h3>
              <p className="text-xs text-secondary mt-1 opacity-70">{healer.description}</p>
              {healer.active && (
                <span className="absolute -top-1 -right-1 bg-tertiary text-white text-[10px] px-2 py-0.5 rounded-full font-label uppercase tracking-tighter">Active</span>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Energy Chart */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-surface-container-low rounded-[2rem] p-8 relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="font-headline text-2xl text-primary mb-2">身体能量图谱</h2>
            <p className="text-sm text-secondary mb-8 uppercase tracking-widest">BODY ENERGY VIBRATION</p>
            <div className="flex justify-center items-center py-12">
              <div className="relative w-64 h-64 flex items-center justify-center">
                <div className="absolute inset-0 bg-primary/5 rounded-full animate-pulse"></div>
                <div className="absolute inset-4 border border-dashed border-primary/20 rounded-full"></div>
                <div className="absolute inset-10 bg-primary/10 rounded-full blur-2xl"></div>
                <div className="relative z-10 text-center">
                  <span className="text-4xl font-headline text-primary font-bold">82%</span>
                  <p className="text-[10px] text-secondary tracking-widest uppercase mt-2">Harmonious</p>
                </div>
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-4 h-4 bg-tertiary rounded-full shadow-lg shadow-tertiary/40"></div>
                <div className="absolute bottom-4 right-10 w-3 h-3 bg-primary rounded-full"></div>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-4 mt-8">
              <div className="bg-white/50 backdrop-blur-md p-4 rounded-xl">
                <p className="text-[10px] text-secondary uppercase mb-1">Heart</p>
                <p className="font-headline text-lg text-on-surface">稳健</p>
              </div>
              <div className="bg-white/50 backdrop-blur-md p-4 rounded-xl border-b-2 border-tertiary/30">
                <p className="text-[10px] text-secondary uppercase mb-1">Mind</p>
                <p className="font-headline text-lg text-on-surface">轻度焦虑</p>
              </div>
              <div className="bg-white/50 backdrop-blur-md p-4 rounded-xl">
                <p className="text-[10px] text-secondary uppercase mb-1">Body</p>
                <p className="font-headline text-lg text-on-surface">活力充沛</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-surface-container-high rounded-[2rem] p-8 flex flex-col justify-between border-l-4 border-tertiary">
          <div>
            <div className="flex items-center justify-between mb-2">
              <h2 className="font-headline text-xl text-on-surface">一键灭火：明日补救计划</h2>
              <Sparkles className="text-tertiary w-5 h-5" />
            </div>
            <p className="text-[11px] text-tertiary font-label tracking-widest uppercase mb-6">Tomorrow's Recovery Plan</p>
            <div className="space-y-6">
              <div>
                <p className="text-xs text-secondary mb-3">场景选择：</p>
                <div className="flex flex-wrap gap-2">
                  <button className="px-3 py-1.5 rounded-full bg-tertiary text-white text-xs font-label">昨日暴食</button>
                  <button className="px-3 py-1.5 rounded-full bg-surface-container text-secondary text-xs font-label">熬夜积食</button>
                  <button className="px-3 py-1.5 rounded-full bg-surface-container text-secondary text-xs font-label">情绪焦虑</button>
                </div>
              </div>
              <div className="bg-white/40 p-4 rounded-2xl border border-tertiary/10">
                <div className="flex items-center gap-2 mb-2">
                  <Sparkles className="text-primary w-4 h-4" />
                  <h4 className="font-headline text-sm text-primary">失衡修复中</h4>
                </div>
                <p className="text-xs text-on-surface leading-relaxed italic">
                  明日清润方：<span className="text-tertiary font-bold">山楂陈皮饮</span> + <span className="text-primary font-bold">15分钟揉腹操</span>
                </p>
              </div>
            </div>
          </div>
          <button className="w-full mt-8 bg-tertiary text-white py-4 rounded-full font-headline tracking-widest shadow-lg shadow-tertiary/20 hover:scale-[1.02] transition-transform active:scale-95 flex items-center justify-center gap-2">
            <Bolt className="w-5 h-5" />
            一键开启补救
          </button>
        </div>
      </section>

      {/* Chat Sanctuary */}
      <section className="bg-white/40 backdrop-blur-2xl rounded-[2.5rem] p-8 shadow-sm border border-white/20">
        <div className="max-w-2xl mx-auto space-y-8">
          <div className="flex gap-4">
            <div className="w-12 h-12 rounded-full overflow-hidden flex-shrink-0 ring-2 ring-tertiary/20">
              <img 
                src={data.healers[1].avatar} 
                alt="Healer" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="bg-surface-container-low p-4 rounded-2xl rounded-tl-none space-y-2">
              <p className="text-on-surface leading-relaxed">“我感觉到你现在的情绪像是一场深秋的小雨，有点微凉，却也带着泥土的芬芳。愿意和我聊聊让你感到烦忧的小事吗？”</p>
              <p className="text-[10px] text-secondary font-label tracking-widest opacity-50 uppercase">HEALER SWEET SISTER • 2M AGO</p>
            </div>
          </div>
          <div className="relative mt-12">
            <input 
              className="w-full bg-surface-container-high/50 border-none rounded-full py-4 px-6 pr-16 focus:ring-2 focus:ring-tertiary transition-all placeholder:text-secondary/40" 
              placeholder="在这里写下你的心情..." 
              type="text"
            />
            <button className="absolute right-2 top-1/2 -translate-y-1/2 w-12 h-12 bg-tertiary text-white rounded-full flex items-center justify-center shadow-lg shadow-tertiary/20 hover:scale-105 transition-transform active:scale-95">
              <Send className="w-5 h-5" />
            </button>
          </div>
          <div className="flex justify-center gap-4">
            <button className="px-4 py-2 rounded-full bg-surface-container-high text-secondary text-xs font-label hover:bg-surface-variant transition-colors">不想说话，听听音乐</button>
            <button className="px-4 py-2 rounded-full bg-surface-container-high text-secondary text-xs font-label hover:bg-surface-variant transition-colors">我想深呼吸</button>
          </div>
        </div>
      </section>
    </div>
  );
}

function MyView() {
  return (
    <div className="space-y-12 pb-12">
      {/* Hero Profile */}
      <section className="flex flex-col md:flex-row gap-8 items-start">
        <div className="flex-1">
          <h1 className="font-headline text-4xl mb-2 tracking-tight">全维度健康档案</h1>
          <p className="text-secondary opacity-80">在这片数字花园中，记录您身心的每一次细微律动与成长。</p>
        </div>
        <button className="bg-gradient-to-br from-primary-container to-primary text-on-primary px-6 py-3 rounded-xl font-medium shadow-sm hover:scale-105 transition-transform flex items-center gap-2">
          <PlusCircle className="w-5 h-5" />
          记录今日数据
        </button>
      </section>

      {/* Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Health Curve */}
        <div className="md:col-span-8 bg-surface-container-low p-6 rounded-xl relative overflow-hidden">
          <div className="flex justify-between items-end mb-8">
            <div>
              <h3 className="font-headline text-xl mb-1">健康监测曲线</h3>
              <p className="text-sm text-secondary">体重 · 体脂 · 围度</p>
            </div>
            <div className="flex gap-2 text-xs font-medium">
              <span className="px-3 py-1 bg-primary/10 text-primary rounded-full">周</span>
              <span className="px-3 py-1 text-secondary opacity-60">月</span>
              <span className="px-3 py-1 text-secondary opacity-60">年</span>
            </div>
          </div>
          <div className="h-48 w-full flex items-end gap-2 px-2">
            {[75, 66, 80, 50, 83, 66, 75].map((h, i) => (
              <div 
                key={i} 
                className={cn(
                  "flex-1 rounded-t-lg transition-colors relative",
                  i === 4 ? "bg-primary-container/60 h-[83%]" : "bg-primary-container/20 h-[" + h + "%]"
                )}
                style={{ height: `${h}%` }}
              >
                {i === 4 && (
                  <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-on-surface text-surface text-[10px] px-2 py-1 rounded">62.5kg</div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Posture Tracking */}
        <div className="md:col-span-4 bg-surface-container-high p-6 rounded-xl flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-start mb-4">
              <h3 className="font-headline text-xl">体态改善追踪</h3>
              <Accessibility className="text-tertiary w-6 h-6" />
            </div>
            <div className="space-y-4">
              <div className="flex justify-between items-center text-sm">
                <span className="text-secondary">改善驼背</span>
                <span className="text-primary font-bold">已坚持 12 天</span>
              </div>
              <div className="w-full bg-surface-container h-1.5 rounded-full overflow-hidden">
                <div className="bg-primary h-full w-2/3"></div>
              </div>
              <div className="flex justify-between items-center text-sm pt-2">
                <span className="text-secondary">改善圆肩</span>
                <span className="text-primary font-bold">已坚持 8 天</span>
              </div>
              <div className="w-full bg-surface-container h-1.5 rounded-full overflow-hidden">
                <div className="bg-primary h-full w-2/5"></div>
              </div>
            </div>
          </div>
          <button className="mt-6 text-sm font-semibold text-primary flex items-center gap-1 hover:gap-2 transition-all">
            进入拍摄评测 <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* TCM Test */}
        <div className="md:col-span-5 relative group cursor-pointer overflow-hidden rounded-xl h-64">
          <img 
            src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=800" 
            alt="TCM" 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-on-surface/80 via-on-surface/20 to-transparent p-6 flex flex-col justify-end">
            <h3 className="font-headline text-2xl text-white mb-2">中医舌诊与体质测试</h3>
            <p className="text-white/80 text-sm mb-4">千年智慧，数字化解析您的身心平衡</p>
            <div className="flex gap-3">
              <span className="bg-tertiary text-white text-[10px] px-3 py-1 rounded-full uppercase tracking-widest">开始测试</span>
            </div>
          </div>
        </div>

        {/* Personal Plan */}
        <div className="md:col-span-7 bg-surface-container-low p-6 rounded-xl flex gap-6">
          <div className="flex-1">
            <h3 className="font-headline text-xl mb-4">个人专属调理方案</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <Sprout className="text-primary w-5 h-5 fill-current" />
                <span className="text-sm opacity-90">每日晨间进行 10 分钟“开肩舒展”</span>
              </li>
              <li className="flex items-start gap-3">
                <Sprout className="text-primary w-5 h-5 fill-current" />
                <span className="text-sm opacity-90">午后饮用陈皮茯苓茶，助湿化气</span>
              </li>
            </ul>
          </div>
          <div className="w-32 h-32 bg-primary/5 rounded-full flex items-center justify-center p-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">85</div>
              <div className="text-[10px] text-secondary">今日执行分</div>
            </div>
          </div>
        </div>

        {/* Water & Digestion */}
        <div className="md:col-span-6 grid grid-cols-2 gap-6">
          <div className="bg-secondary/5 p-6 rounded-xl flex flex-col items-center justify-center text-center">
            <Activity className="text-secondary w-8 h-8 mb-3" />
            <h4 className="text-sm font-bold mb-1">饮水记录</h4>
            <p className="text-2xl font-headline text-secondary mb-2">1200<span className="text-xs">/2000ml</span></p>
            <div className="flex gap-1">
              {[1, 1, 0, 0].map((v, i) => (
                <div key={i} className={cn("w-2 h-2 rounded-full", v ? "bg-secondary" : "bg-secondary/20")} />
              ))}
            </div>
          </div>
          <div className="bg-tertiary/5 p-6 rounded-xl flex flex-col items-center justify-center text-center">
            <Sparkles className="text-tertiary w-8 h-8 mb-3" />
            <h4 className="text-sm font-bold mb-1">排便记录</h4>
            <p className="text-sm text-tertiary mb-3">今日状态：顺畅</p>
            <button className="text-[10px] border border-tertiary/30 px-3 py-1 rounded-full text-tertiary hover:bg-tertiary hover:text-white transition-colors">快速打卡</button>
          </div>
        </div>

        {/* Medal Wall */}
        <div className="md:col-span-12 bg-surface-container-low p-8 rounded-xl">
          <div className="flex justify-between items-center mb-8">
            <h3 className="font-headline text-xl">勋章墙</h3>
            <span className="text-xs text-secondary underline cursor-pointer">查看全部 (12)</span>
          </div>
          <div className="flex flex-wrap justify-around gap-8">
            {[
              { label: '坚持之星', icon: Award, color: 'secondary', active: true },
              { label: '七日连胜', icon: Flame, color: 'outline', active: false },
              { label: '体态大师', icon: Accessibility, color: 'primary', active: true },
              { label: '健康主厨', icon: Utensils, color: 'tertiary', active: true },
            ].map((medal, i) => {
              const Icon = medal.icon;
              return (
                <div key={i} className={cn("flex flex-col items-center gap-2 transition-all", medal.active ? "opacity-100 grayscale-0" : "opacity-80 grayscale")}>
                  <div className={cn(
                    "w-16 h-16 rounded-full flex items-center justify-center shadow-lg transform",
                    i % 2 === 0 ? "rotate-3" : "-rotate-2",
                    medal.active ? `bg-gradient-to-tr from-${medal.color}-container to-${medal.color}` : "bg-surface-container-high"
                  )}>
                    <Icon className="text-white w-8 h-8" />
                  </div>
                  <span className={cn("text-[10px] font-bold", !medal.active && "text-secondary")}>{medal.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
