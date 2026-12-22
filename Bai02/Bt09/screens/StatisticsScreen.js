import React from 'react';
import {View,Text} from 'react-native';
import {useTheme,deckPalette} from '../constants/theme';
import {DECKS} from '../data/vocabulary';
import {getStats,dateOffset} from '../utils/studyState';
import ProgressBar from '../components/ProgressBar';
import {Screen,Header,Panel,Stat,Section,Caption,Button} from '../components/UI';

export default function StatisticsScreen({progress,onHistory}){
  const t=useTheme(),stats=getStats(progress);
  const completed=DECKS.filter(d=>d.words.every(w=>progress.ratings[w.id]==='known')).length;
  const days=Array.from({length:7},(_,i)=>dateOffset(i-6));
  const max=Math.max(1,progress.dailyGoal,...days.map(d=>progress.daily[d]?.length||0));
  const badges=[['🌱','Mầm xanh đầu tiên','Ghi nhớ ít nhất 1 từ',stats.known>=1],['🌿','Người gieo hạt','Ghi nhớ 10 từ',stats.known>=10],['🌻','Vườn nở hoa','Ghi nhớ 1 chủ đề',completed>=1],['🌳','Rừng tri thức','Ghi nhớ đủ 60 từ',stats.known===stats.total],['🔥','Bền bỉ','Học 3 ngày liên tiếp',stats.streak>=3],['✦','Nhà thông thái','Đạt 100% một bài quiz',progress.quizBest===100]];
  return <Screen>
    <Header title="Nhật ký phát triển" subtitle="Theo dõi hành trình gieo trồng tri thức."/>
    <Panel style={{backgroundColor:t.hero,borderColor:t.hero,padding:22}}><Text style={{color:t.heroMuted,fontSize:12,fontWeight:'800'}}>ĐIỂM KINH NGHIỆM HIỆN TẠI</Text><Text style={{fontSize:43,fontWeight:'900',color:t.heroText}}>{stats.xp} XP</Text><Text style={{color:t.heroMuted,fontSize:13}}>10 XP cho mỗi từ đang ở trạng thái đã nhớ.</Text></Panel>
    <View style={{flexDirection:'row',gap:8}}><Stat value={stats.known} label="Đã nhớ" icon="🌱"/><Stat value={stats.streak} label="Ngày liên tiếp" icon="🔥"/><Stat value={stats.completed} label="Lượt học xong" icon="✓"/></View>
    <Panel><Section title="Hoạt động 7 ngày"/><Caption>Số từ khác nhau đã đánh giá mỗi ngày.</Caption>
      <View style={{flexDirection:'row',alignItems:'flex-end',justifyContent:'space-between',gap:8,height:118,marginTop:6}}>
      {days.map(day=>{const n=progress.daily[day]?.length||0;return <View key={day} style={{flex:1,alignItems:'center',gap:5}}><Text style={{fontSize:10,fontWeight:'800',color:t.primary}}>{n}</Text><View style={{width:'75%',maxWidth:28,height:Math.max(5,n/max*78),borderRadius:7,backgroundColor:n?t.primary:t.surfaceAlt}}/><Text style={{fontSize:10,color:t.muted}}>{day.slice(8)}</Text></View>;})}
      </View>
    </Panel>
    <Section title="Tiến độ từng chủ đề"/>
    {DECKS.map(deck=><Panel key={deck.id}><ProgressBar current={deck.words.filter(w=>progress.ratings[w.id]==='known').length} total={deck.words.length} label={deck.emoji+' '+deck.title} color={deckPalette(deck,t).ink}/></Panel>)}
    <Button variant="secondary" onPress={onHistory}>Xem lịch sử học tập →</Button>
    <Section title="Huy hiệu" right={<Caption>{badges.filter(b=>b[3]).length}/{badges.length}</Caption>}/>
    {badges.map(([emoji,title,desc,earned])=><Panel key={title} style={{flexDirection:'row',alignItems:'center',opacity:earned?1:.75,gap:12}}><Text style={{fontSize:29}}>{earned?emoji:'🔒'}</Text><View style={{flex:1}}><Text style={{fontWeight:'800',fontSize:15,color:t.text}}>{title}</Text><Caption>{desc}</Caption></View><Text style={{fontSize:11,fontWeight:'700',color:earned?t.success:t.muted}}>{earned?'Đã mở':'Chưa mở'}</Text></Panel>)}
  </Screen>;
}