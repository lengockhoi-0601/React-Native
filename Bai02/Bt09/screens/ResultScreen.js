import React from 'react';
import {Screen,Header} from '../components/UI';
import ResultSummary from '../components/ResultSummary';
export default function ResultScreen({session,onReview,onRetry,onHome}){
  return <Screen><Header title="Kết quả học tập" subtitle={session.deck.title}/><ResultSummary deck={session.deck} words={session.words} ratings={session.ratings} onReview={onReview} onRetry={onRetry} onHome={onHome}/></Screen>;
}