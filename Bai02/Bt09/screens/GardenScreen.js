import React from 'react';
import {View,Text,Pressable,useWindowDimensions} from 'react-native';
import {useTheme,deckPalette} from '../constants/theme';
import {DECKS} from '../data/vocabulary';
import {getStats} from '../utils/studyState';
import BotanicalPlant from '../components/BotanicalPlant';
import {Screen,Header,Caption,ThinTrack,Panel} from '../components/UI';
export default function GardenScreen({progress,onBack,onSelectDeck}){
  const t=useTheme(),stats=getStats(progress),{width}=useWindowDimensions();
  const cols=width<340?1:2,rows=[];for(let i=0;i<DECKS.length;i+=cols)rows.push(DECKS.slice(i,i+cols));
  return <Screen>
    <Header title="Khu vườn của Khôi" subtitle="Sáu chủ đề, sáu mầm xanh riêng biệt." onBack={onBack}/>
    <Panel style={{alignItems:'center',backgroundColor:t.hero,borderColor:t.hero,padding:20}}>
      <BotanicalPlant progress={stats.percent} variant="career" size={138}/>
      <Text style={{fontSize:26,fontWeight:'900',color:t.heroText}}>{stats.percent}% phát triển</Text>
      <Text style={{color:t.heroMuted,fontSize:13,textAlign:'center'}}>{stats.known}/{stats.total} từ đã nhớ · {DECKS.filter(d=>d.words.every(w=>progress.ratings[w.id]==='known')).length}/6 cây trưởng thành</Text>
    </Panel>
    {rows.map((row,i)=><View key={i} style={{flexDirection:'row',gap:10}}>{row.map(deck=>{
      const known=deck.words.filter(w=>progress.ratings[w.id]==='known').length,percent=Math.round(known/deck.words.length*100),p=deckPalette(deck,t);
      return <Pressable key={deck.id} accessibilityRole="button" onPress={()=>onSelectDeck(deck)} style={{flex:1,borderWidth:1,borderColor:t.border,borderRadius:24,backgroundColor:t.surface,padding:12,alignItems:'center',gap:7}}>
        <BotanicalPlant progress={percent} variant={deck.id} size={105}/><Text style={{fontSize:16,fontWeight:'900',color:t.text,textAlign:'center'}}>{deck.title}</Text>
        <Caption>{deck.name}</Caption><View style={{width:'100%'}}><ThinTrack value={percent} color={p.ink}/></View><Text style={{fontSize:12,fontWeight:'700',color:p.ink}}>{known}/10 từ · {percent}%</Text>
      </Pressable>;
    })}</View>)}
    <Caption style={{textAlign:'center'}}>Chạm vào từng chậu cây để mở chủ đề tương ứng.</Caption>
  </Screen>;
}