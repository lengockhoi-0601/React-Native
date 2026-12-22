import React,{useState,useRef} from 'react';
import {View,Text,Pressable} from 'react-native';
import {useTheme} from '../constants/theme';
import {Screen,Header,Panel,Button,Caption,Pill,Stat} from '../components/UI';
import ProgressBar from '../components/ProgressBar';
import BotanicalPlant from '../components/BotanicalPlant';

export default function QuizScreen({quiz,onFinish,onExit,onRetry,onHome}){
  const t=useTheme(),{questions,title}=quiz;
  const [index,setIndex]=useState(0),[answers,setAnswers]=useState({}),[finished,setFinished]=useState(false);
  const submitted=useRef(false);
  const question=questions[index],selected=answers[index];
  const score=questions.filter((q,i)=>answers[i]===q.answer).length;
  const choose=value=>{if(selected===undefined)setAnswers(prev=> prev[index]!==undefined?prev:{...prev,[index]:value});};
  const next=()=>{
    if(selected===undefined)return;
    if(index===questions.length-1){
      if(submitted.current)return;
      submitted.current=true;setFinished(true);onFinish(score,questions.length,title);
    }else setIndex(i=>Math.min(questions.length-1,i+1));
  };
  if(finished)return <Screen>
    <Header title="Kết quả trắc nghiệm" subtitle={title}/>
    <Panel style={{backgroundColor:t.hero,borderColor:t.hero,alignItems:'center',padding:23}}>
      <BotanicalPlant progress={Math.round(score/questions.length*100)} size={145} variant="education"/>
      <Text style={{fontSize:35,fontWeight:'900',color:t.heroText}}>{Math.round(score/questions.length*100)}%</Text><Text style={{fontSize:18,fontWeight:'800',color:t.heroText}}>Hoàn thành thử thách!</Text>
      <Text style={{color:t.heroMuted,textAlign:'center',fontSize:13}}>Khôi đã trả lời đúng {score}/{questions.length} câu.</Text>
    </Panel>
    <View style={{flexDirection:'row',gap:10}}><Stat label="Câu đúng" value={score} icon="✓"/><Stat label="Câu sai" value={questions.length-score} icon="✕"/></View>
    <Button onPress={onRetry}>↻ Làm thử thách mới</Button><Button variant="secondary" onPress={onHome}>Về khu vườn</Button>
    <Text style={{fontSize:19,color:t.text,fontWeight:'900'}}>Xem lại đáp án</Text>
    {questions.map((q,i)=><Panel key={q.id}><Text style={{fontSize:16,fontWeight:'900',color:t.text}}>{i+1}. {q.word}</Text><Caption>Đáp án: {q.answer}</Caption><Text style={{fontSize:13,color:answers[i]===q.answer?t.success:t.error}}>{answers[i]===q.answer?'✓ Chính xác':'✕ Bạn chọn: '+answers[i]}</Text></Panel>)}
  </Screen>;
  return <Screen>
    <Header title="Thử thách từ vựng" subtitle={title} onBack={onExit} right={<Pill active>{index+1}/{questions.length}</Pill>}/>
    <ProgressBar current={index+1} total={questions.length} label="Tiến độ trắc nghiệm"/>
    <Panel style={{backgroundColor:t.hero,borderColor:t.hero,alignItems:'center',padding:24,gap:9}}>
      <Text style={{fontSize:12,fontWeight:'800',color:t.heroMuted}}>CHỌN NGHĨA TIẾNG VIỆT</Text>
      <Text style={{fontSize:32,fontWeight:'900',color:t.heroText,textAlign:'center'}}>{question.word}</Text>
      <Text style={{fontSize:15,color:t.heroMuted}}>{question.phonetic}</Text>
    </Panel>
    {question.options.map((option,i)=>{
      const checked=selected!==undefined,correct=checked&&option===question.answer,wrong=checked&&option===selected&&!correct;
      return <Pressable key={option} accessibilityRole="button" disabled={checked} accessibilityState={{selected:option===selected}} onPress={()=>choose(option)} style={{flexDirection:'row',alignItems:'center',gap:11,borderWidth:1.5,borderColor:correct?t.success:wrong?t.error:t.border,backgroundColor:correct?t.successBg:wrong?t.errorBg:t.surface,borderRadius:18,padding:14}}>
        <View style={{width:31,height:31,borderRadius:10,backgroundColor:t.surfaceAlt,alignItems:'center',justifyContent:'center'}}><Text style={{fontWeight:'800',color:t.primary}}>{'ABCD'[i]}</Text></View><Text style={{flex:1,color:correct?t.success:wrong?t.error:t.text,fontSize:15,fontWeight:'700'}}>{option}</Text>{correct&&<Text style={{color:t.success,fontSize:20}}>✓</Text>}{wrong&&<Text style={{color:t.error,fontSize:20}}>✕</Text>}
      </Pressable>;
    })}
    {selected!==undefined&&<Panel style={{backgroundColor:selected===question.answer?t.successBg:t.warningBg,borderColor:'transparent'}}><Text style={{fontWeight:'800',color:selected===question.answer?t.success:t.warning,fontSize:15}}>{selected===question.answer?'✓ Chính xác!':'Đáp án đúng: '+question.answer}</Text></Panel>}
    <Button disabled={selected===undefined} onPress={next}>{index===questions.length-1?'Xem kết quả ✓':'Câu tiếp theo ›'}</Button>
    <Caption>Điểm hiện tại: {score}/{Object.keys(answers).length} câu đúng.</Caption>
  </Screen>;
}