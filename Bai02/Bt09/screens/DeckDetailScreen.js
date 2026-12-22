import React from 'react';
import {View,Text} from 'react-native';
import {useTheme,deckPalette} from '../constants/theme';
import {Screen,Header,Caption,Button,Panel,Section} from '../components/UI';
import ProgressBar from '../components/ProgressBar';
import PlantGrowth from '../components/PlantGrowth';
import BotanicalPlant from '../components/BotanicalPlant';
export default function DeckDetailScreen({deck,progress,onBack,onStart,onQuiz}){
  const t=useTheme(),p=deckPalette(deck,t);
  const known=deck.words.filter(w=>progress.ratings[w.id]==='known').length;
  return <Screen>
    <Header title={deck.name} subtitle={deck.difficulty} onBack={onBack}/>
    <View style={{backgroundColor:p.bg,borderRadius:27,padding:22,alignItems:'center',gap:7}}>
      <BotanicalPlant progress={Math.round(known/deck.words.length*100)} variant={deck.id} size={120}/>
      <Text style={{fontSize:29,fontWeight:'900',color:t.text,textAlign:'center'}}>{deck.emoji} {deck.title}</Text><Caption style={{color:t.muted,textAlign:'center'}}>{deck.description}</Caption>
    </View>
    <Panel><ProgressBar current={known} total={deck.words.length} label="Đã ghi nhớ trong chủ đề" color={p.ink}/><PlantGrowth progress={Math.round(known/deck.words.length*100)} variant={deck.id}/></Panel>
    <Button onPress={()=>onStart(false)}>🌱 Bắt đầu học {deck.words.length} thẻ</Button>
    <View style={{flexDirection:'row',gap:8}}><Button variant="secondary" style={{flex:1}} onPress={()=>onStart(true)}>⤨ Xáo trộn</Button><Button variant="secondary" style={{flex:1}} onPress={()=>onQuiz(deck)}>✦ Trắc nghiệm</Button></View>
    <Section title="Danh sách từ vựng"/>
    {deck.words.map((word,i)=><Panel key={word.id} style={{flexDirection:'row',alignItems:'center',padding:13,borderRadius:16,gap:11}}>
      <Text style={{fontSize:12,fontWeight:'700',color:t.muted}}>{String(i+1).padStart(2,'0')}</Text><View style={{flex:1}}><Text style={{color:t.text,fontSize:16,fontWeight:'800'}}>{word.word}</Text><Caption>{word.meaning}</Caption></View><Text style={{fontSize:20,color:t.primary}}>{progress.ratings[word.id]==='known'?'🌱':progress.ratings[word.id]==='review'?'💧':'·'}</Text>
    </Panel>)}
  </Screen>;
}