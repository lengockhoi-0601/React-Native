import React,{useState} from 'react';
import {View,Text,TextInput,Pressable} from 'react-native';
import {useTheme} from '../constants/theme';
import {DECKS} from '../data/vocabulary';
import {normalizeText} from '../utils/studyState';
import {Screen,Header,Panel,Caption,Pill} from '../components/UI';

const rows=DECKS.flatMap(deck=>deck.words.map(word=>({deck,word})));
export default function LibraryScreen({progress,onFavorite,onStudyWord}){
  const t=useTheme(),[query,setQuery]=useState(''),[filter,setFilter]=useState('all');
  const q=normalizeText(query);
  const matches=rows.filter(({deck,word})=>(filter==='all'||filter==='favorite'&&progress.favorites.includes(word.id)||filter==='review'&&progress.ratings[word.id]==='review'||filter==='known'&&progress.ratings[word.id]==='known')&&(!q||normalizeText(word.word+' '+word.meaning+' '+deck.name+' '+deck.title).includes(q)));
  return <Screen>
    <Header title="Thư viện từ vựng" subtitle="Tìm kiếm và lưu lại những từ yêu thích."/>
    <View style={{backgroundColor:t.surface,borderWidth:1,borderColor:t.border,borderRadius:16,flexDirection:'row',alignItems:'center',paddingHorizontal:14,gap:9}}>
      <Text style={{fontSize:23,color:t.primary}}>⌕</Text><TextInput accessibilityLabel="Tìm từ vựng" value={query} onChangeText={setQuery} placeholder="Tìm tiếng Anh hoặc tiếng Việt..." placeholderTextColor={t.muted} style={{flex:1,paddingVertical:14,color:t.text,fontSize:14}}/>
      {query.length>0&&<Pressable accessibilityRole="button" onPress={()=>setQuery('')}><Text style={{fontSize:21,color:t.muted}}>×</Text></Pressable>}
    </View>
    <View style={{flexDirection:'row',flexWrap:'wrap',gap:7}}>
      {[['all','Tất cả'],['favorite','★ Yêu thích'],['review','Cần ôn'],['known','Đã nhớ']].map(([id,label])=><Pressable key={id} accessibilityRole="button" accessibilityState={{selected:filter===id}} onPress={()=>setFilter(id)}><Pill active={filter===id}>{label}</Pill></Pressable>)}
    </View>
    <Caption>{matches.length} kết quả</Caption>
    {matches.length===0?<Panel><Text style={{fontSize:18,fontWeight:'800',color:t.text}}>Không tìm thấy từ</Text><Caption>Thử từ khóa khác hoặc chọn Tất cả.</Caption></Panel>:matches.map(({deck,word})=>{
      const favorite=progress.favorites.includes(word.id),rating=progress.ratings[word.id];
      return <Panel key={word.id} style={{flexDirection:'row',alignItems:'center',padding:12,gap:9,borderRadius:17}}>
        <Pressable accessibilityRole="button" onPress={()=>onStudyWord(deck,word)} style={{flex:1,gap:4}}><Text style={{fontSize:16,fontWeight:'900',color:t.text}}>{word.word}</Text><Text style={{fontSize:13,color:t.muted}}>{word.meaning} · {deck.name}</Text><Caption style={{fontSize:10}}>{rating==='known'?'🌱 Đã nhớ':rating==='review'?'💧 Cần ôn':'Chưa đánh giá'}</Caption></Pressable>
        <Pressable accessibilityRole="button" accessibilityLabel={favorite?'Bỏ yêu thích':'Thêm yêu thích'} accessibilityState={{selected:favorite}} onPress={()=>onFavorite(word.id)} style={{padding:9}}><Text style={{fontSize:25,color:favorite?t.warning:t.muted}}>{favorite?'★':'☆'}</Text></Pressable>
      </Panel>;
    })}
  </Screen>;
}