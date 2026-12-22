import React from 'react';
import {View,Text,Pressable,Platform} from 'react-native';
import {useTheme} from '../constants/theme';
import {Screen,Header,Caption,Pill,Button} from '../components/UI';
import Flashcard from '../components/Flashcard';
import ProgressBar from '../components/ProgressBar';
import StudyControls from '../components/StudyControls';
import PlantGrowth from '../components/PlantGrowth';
export default function StudyScreen({session,flipped,onFlip,onRate,onPrevious,onNext,onExit,favorites,onFavorite}){
  const t=useTheme(),{deck,words,index,ratings}=session,word=words[index];
  const known=words.filter(w=>ratings[w.id]==='known').length,checked=words.filter(w=>ratings[w.id]).length;
  const speaking=Platform.OS==='web'&&typeof window!=='undefined'&&'speechSynthesis' in window&&'SpeechSynthesisUtterance' in window;
  const speak=()=>{
    if(!speaking)return;
    try {window.speechSynthesis.cancel();const utterance=new window.SpeechSynthesisUtterance(word.word);utterance.lang='en-US';utterance.rate=.85;window.speechSynthesis.speak(utterance);}
    catch(error){console.warn('Không thể phát âm:',error);}
  };
  const favorite=favorites.includes(word.id);
  return <Screen style={{padding:18,gap:12}}>
    <Header title={deck.title} subtitle={deck.name} onBack={onExit} right={<Pill active>{index+1}/{words.length}</Pill>}/>
    <ProgressBar current={index+1} total={words.length} label="Vị trí thẻ"/>
    <PlantGrowth compact progress={Math.round(known/words.length*100)} variant={deck.id}/>
    <Flashcard key={word.id} word={word} deck={deck} flipped={flipped} onFlip={onFlip}/>
    <View style={{flexDirection:'row',gap:8}}>
      {speaking&&<Button style={{flex:1}} small variant="secondary" onPress={speak}>🔊 Phát âm</Button>}
      <Pressable accessibilityRole="button" accessibilityState={{selected:favorite}} onPress={()=>onFavorite(word.id)} style={{flex:1,backgroundColor:t.surface,borderWidth:1,borderColor:t.border,borderRadius:15,padding:11,alignItems:'center'}}><Text style={{color:favorite?t.warning:t.primary,fontSize:13,fontWeight:'800'}}>{favorite?'★ Đã yêu thích':'☆ Yêu thích'}</Text></Pressable>
    </View>
    <View style={{flexDirection:'row',justifyContent:'space-between',gap:6,flexWrap:'wrap'}}><Caption>Bạn đã nhớ từ này chưa?</Caption><Caption>{checked}/{words.length} đã đánh giá</Caption></View>
    <StudyControls rating={ratings[word.id]} onRate={onRate} onPrevious={onPrevious} onNext={onNext} isFirst={index===0} isLast={index===words.length-1}/>
    <Caption style={{textAlign:'center',fontSize:11}}>Bạn có thể thay đổi đánh giá trước khi hoàn thành.</Caption>
  </Screen>;
}