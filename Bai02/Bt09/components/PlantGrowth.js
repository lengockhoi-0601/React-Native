import React,{useRef,useEffect} from 'react';
import {Animated,View,Text,Platform} from 'react-native';
import {useTheme,PLANT_STAGES} from '../constants/theme';
import BotanicalPlant from './BotanicalPlant';
import {ThinTrack} from './UI';
export default function PlantGrowth({progress=0,variant='daily',compact=false}){
  const t=useTheme();
  const percent=Math.max(0,Math.min(100,progress));
  const stage=PLANT_STAGES.reduce((a,b)=>percent>=b.progress?b:a,PLANT_STAGES[0]);
  const scale=useRef(new Animated.Value(1)).current;
  useEffect(()=>{
    const a=Animated.sequence([Animated.timing(scale,{toValue:.88,duration:100,useNativeDriver:Platform.OS!=='web'}),Animated.spring(scale,{toValue:1,friction:4,useNativeDriver:Platform.OS!=='web'})]);
    a.start();return()=>a.stop();
  },[stage.name,scale]);
  return <View style={{flexDirection:'row',alignItems:'center',backgroundColor:t.surfaceAlt,borderRadius:20,padding:compact?8:13,gap:10}}>
    <Animated.View style={{transform:[{scale}]}}><BotanicalPlant progress={percent} variant={variant} size={compact?53:80}/></Animated.View>
    <View style={{flex:1,gap:6}}>
      <Text style={{fontSize:compact?13:17,fontWeight:'800',color:t.text}}>{stage.name}</Text>
      <ThinTrack value={percent}/>
      <Text style={{fontSize:11,color:t.muted}}>{percent}% phát triển</Text>
    </View>
  </View>;
}