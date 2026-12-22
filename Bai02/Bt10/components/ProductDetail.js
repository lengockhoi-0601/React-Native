import React,{useState} from 'react';
import { View,Text,TouchableOpacity,StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useDispatch,useSelector } from 'react-redux';
import { addToCart,toggleFavorite,selectFavorites } from '../redux/cartSlice';
import { COLORS,formatPrice } from '../constants/theme';
import { Body,Button,ProductImage,ui } from './UI';

export default function ProductDetail({ product,onGoToCart }) {
  const dispatch=useDispatch();
  const favorite=useSelector(selectFavorites).includes(product.id);
  const [size,setSize]=useState(product.sizes[0]);
  const [added,setAdded]=useState(false);
  const off=Math.round((1-product.price/product.oldPrice)*100);
  return <View style={{flex:1}}>
    <Body style={{maxWidth:650,paddingTop:16}}>
      <View style={{position:'relative'}}>
        <ProductImage uri={product.image} style={{width:'100%',aspectRatio:1.08,borderRadius:23}}/>
        <View style={styles.discount}><Text style={{color:COLORS.white,fontWeight:'800'}}>-{off}%</Text></View>
        <TouchableOpacity accessibilityLabel={favorite?'Bỏ yêu thích':'Yêu thích'} style={styles.heart} onPress={()=>dispatch(toggleFavorite(product.id))}>
          <Ionicons name={favorite?'heart':'heart-outline'} size={25} color={favorite?COLORS.danger:COLORS.text}/>
        </TouchableOpacity>
      </View>
      <Text style={[ui.eyebrow,{marginTop:20}]}>SEOUL COLLECTION · {product.id}</Text>
      <Text style={[ui.title,{marginTop:7}]}>{product.name}</Text>
      <View style={[ui.row,{marginTop:10,flexWrap:'wrap'}]}>
        <Text style={[ui.price,{fontSize:25}]}>{formatPrice(product.price)}</Text>
        <Text style={ui.oldPrice}>{formatPrice(product.oldPrice)}</Text>
        <Ionicons name="star" size={16} color={COLORS.gold}/><Text style={ui.small}>{product.rating}</Text>
      </View>
      <View style={ui.divider}/>
      <Text style={ui.h2}>Màu sắc</Text>
      <View style={[ui.row,{marginVertical:12}]}><View style={{width:25,height:25,borderRadius:13,backgroundColor:product.swatch,borderWidth:1,borderColor:COLORS.border}}/><Text style={ui.body}>{product.color}</Text></View>
      <Text style={ui.h2}>Chọn kích cỡ</Text>
      <View style={{flexDirection:'row',flexWrap:'wrap',gap:8,marginVertical:12}}>
        {product.sizes.map(value=><TouchableOpacity key={value} accessibilityState={{selected:size===value}} onPress={()=>{setSize(value);setAdded(false);}} style={[styles.size,size===value && {backgroundColor:COLORS.primary,borderColor:COLORS.primary}]}>
          <Text style={{fontWeight:'700',color:size===value?COLORS.white:COLORS.text}}>{value}</Text>
        </TouchableOpacity>)}
      </View>
      <Text style={[ui.h2,{marginTop:12}]}>Chi tiết sản phẩm</Text>
      <Text style={[ui.body,{marginTop:8}]}>{product.description}</Text>
      <View style={[ui.card,{marginTop:18,gap:10}]}>
        <View style={ui.row}><Ionicons name="cube-outline" color={COLORS.primary} size={20}/><Text style={ui.small}>Miễn phí vận chuyển giả lập</Text></View>
        <View style={ui.row}><Ionicons name="leaf-outline" color={COLORS.primary} size={20}/><Text style={ui.small}>Everyday wear, effortless style.</Text></View>
      </View>
    </Body>
    <View style={styles.bottom}>
      {added && <TouchableOpacity onPress={onGoToCart} style={[ui.row,{marginBottom:8}]}>
        <Ionicons name="checkmark-circle" color={COLORS.primary} size={20}/><Text style={[ui.small,{color:COLORS.primary,flex:1}]}>Đã thêm size {size}. Xem giỏ hàng</Text><Ionicons name="chevron-forward" size={18} color={COLORS.primary}/>
      </TouchableOpacity>}
      <Button label={'Thêm vào giỏ · '+formatPrice(product.price)} icon="bag-add-outline" onPress={()=>{dispatch(addToCart({product,size}));setAdded(true);}}/>
    </View>
  </View>;
}
const styles=StyleSheet.create({
  discount:{position:'absolute',top:14,left:14,backgroundColor:COLORS.primary,borderRadius:9,padding:9},
  heart:{position:'absolute',right:14,top:14,width:44,height:44,borderRadius:22,backgroundColor:COLORS.surface,alignItems:'center',justifyContent:'center'},
  size:{paddingVertical:11,paddingHorizontal:17,minWidth:48,alignItems:'center',backgroundColor:COLORS.surface,borderWidth:1,borderColor:COLORS.border,borderRadius:10},
  bottom:{padding:15,width:'100%',maxWidth:680,alignSelf:'center',backgroundColor:COLORS.surface,borderTopWidth:1,borderColor:COLORS.border},
});