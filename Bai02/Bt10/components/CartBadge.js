import React from 'react';
import { View,Text,TouchableOpacity,StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSelector } from 'react-redux';
import { selectTotalQuantity } from '../redux/cartSlice';
import { COLORS } from '../constants/theme';

export default function CartBadge({ onPress }) {
  const total = useSelector(selectTotalQuantity);
  return <TouchableOpacity accessibilityRole="button" accessibilityLabel={'Giỏ hàng, '+total+' sản phẩm'} onPress={onPress} disabled={!onPress} style={styles.bag}>
    <Ionicons name="bag-handle-outline" size={24} color={COLORS.text}/>
    {total > 0 && <View style={styles.badge}><Text style={styles.number}>{total>99?'99+':total}</Text></View>}
  </TouchableOpacity>;
}
const styles = StyleSheet.create({
  bag:{width:44,height:44,alignItems:'center',justifyContent:'center',backgroundColor:COLORS.surface,borderRadius:14,borderWidth:1,borderColor:COLORS.border},
  badge:{position:'absolute',right:-5,top:-5,minWidth:22,height:22,paddingHorizontal:4,borderRadius:12,backgroundColor:COLORS.primary,borderWidth:2,borderColor:COLORS.white,alignItems:'center',justifyContent:'center'},
  number:{color:COLORS.white,fontSize:10,fontWeight:'800'},
});