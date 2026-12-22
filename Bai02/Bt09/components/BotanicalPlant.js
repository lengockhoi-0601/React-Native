import React from 'react';
import { View, StyleSheet } from 'react-native';
import {useTheme} from '../constants/theme';

// Original plant illustration built entirely from native View shapes.
const COLORS = {
  travel:['#6D9C63','#D4E5AE'], technology:['#3E8C74','#A8D7B0'],
  education:['#929C48','#F0CD76'], daily:['#557E4C','#A8C887'],
  food:['#64844B','#E7A56C'], career:['#3F7956','#C0D6A1'],
};
export default function BotanicalPlant({progress=0,variant='daily',size=112}){
  const t=useTheme();
  const p=Math.max(0,Math.min(100,progress));
  const [leaf,light]=COLORS[variant]||COLORS.daily;
  const scale=size/112;
  const leafView=(x,y,w,h,rotate,color,key)=> <View key={key} style={{position:'absolute',left:x,top:y,width:w,height:h,borderTopLeftRadius:w*.9,borderBottomRightRadius:w*.9,borderTopRightRadius:w*.16,borderBottomLeftRadius:w*.16,backgroundColor:color,transform:[{rotate:rotate+'deg'}]}}/>;
  return <View accessibilityLabel={'Cây phát triển '+p+' phần trăm'} style={{width:size,height:size,alignItems:'center',justifyContent:'center'}}>
    <View style={{width:112,height:112,transform:[{scale}],justifyContent:'center',alignItems:'center'}}>
      <View style={[styles.halo,{backgroundColor:t.dark?'#324D38':'#E7EED3'}]}/>
      <View style={styles.soil}/>
      <View style={[styles.pot,{backgroundColor:t.dark?'#A97758':'#B8805D'}]}/>
      <View style={[styles.rim,{backgroundColor:t.dark?'#C49169':'#D8A780'}]}/>
      {p<25 ? <View style={[styles.seed,{backgroundColor:'#81583A'}]}/> : <>
        <View style={[styles.stem,{backgroundColor:leaf,height:p>=75?58:p>=50?43:25,top:p>=75?27:p>=50?42:60}]}/>
        {leafView(32,51,28,15,18,leaf,'l1')}
        {leafView(54,47,27,15,-78,light,'r1')}
        {p>=50&&leafView(30,34,26,14,18,light,'l2')}
        {p>=50&&leafView(56,30,29,15,-80,leaf,'r2')}
        {p>=75&&leafView(39,16,21,29,5,leaf,'top')}
        {p>=100&&leafView(63,13,17,23,-63,light,'bloom')}
        {p===100&&<View style={[styles.fruit,{backgroundColor:variant==='food'?'#E99C52':'#EAC46E'}]}/>}
      </>}
    </View>
  </View>;
}
const styles=StyleSheet.create({
  halo:{position:'absolute',width:92,height:92,top:7,left:10,borderRadius:46},
  soil:{position:'absolute',width:57,height:12,borderRadius:99,backgroundColor:'#70533C',top:80,left:27},
  pot:{position:'absolute',left:35,top:86,width:42,height:20,borderBottomLeftRadius:13,borderBottomRightRadius:13},
  rim:{position:'absolute',left:29,top:81,width:54,height:8,borderRadius:4},
  seed:{position:'absolute',height:8,width:13,borderRadius:7,left:50,top:74,transform:[{rotate:'-25deg'}]},
  stem:{position:'absolute',width:4,left:55,borderRadius:3},
  fruit:{position:'absolute',width:10,height:10,borderRadius:5,left:69,top:37},
});