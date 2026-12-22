import React,{useEffect,useRef,useState} from 'react';
import {View,Text,Pressable,Animated,Platform,StyleSheet} from 'react-native';
import {deckPalette,useTheme} from '../constants/theme';
import BotanicalPlant from './BotanicalPlant';
export default function Flashcard({word,deck,flipped,onFlip}){
  const t=useTheme(),colors=deckPalette(deck,t);
  const rotation=useRef(new Animated.Value(flipped?180:0)).current;
  const [busy,setBusy]=useState(false);
  const first=useRef(true);
  useEffect(()=>{
    if(first.current){first.current=false;return;}
    setBusy(true);
    const a=Animated.timing(rotation,{toValue:flipped?180:0,duration:430,useNativeDriver:Platform.OS!=='web'});
    a.start(({finished})=>{if(finished)setBusy(false);});return()=>a.stop();
  },[flipped,rotation]);
  const frontR=rotation.interpolate({inputRange:[0,180],outputRange:['0deg','180deg']});
  const backR=rotation.interpolate({inputRange:[0,180],outputRange:['180deg','360deg']});
  const frontO=rotation.interpolate({inputRange:[0,89,90,180],outputRange:[1,1,0,0]});
  const backO=rotation.interpolate({inputRange:[0,89,90,180],outputRange:[0,0,1,1]});
  return <Pressable accessibilityRole="button" accessibilityLabel={flipped?word.meaning+', lật về tiếng Anh':word.word+', lật xem nghĩa'} onPress={()=>{if(!busy)onFlip();}} style={styles.container}>
    <Animated.View pointerEvents="none" style={[styles.face,{backgroundColor:t.surface,borderColor:t.border,opacity:frontO,transform:[{perspective:1000},{rotateY:frontR}]}]}>
      <View style={[styles.line,{backgroundColor:colors.ink}]}/>
      <Text style={[styles.tag,{color:colors.ink}]}>ENGLISH · {word.type}</Text>
      <BotanicalPlant progress={75} variant={deck.id} size={94}/>
      <Text numberOfLines={2} adjustsFontSizeToFit style={[styles.word,{color:t.text}]}>{word.word}</Text>
      <Text style={{color:t.muted,fontSize:16,textAlign:'center'}}>{word.phonetic}</Text>
      <Text style={[styles.hint,{color:t.muted}]}>↻ Chạm thẻ để khám phá nghĩa</Text>
    </Animated.View>
    <Animated.View pointerEvents="none" style={[styles.face,{backgroundColor:t.hero,borderColor:t.hero,opacity:backO,transform:[{perspective:1000},{rotateY:backR}]}]}>
      <Text style={[styles.tag,{color:t.heroMuted}]}>TIẾNG VIỆT · {word.type}</Text>
      <Text numberOfLines={2} adjustsFontSizeToFit style={[styles.word,{color:t.heroText,fontSize:31,marginTop:18}]}>{word.meaning}</Text>
      <View style={styles.example}><Text style={{color:t.heroMuted,fontSize:10,fontWeight:'900',letterSpacing:1.3}}>VÍ DỤ</Text><Text style={{color:t.heroText,fontWeight:'700',fontSize:15,lineHeight:21}}>{word.example}</Text><Text style={{color:t.heroMuted,fontSize:13,lineHeight:19}}>{word.translation}</Text></View>
      <Text style={[styles.hint,{color:t.heroMuted}]}>↻ Chạm để trở về mặt tiếng Anh</Text>
    </Animated.View>
  </Pressable>;
}
const styles=StyleSheet.create({
  container:{height:320,width:'100%'},
  face:{position:'absolute',top:0,bottom:0,left:0,right:0,borderRadius:30,overflow:'hidden',padding:22,borderWidth:1,alignItems:'center',justifyContent:'center',gap:8,backfaceVisibility:'hidden'},
  line:{position:'absolute',width:45,height:4,borderRadius:4,top:16,alignSelf:'center'},
  tag:{position:'absolute',top:32,fontSize:10,fontWeight:'800',letterSpacing:1.1},
  word:{fontWeight:'900',fontSize:34,letterSpacing:-1.2,textAlign:'center'},
  hint:{position:'absolute',bottom:20,fontSize:11,fontWeight:'600',textAlign:'center'},
  example:{width:'100%',padding:13,backgroundColor:'rgba(255,255,255,0.11)',borderRadius:17,gap:6},
});