import React from 'react';
import {View,Text,Pressable,useWindowDimensions} from 'react-native';
import {APP_INFO,useTheme} from '../constants/theme';
import {DECKS} from '../data/vocabulary';
import {getStats} from '../utils/studyState';
import DeckCard from '../components/DeckCard';
import BotanicalPlant from '../components/BotanicalPlant';
import {Screen,Panel,Section,Caption,Stat,Button,ThinTrack} from '../components/UI';

export default function HomeScreen({progress,onSelectDeck,onProfile,onQuiz,onGarden,onLibrary}){
  const t=useTheme(), stats=getStats(progress);
  const {width}=useWindowDimensions(), columns=width<340?1:2;
  const rows=[];for(let i=0;i<DECKS.length;i+=columns)rows.push(DECKS.slice(i,i+columns));
  const count=d=>d.words.filter(w=>progress.ratings[w.id]==='known').length;
  return <Screen>
    <View style={{flexDirection:'row',alignItems:'center',gap:10}}>
      <View style={{width:43,height:43,borderRadius:15,backgroundColor:t.hero,justifyContent:'center',alignItems:'center'}}><Text style={{fontSize:23}}>🌿</Text></View>
      <View style={{flex:1}}><Text style={{fontSize:23,fontWeight:'900',letterSpacing:-.8,color:t.text}}>KhoiForest<Text style={{color:t.primary}}>.</Text></Text><Caption>Gieo từ vựng, ươm tri thức</Caption></View>
      <Pressable accessibilityRole="button" accessibilityLabel="Trang cá nhân" onPress={onProfile} style={{width:44,height:44,borderRadius:22,backgroundColor:t.surfaceAlt,borderWidth:1,borderColor:t.border,alignItems:'center',justifyContent:'center'}}><Text style={{color:t.primary,fontWeight:'900',fontSize:20}}>K</Text></Pressable>
    </View>
    <View style={{gap:4,marginTop:7}}><Text style={{fontSize:29,fontWeight:'900',color:t.text,letterSpacing:-1.1}}>Xin chào, Khôi!</Text><Caption>Hôm nay, vun thêm một mầm tri thức nhé.</Caption></View>
    <View style={{backgroundColor:t.hero,borderRadius:27,padding:20,overflow:'hidden',gap:13}}>
      <View pointerEvents="none" style={{position:'absolute',width:225,height:225,borderRadius:113,right:-62,top:-71,backgroundColor:'rgba(255,255,255,0.09)'}}/>
      <View style={{flexDirection:'row',alignItems:'center',gap:6}}>
        <View style={{flex:1,gap:5}}>
          <Text style={{fontSize:12,color:t.heroMuted,fontWeight:'800'}}>Tiến độ khu vườn</Text>
          <Text style={{fontSize:43,fontWeight:'900',color:t.heroText,letterSpacing:-1.7}}>{stats.known}<Text style={{fontSize:24,color:t.heroMuted}}>/{stats.total}</Text></Text>
          <Text style={{fontSize:13,color:t.heroMuted}}>từ đã ghi nhớ</Text>
          <ThinTrack value={stats.percent} color="#CDE3AD" background="rgba(255,255,255,0.20)"/>
        </View>
        <BotanicalPlant progress={stats.percent} variant="career" size={125}/>
      </View>
      <Pressable accessibilityRole="button" onPress={onGarden} style={{backgroundColor:'rgba(255,255,255,0.12)',borderRadius:14,padding:13,alignItems:'center'}}><Text style={{color:t.heroText,fontSize:14,fontWeight:'800'}}>Ghé khu vườn của mình →</Text></Pressable>
    </View>
    <View style={{flexDirection:'row',gap:8}}><Stat value={stats.streak} label="Ngày liên tiếp" icon="🔥"/><Stat value={stats.review} label="Cần ôn tập" icon="💧"/><Stat value={stats.xp} label="Điểm XP" icon="✦"/></View>
    <Panel>
      <View style={{flexDirection:'row',justifyContent:'space-between',alignItems:'center',gap:8}}><View style={{flex:1}}><Text style={{fontSize:16,fontWeight:'900',color:t.text}}>Mục tiêu hôm nay</Text><Caption>Mỗi từ được đánh giá tính một lần/ngày.</Caption></View><Text style={{color:t.primary,fontSize:21,fontWeight:'900'}}>{stats.today}/{progress.dailyGoal}</Text></View>
      <ThinTrack value={stats.today/progress.dailyGoal*100}/>
      <Caption>{stats.today>=progress.dailyGoal?'✓ Đã hoàn thành mục tiêu hôm nay!':'Còn '+(progress.dailyGoal-stats.today)+' từ để hoàn thành mục tiêu.'}</Caption>
    </Panel>
    <View style={{flexDirection:'row',gap:9}}>
      <Button style={{flex:1}} onPress={()=>onQuiz()}>✦ Trắc nghiệm</Button>
      <Button style={{flex:1}} variant="secondary" onPress={onLibrary}>⌕ Tìm từ vựng</Button>
    </View>
    <Section title="Hạt giống tri thức" right={<Caption>{DECKS.length} chủ đề</Caption>}/>
    {rows.map((row,i)=><View key={i} style={{flexDirection:'row',gap:10}}>{row.map(deck=><DeckCard key={deck.id} deck={deck} learnedCount={count(deck)} onPress={onSelectDeck}/>)}</View>)}
    <Caption style={{textAlign:'center',fontSize:11}}>{APP_INFO.author} · {APP_INFO.studentId}</Caption>
  </Screen>;
}