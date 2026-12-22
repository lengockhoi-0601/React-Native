import React,{useRef} from 'react';
import {View,Text,Pressable,Animated,Platform,StyleSheet} from 'react-native';
import {useTheme,deckPalette} from '../constants/theme';
import BotanicalPlant from './BotanicalPlant';
import {ThinTrack} from './UI';

export default function DeckCard({deck,learnedCount=0,onPress}){
  const t=useTheme(),colors=deckPalette(deck,t);
  const progress=Math.round(learnedCount/Math.max(1,deck.words.length)*100);
  const scale=useRef(new Animated.Value(1)).current;
  const animate=toValue=>Animated.spring(scale,{toValue,friction:6,useNativeDriver:Platform.OS!=='web'}).start();
  return <Animated.View style={{flex:1,minWidth:0,transform:[{scale}]}}>
    <Pressable accessibilityRole="button" accessibilityLabel={deck.name+', đã nhớ '+learnedCount+' từ'} onPress={()=>onPress(deck)} onPressIn={()=>animate(.96)} onPressOut={()=>animate(1)} style={[styles.card,{backgroundColor:colors.bg,borderColor:t.dark?t.border:colors.bg}]}>
      <View style={styles.top}>
        <View style={[styles.icon,{backgroundColor:t.dark?t.surface:'rgba(255,255,255,0.66)'}]}><Text style={{fontSize:22}}>{deck.emoji}</Text></View>
        <BotanicalPlant variant={deck.id} progress={progress} size={64}/>
      </View>
      <Text numberOfLines={2} style={[styles.title,{color:t.text}]}>{deck.title}</Text>
      <Text style={{color:t.muted,fontSize:12}}>{deck.name} · {deck.words.length} thẻ</Text>
      <View style={{marginTop:10,gap:6}}>
        <View style={styles.row}><Text style={{color:t.muted,fontSize:11}}>Đã nhớ {learnedCount}/{deck.words.length}</Text><Text style={{color:colors.ink,fontWeight:'800',fontSize:11}}>{progress}%</Text></View>
        <ThinTrack value={progress} color={colors.ink} background={t.dark?t.border:'rgba(255,255,255,0.7)'}/>
      </View>
      <View style={styles.row}><Text style={{fontSize:11,fontWeight:'600',color:colors.ink,flex:1}}>{progress===100?'Vườn đã nở hoa':progress>0?'Đang phát triển':'Gieo hạt ngay'}</Text><Text style={{color:colors.ink,fontSize:20,fontWeight:'600'}}>↗</Text></View>
    </Pressable>
  </Animated.View>;
}
const styles=StyleSheet.create({
  card:{padding:13,borderRadius:24,borderWidth:1,gap:5,minHeight:200,flex:1},
  top:{flexDirection:'row',alignItems:'center',justifyContent:'space-between',marginBottom:1},
  icon:{width:40,height:40,borderRadius:13,alignItems:'center',justifyContent:'center'},
  title:{fontSize:18,fontWeight:'900',letterSpacing:-.5},
  row:{flexDirection:'row',justifyContent:'space-between',alignItems:'center',gap:5},
});