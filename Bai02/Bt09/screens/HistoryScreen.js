import React from 'react';
import {View,Text} from 'react-native';
import {useTheme} from '../constants/theme';
import {Screen,Header,Panel,Caption,Button} from '../components/UI';

function displayDate(value){
  const d=new Date(value);
  return Number.isNaN(d.getTime())?'Ngày không xác định':d.toLocaleDateString('vi-VN')+' · '+d.toLocaleTimeString('vi-VN',{hour:'2-digit',minute:'2-digit'});
}
export default function HistoryScreen({history,onBack,onHome}){
  const t=useTheme();
  return <Screen>
    <Header title="Lịch sử học tập" subtitle="Lưu tối đa 50 lượt học và trắc nghiệm gần nhất." onBack={onBack}/>
    {history.length===0?<Panel><Text style={{fontSize:18,fontWeight:'900',color:t.text}}>Chưa có lượt học</Text><Caption>Kết thúc một bộ Flashcard hoặc bài trắc nghiệm để ghi nhật ký.</Caption><Button onPress={onHome}>Bắt đầu học</Button></Panel>:history.map((entry,i)=><Panel key={entry.date+'-'+i} style={{flexDirection:'row',alignItems:'center'}}>
      <View style={{width:43,height:43,borderRadius:15,backgroundColor:t.surfaceAlt,alignItems:'center',justifyContent:'center'}}><Text style={{fontSize:23}}>{entry.type==='quiz'?'✦':'🌱'}</Text></View>
      <View style={{flex:1,gap:4}}><Text style={{fontSize:15,fontWeight:'800',color:t.text}}>{entry.title||'Lượt học'}</Text><Caption>{entry.type==='quiz'?'Trắc nghiệm':'Flashcard'} · {displayDate(entry.date)}</Caption><Text style={{fontSize:12,color:t.muted}}>{entry.correct}/{entry.total} {entry.type==='quiz'?'câu đúng':'từ đã nhớ'}</Text></View><Text style={{fontWeight:'900',fontSize:20,color:t.primary}}>{Math.round(entry.correct/Math.max(1,entry.total)*100)}%</Text>
    </Panel>)}
  </Screen>;
}