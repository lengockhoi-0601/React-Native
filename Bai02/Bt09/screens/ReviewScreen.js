import React from 'react';
import {View,Text} from 'react-native';
import {useTheme} from '../constants/theme';
import {DECKS} from '../data/vocabulary';
import {Screen,Header,Panel,Button,Caption} from '../components/UI';
import BotanicalPlant from '../components/BotanicalPlant';
export default function ReviewScreen({progress,onStart,onHome}){
  const t=useTheme();
  const groups=DECKS.map(deck=>({deck,words:deck.words.filter(w=>progress.ratings[w.id]==='review')})).filter(g=>g.words.length);
  const total=groups.reduce((n,g)=>n+g.words.length,0);
  return <Screen>
    <Header title="Chăm sóc mầm cây" subtitle="Ôn lại những từ được đánh dấu cần ôn."/>
    <Panel style={{alignItems:'center',backgroundColor:t.surfaceAlt}}><BotanicalPlant progress={total?25:100} size={105}/><Text style={{fontSize:26,fontWeight:'900',color:t.text}}>{total} từ cần ôn</Text><Caption style={{textAlign:'center'}}>Tưới nước để khu vườn kiến thức luôn xanh.</Caption></Panel>
    {groups.length?groups.map(({deck,words})=><Panel key={deck.id}>
      <Text style={{color:t.text,fontSize:18,fontWeight:'900'}}>{deck.emoji} {deck.title}</Text><Caption>{words.length} từ cần luyện lại</Caption>
      {words.map(word=><Text key={word.id} style={{fontSize:14,lineHeight:19,color:t.text}}>• {word.word} – {word.meaning}</Text>)}
      <Button onPress={()=>onStart(deck,words)}>Ôn tập ngay →</Button>
    </Panel>):<Panel style={{alignItems:'center'}}><Text style={{fontSize:19,fontWeight:'900',color:t.text}}>Khu vườn đang xanh tốt!</Text><Caption>Chưa có từ nào cần ôn tập.</Caption><Button style={{width:'100%'}} onPress={onHome}>Khám phá chủ đề</Button></Panel>}
  </Screen>;
}