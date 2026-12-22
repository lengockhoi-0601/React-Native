import React from 'react';
import {View,Text,Pressable} from 'react-native';
import {useTheme} from '../constants/theme';
const tabs=[{id:'home',icon:'⌂',name:'Vườn'},{id:'review',icon:'↻',name:'Ôn tập'},{id:'library',icon:'⌕',name:'Từ vựng'},{id:'statistics',icon:'▥',name:'Thống kê'},{id:'profile',icon:'☺',name:'Cá nhân'}];
export default function BottomNav({active,onChange}){
  const t=useTheme();
  return <View style={{flexDirection:'row',backgroundColor:t.surface,borderTopWidth:1,borderColor:t.border,paddingVertical:8,paddingHorizontal:4}}>
    {tabs.map(tab=><Pressable key={tab.id} accessibilityRole="tab" accessibilityState={{selected:active===tab.id}} onPress={()=>onChange(tab.id)} style={{flex:1,alignItems:'center',gap:3}}>
      <View style={{width:43,height:29,borderRadius:12,backgroundColor:active===tab.id?t.surfaceAlt:'transparent',alignItems:'center',justifyContent:'center'}}><Text style={{color:active===tab.id?t.primary:t.muted,fontSize:24,lineHeight:28,fontWeight:'700'}}>{tab.icon}</Text></View>
      <Text style={{fontSize:10,color:active===tab.id?t.primary:t.muted,fontWeight:active===tab.id?'800':'500'}}>{tab.name}</Text>
    </Pressable>)}
  </View>;
}