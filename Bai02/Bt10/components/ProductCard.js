import React from 'react';
import { View,Text,TouchableOpacity,StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useDispatch,useSelector } from 'react-redux';
import { addToCart,toggleFavorite,selectFavorites } from '../redux/cartSlice';
import { COLORS,formatPrice } from '../constants/theme';
import { ProductImage,ui } from './UI';

export default function ProductCard({ product,onPress }) {
  const dispatch=useDispatch();
  const favorite=useSelector(selectFavorites).includes(product.id);
  return <View style={styles.card}>
    <TouchableOpacity accessibilityRole="button" accessibilityLabel={'Xem '+product.name} onPress={onPress}>
      <ProductImage uri={product.image} style={{width:'100%',aspectRatio:0.89}}/>
      <View style={styles.tag}><Text style={styles.tagText}>{product.tag}</Text></View>
    </TouchableOpacity>
    <TouchableOpacity accessibilityLabel={favorite?'Bỏ yêu thích':'Thêm yêu thích'} accessibilityRole="button"
      onPress={()=>dispatch(toggleFavorite(product.id))} style={styles.heart}>
      <Ionicons name={favorite?'heart':'heart-outline'} color={favorite?COLORS.danger:COLORS.text} size={21}/>
    </TouchableOpacity>
    <View style={styles.content}>
      <Text style={[ui.small,{fontSize:10}]} numberOfLines={1}>{product.category} · {product.color}</Text>
      <TouchableOpacity onPress={onPress}><Text style={styles.name} numberOfLines={2}>{product.name}</Text></TouchableOpacity>
      <View style={ui.row}><Ionicons name="star" size={13} color={COLORS.gold}/><Text style={ui.small}>{product.rating}</Text></View>
      <View style={[ui.between,{marginTop:9}]}>
        <View style={{flex:1}}>
          <Text style={[ui.price,{fontSize:15}]}>{formatPrice(product.price)}</Text>
          <Text style={ui.oldPrice}>{formatPrice(product.oldPrice)}</Text>
        </View>
        <TouchableOpacity accessibilityLabel={'Thêm nhanh '+product.name+' size '+product.sizes[0]}
          onPress={()=>dispatch(addToCart({product,size:product.sizes[0]}))} style={styles.add}>
          <Ionicons name="add" size={22} color={COLORS.white}/>
        </TouchableOpacity>
      </View>
      <Text style={[ui.small,{fontSize:10,marginTop:5}]}>Thêm nhanh: {product.sizes[0]}</Text>
    </View>
  </View>;
}
const styles=StyleSheet.create({
  card:{flex:1,backgroundColor:COLORS.surface,borderRadius:17,overflow:'hidden',borderWidth:1,borderColor:COLORS.border},
  tag:{position:'absolute',top:9,left:8,backgroundColor:COLORS.surface,borderRadius:5,paddingHorizontal:7,paddingVertical:5},
  tagText:{fontSize:9,fontWeight:'800',color:COLORS.primary},
  heart:{position:'absolute',top:7,right:7,width:35,height:35,borderRadius:18,backgroundColor:COLORS.surface,alignItems:'center',justifyContent:'center'},
  content:{padding:11,gap:4},
  name:{fontSize:14,fontWeight:'800',color:COLORS.text,minHeight:36},
  add:{backgroundColor:COLORS.primary,width:35,height:35,borderRadius:12,alignItems:'center',justifyContent:'center'},
});