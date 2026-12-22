import { ALL_WORDS, shuffleWords } from '../data/vocabulary';

export const STORAGE_KEY = 'khoiforest-study-v2';
export const LEGACY_KEY = 'khoiforest-study-v1';
const WORD_IDS = new Set(ALL_WORDS.map(w => w.id));
export const emptyProgress = () => ({
  ratings:{}, favorites:[], daily:{}, history:[], dailyGoal:5,
  theme:'light', completed:0, quizBest:0,
});

export const dateKey = (date = new Date()) => {
  const pad = n => String(n).padStart(2,'0');
  return date.getFullYear() + '-' + pad(date.getMonth()+1) + '-' + pad(date.getDate());
};
export const dateOffset = (n, date = new Date()) => {
  const d = new Date(date); d.setDate(d.getDate()+n); return dateKey(d);
};
export const normalizeProgress = raw => {
  const base = emptyProgress();
  if (!raw || typeof raw !== 'object') return base;
  for (const w of ALL_WORDS) {
    if (['known','review'].includes(raw.ratings?.[w.id])) base.ratings[w.id] = raw.ratings[w.id];
  }
  if(Array.isArray(raw.favorites)) base.favorites = [...new Set(raw.favorites.filter(id=>WORD_IDS.has(id)))];
  if(raw.daily && typeof raw.daily === 'object'){
    for(const [day,ids] of Object.entries(raw.daily)){
      if(/^\d{4}-\d{2}-\d{2}$/.test(day)&&Array.isArray(ids))base.daily[day]=[...new Set(ids.filter(id=>WORD_IDS.has(id)))];
    }
  }
  if(Array.isArray(raw.history))base.history=raw.history.filter(x=>x&&typeof x==='object'&&['study','quiz'].includes(x.type)&&Number.isFinite(x.total)&&Number.isFinite(x.correct)&&typeof x.date==='string').slice(0,50);
  if([5,10,15,20].includes(raw.dailyGoal))base.dailyGoal=raw.dailyGoal;
  if(raw.theme==='dark')base.theme='dark';
  const old=raw.completed;
  if(Number.isSafeInteger(old)&&old>=0)base.completed=old;
  if(Number.isFinite(raw.quizBest))base.quizBest=Math.max(0,Math.min(100,raw.quizBest));
  return base;
};
export const markWord = (progress,id,rating,day=dateKey()) => {
  if(!WORD_IDS.has(id)||!['known','review'].includes(rating))return progress;
  return {...progress,ratings:{...progress.ratings,[id]:rating},
    daily:{...progress.daily,[day]:[...new Set([...(progress.daily[day]||[]),id])]}};
};
export const toggleFavorite = (progress,id) => !WORD_IDS.has(id) ? progress : ({
  ...progress,favorites:progress.favorites.includes(id)?progress.favorites.filter(x=>x!==id):[...progress.favorites,id]
});
export const addHistory = (progress,entry) => ({
  ...progress,history:[entry,...progress.history].slice(0,50),
  completed:progress.completed+(entry.type==='study'?1:0),
  quizBest:entry.type==='quiz'?Math.max(progress.quizBest,Math.round(entry.correct/Math.max(1,entry.total)*100)):progress.quizBest,
});
export const getStreak = (daily, now = new Date()) => {
  let offset = daily[dateKey(now)]?.length ? 0 : -1;
  let streak=0;
  while(daily[dateOffset(offset,now)]?.length){streak++;offset--;}
  return streak;
};
export const getStats = (progress,now=new Date()) => {
  const known=ALL_WORDS.filter(w=>progress.ratings[w.id]==='known').length;
  const review=ALL_WORDS.filter(w=>progress.ratings[w.id]==='review').length;
  return {known,review,total:ALL_WORDS.length,percent:Math.round(known/ALL_WORDS.length*100),
    today:progress.daily[dateKey(now)]?.length||0,streak:getStreak(progress.daily,now),xp:known*10,
    completed:progress.completed};
};
export const buildQuiz = (pool, count = 10) => shuffleWords(pool).slice(0,count).map((word)=>{
  const wrong=shuffleWords(ALL_WORDS).filter(w=>w.id!==word.id&&w.meaning!==word.meaning);
  const options=[word.meaning];
  for(const item of wrong){if(!options.includes(item.meaning))options.push(item.meaning); if(options.length===4)break;}
  return {id:word.id,word:word.word,phonetic:word.phonetic,answer:word.meaning,options:shuffleWords(options)};
});
export const normalizeText = value => String(value||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').trim();