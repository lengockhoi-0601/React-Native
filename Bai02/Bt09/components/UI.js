import React from 'react';
import { View, Text, ScrollView, Pressable, StyleSheet } from 'react-native';
import {useTheme} from '../constants/theme';
export function Screen({children,style}){
  const t=useTheme();
  return <ScrollView keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false} contentContainerStyle={[s.screen,{backgroundColor:t.background},style]}>{children}</ScrollView>;
}
export function Header({title,subtitle,onBack,right}){
  const t=useTheme();
  return <View style={s.header}>
    {!!onBack&&<Pressable accessibilityRole="button" accessibilityLabel="Quay lại" onPress={onBack} style={[s.icon,{backgroundColor:t.surface,borderColor:t.border}]}><Text style={{fontSize:24,color:t.primary}}>‹</Text></Pressable>}
    <View style={{flex:1,minWidth:0}}>
      <Text style={[s.hTitle,{color:t.text}]}>{title}</Text>
      {!!subtitle&&<Text style={[s.sub,{color:t.muted}]}>{subtitle}</Text>}
    </View>
    {right}
  </View>;
}
export function Panel({children,style}){
  const t=useTheme();
  return <View style={[s.panel,{backgroundColor:t.surface,borderColor:t.border},style]}>{children}</View>;
}
export function Button({children,onPress,variant='primary',disabled=false,style,small=false,accessibilityLabel}){
  const t=useTheme();const primary=variant==='primary';
  const danger=variant==='danger';
  return <Pressable accessibilityRole="button" accessibilityLabel={accessibilityLabel} accessibilityState={{disabled}} disabled={disabled} onPress={onPress}
    style={({pressed})=>[s.button,{backgroundColor:primary?t.primary:danger?t.errorBg:t.surface,borderColor:primary?t.primary:danger?t.errorBg:t.border,opacity:disabled ? 0.42 : pressed ? 0.75 : 1},small&&{paddingVertical:10},style]}>
    <Text style={[s.buttonText,{color:primary?t.onPrimary:danger?t.error:t.primary}]}>{children}</Text>
  </Pressable>;
}
export function Section({title,right}){
  const t=useTheme();
  return <View style={s.section}><Text style={[s.sectionTitle,{color:t.text}]}>{title}</Text>{right}</View>;
}
export function Caption({children,style}){const t=useTheme();return <Text style={[s.sub,{color:t.muted},style]}>{children}</Text>;}
export function Pill({children,active=false,style}){const t=useTheme();return <View style={[s.pill,{backgroundColor:active?t.primary:t.surfaceAlt},style]}><Text style={{color:active?t.onPrimary:t.muted,fontSize:11,fontWeight:'700'}}>{children}</Text></View>;}
export function Stat({value,label,icon}){
  const t=useTheme();return <Panel style={{flex:1,alignItems:'center',padding:11,gap:5}}>{icon?<Text style={{fontSize:21}}>{icon}</Text>:null}<Text style={{color:t.primary,fontSize:25,fontWeight:'900'}}>{value}</Text><Text style={{color:t.muted,fontSize:10,fontWeight:'600',textAlign:'center'}}>{label}</Text></Panel>;
}
export function ThinTrack({value=0,color,background}){
  const t=useTheme();return <View style={{height:7,borderRadius:10,backgroundColor:background||t.border,overflow:'hidden'}}><View style={{height:'100%',width:Math.max(0,Math.min(100,value))+'%',backgroundColor:color||t.primary,borderRadius:10}}/></View>;
}
export const s=StyleSheet.create({
  screen:{paddingHorizontal:20,paddingTop:18,paddingBottom:30,gap:15,flexGrow:1},
  header:{flexDirection:'row',alignItems:'center',gap:11,marginBottom:4},
  hTitle:{fontSize:27,fontWeight:'900',letterSpacing:-1},
  sub:{fontSize:13,lineHeight:19},icon:{width:44,height:44,borderWidth:1,borderRadius:15,justifyContent:'center',alignItems:'center'},
  panel:{borderWidth:1,borderRadius:22,padding:16,gap:10},
  button:{padding:15,borderWidth:1,borderRadius:16,alignItems:'center',justifyContent:'center',minHeight:43},
  buttonText:{fontSize:14,fontWeight:'800',textAlign:'center'},
  section:{flexDirection:'row',alignItems:'center',justifyContent:'space-between',gap:10,marginTop:4},
  sectionTitle:{fontSize:20,fontWeight:'900',letterSpacing:-.6},pill:{paddingHorizontal:10,paddingVertical:6,borderRadius:99},
});