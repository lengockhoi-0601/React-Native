import React,{useState} from 'react';
import {View,Text,Switch,Pressable,Platform} from 'react-native';
import {useTheme,APP_INFO} from '../constants/theme';
import {Screen,Header,Panel,Section,Caption,Button,Pill} from '../components/UI';

export default function ProfileScreen({progress,onTheme,onGoal,onReset,onHistory}){
  const t=useTheme(),[confirm,setConfirm]=useState(false);
  return <Screen>
    <Header title="Người làm vườn" subtitle="Hồ sơ và cài đặt cá nhân."/>
    <Panel style={{alignItems:'center',backgroundColor:t.hero,borderColor:t.hero,padding:25,gap:9}}>
      <View style={{height:86,width:86,borderRadius:43,backgroundColor:'#CDE3AD',alignItems:'center',justifyContent:'center'}}><Text style={{fontSize:43,fontWeight:'900',color:'#214F3B'}}>K</Text></View>
      <Text style={{fontSize:25,fontWeight:'900',color:t.heroText,textAlign:'center'}}>{APP_INFO.author}</Text><Text style={{color:t.heroMuted,fontSize:14,fontWeight:'700'}}>MSSV · {APP_INFO.studentId}</Text><Text style={{color:t.heroMuted,fontSize:13,textAlign:'center'}}>{APP_INFO.sloganVN}</Text>
    </Panel>
    <Section title="Cài đặt"/>
    <Panel style={{flexDirection:'row',alignItems:'center',gap:12}}>
      <View style={{flex:1}}><Text style={{fontSize:16,fontWeight:'800',color:t.text}}>🌙 Dark Mode</Text><Caption>Đổi giao diện Forest sáng hoặc tối.</Caption></View><Switch accessibilityLabel="Chế độ tối" value={progress.theme==='dark'} onValueChange={value=>onTheme(value?'dark':'light')} trackColor={{false:t.border,true:'#79A86B'}} thumbColor="#FFFFFF"/>
    </Panel>
    <Panel><Text style={{fontSize:16,fontWeight:'800',color:t.text}}>Mục tiêu học mỗi ngày</Text><Caption>Chọn số từ cần đánh giá mỗi ngày.</Caption><View style={{flexDirection:'row',gap:8,flexWrap:'wrap'}}>{[5,10,15,20].map(n=><Pressable key={n} onPress={()=>onGoal(n)} accessibilityRole="button" accessibilityState={{selected:progress.dailyGoal===n}}><Pill active={progress.dailyGoal===n}>{n} từ</Pill></Pressable>)}</View></Panel>
    <Button variant="secondary" onPress={onHistory}>▥ Lịch sử học tập</Button>
    <Section title="Thông tin ứng dụng"/>
    <Panel>{[['Tên bài nộp',APP_INFO.projectName],['Thương hiệu',APP_INFO.name],['Bài thực hành','Bài 2 · Bt09'],['Công nghệ','React Native · Animated API'],['Phiên bản',APP_INFO.version]].map(([label,value])=><View key={label} style={{flexDirection:'row',alignItems:'center',justifyContent:'space-between',gap:10,borderBottomWidth:1,borderColor:t.border,paddingBottom:11}}><Caption style={{flex:1}}>{label}</Caption><Text style={{fontSize:13,fontWeight:'700',color:t.text,textAlign:'right',flexShrink:1}}>{value}</Text></View>)}</Panel>
    <Section title="Dữ liệu"/>
    <Caption>{Platform.OS==='web'?'Tiến độ lưu trong bộ nhớ trình duyệt khi khả dụng.':'Tiến độ được giữ trong phiên chạy hiện tại.'}</Caption>
    {confirm?<Panel><Text style={{fontSize:14,fontWeight:'800',color:t.error}}>Xóa tiến độ, yêu thích, lịch sử và mục tiêu?</Text><Button variant="danger" onPress={()=>{onReset();setConfirm(false);}}>Xác nhận xóa</Button><Button variant="secondary" onPress={()=>setConfirm(false)}>Hủy</Button></Panel>:<Button variant="danger" onPress={()=>setConfirm(true)}>Đặt lại tiến độ học</Button>}
    <Caption style={{textAlign:'center',fontSize:11}}>{APP_INFO.name} 2.0 · {APP_INFO.slogan}</Caption>
  </Screen>;
}