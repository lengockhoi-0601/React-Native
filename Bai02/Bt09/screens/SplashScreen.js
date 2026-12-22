import React,{useEffect,useRef} from 'react';
import {View,Text,Animated,Pressable,Platform} from 'react-native';
import {useTheme,APP_INFO} from '../constants/theme';
import BotanicalPlant from '../components/BotanicalPlant';
export default function SplashScreen({onDone}){
  const t=useTheme();
  const opacity=useRef(new Animated.Value(0)).current,scale=useRef(new Animated.Value(.78)).current;
  useEffect(()=>{
    const a=Animated.parallel([Animated.timing(opacity,{toValue:1,duration:500,useNativeDriver:Platform.OS!=='web'}),Animated.spring(scale,{toValue:1,friction:5,useNativeDriver:Platform.OS!=='web'})]);
    a.start();
    const timer = setTimeout(onDone, 3000);
    return()=>{a.stop();clearTimeout(timer);};
  },[opacity,scale,onDone]);
  return <Pressable accessibilityRole="button" accessibilityLabel="Bắt đầu KhoiForest" onPress={onDone} style={{flex:1,backgroundColor:t.hero,justifyContent:'center',alignItems:'center',padding:26}}>
    <Animated.View style={{opacity,transform:[{scale}],alignItems:'center',gap:12}}>
      <View style={{backgroundColor:'#D7E5C0',width:154,height:154,borderRadius:48,justifyContent:'center',alignItems:'center'}}><BotanicalPlant progress={100} size={132}/></View>
      <Text style={{fontSize:39,fontWeight:'900',color:t.heroText,letterSpacing:-1.7}}>{APP_INFO.name}.</Text>
      <Text style={{fontSize:13,color:t.heroMuted,fontWeight:'700',letterSpacing:1.3}}>THE KNOWLEDGE GARDEN</Text>
      <Text style={{fontSize:15,color:t.heroText,textAlign:'center'}}>{APP_INFO.sloganVN}</Text>
    </Animated.View>
    <View style={{position:'absolute',bottom:38,alignItems:'center',gap:5}}><Text style={{color:t.heroMuted,fontSize:12}}>{APP_INFO.author} · {APP_INFO.studentId}</Text><Text style={{color:t.heroMuted,fontSize:11}}>Version {APP_INFO.version}</Text></View>
  </Pressable>;
}