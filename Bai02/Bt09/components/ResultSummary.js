import React,{useRef,useEffect} from 'react';
import {View,Text,Animated,Platform} from 'react-native';
import {useTheme} from '../constants/theme';
import BotanicalPlant from './BotanicalPlant';
import {Panel,Button,Stat,Caption,ThinTrack} from './UI';
export default function ResultSummary({deck,words,ratings,onReview,onRetry,onHome}){
  const t=useTheme();
  const known=words.filter(w=>ratings[w.id]==='known').length,review=words.filter(w=>ratings[w.id]==='review').length,unmarked=words.length-known-review;
  const percent=Math.round(known/Math.max(1,words.length)*100);
  const candidates=words.filter(w=>ratings[w.id]!=='known');
  const pop=useRef(new Animated.Value(.2)).current,leaves=useRef(new Animated.Value(0)).current;
  useEffect(()=>{const a=Animated.parallel([Animated.spring(pop,{toValue:1,friction:4,useNativeDriver:Platform.OS!=='web'}),Animated.timing(leaves,{toValue:1,duration:2100,useNativeDriver:Platform.OS!=='web'})]);a.start();return()=>a.stop();},[pop,leaves]);
  return <View style={{gap:14}}>
    <View style={{backgroundColor:t.hero,borderRadius:29,padding:23,alignItems:'center',overflow:'hidden',gap:9}}>
      {Array.from({length:14},(_,i)=><Animated.Text key={i} pointerEvents="none" style={{position:'absolute',left:(i*23%91)+'%',top:-15,fontSize:16+i%3*4,opacity:leaves.interpolate({inputRange:[0,.85,1],outputRange:[.9,.75,0]}),transform:[{translateY:leaves.interpolate({inputRange:[0,1],outputRange:[-20,230+i%4*10]})},{rotate:i*32+'deg'}]}}>🍃</Animated.Text>)}
      <Animated.View style={{transform:[{scale:pop}]}}><BotanicalPlant progress={percent} variant={deck.id} size={136}/></Animated.View>
      <Text style={{fontWeight:'900',fontSize:26,color:t.heroText,textAlign:'center'}}>Thu hoạch tri thức!</Text>
      <Text style={{fontSize:14,color:t.heroMuted,textAlign:'center',lineHeight:20}}>Tuyệt vời, Khôi! Bạn đã xem hết {words.length} thẻ trong lượt học.</Text>
    </View>
    <Panel><Caption>Tỷ lệ ghi nhớ trong lượt này</Caption><Text style={{fontSize:43,fontWeight:'900',color:t.primary}}>{percent}%</Text><ThinTrack value={percent}/></Panel>
    <View style={{flexDirection:'row',gap:8}}><Stat value={known} label="Đã nhớ" icon="🌱"/><Stat value={review} label="Cần ôn" icon="💧"/><Stat value={unmarked} label="Chưa đánh giá" icon="○"/></View>
    {candidates.length>0&&<Button onPress={()=>onReview(candidates)}>💧 Ôn lại {candidates.length} từ</Button>}
    <Button variant="secondary" onPress={onRetry}>↻ Học lại cả bộ từ</Button>
    <Button variant="secondary" onPress={onHome}>Về khu vườn</Button>
  </View>;
}