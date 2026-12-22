import React,{useRef,useEffect} from 'react';
import {View,Text,Animated} from 'react-native';
import {useTheme} from '../constants/theme';
export default function ProgressBar({current=0,total=0,label='Tiến độ học tập',color}){
  const t=useTheme();
  const value=total?Math.max(0,Math.min(1,current/total)):0;
  const anim=useRef(new Animated.Value(0)).current;
  useEffect(()=>{const a=Animated.timing(anim,{toValue:value,duration:350,useNativeDriver:false});a.start();return()=>a.stop();},[value,anim]);
  return <View accessibilityRole="progressbar" accessibilityValue={{min:0,max:Math.max(total,1),now:Math.max(0,Math.min(total,current))}} style={{gap:8}}>
    <View style={{flexDirection:'row',justifyContent:'space-between',alignItems:'center'}}><Text style={{fontSize:13,color:t.muted,fontWeight:'600'}}>{label}</Text><Text style={{fontSize:14,fontWeight:'900',color:color||t.primary}}>{current}/{total}</Text></View>
    <View style={{height:9,overflow:'hidden',borderRadius:20,backgroundColor:t.border}}><Animated.View style={{height:'100%',borderRadius:20,backgroundColor:color||t.primary,width:anim.interpolate({inputRange:[0,1],outputRange:['0%','100%']})}}/></View>
  </View>;
}