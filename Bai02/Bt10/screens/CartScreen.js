import React from 'react';
import { View,Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSelector } from 'react-redux';
import { selectCartItems,selectTotalQuantity } from '../redux/cartSlice';
import { COLORS } from '../constants/theme';
import { Screen,Body,EmptyState,Button,ui } from '../components/UI';
import CartItem from '../components/CartItem';
import CartSummary from '../components/CartSummary';

export default function CartScreen({navigation}) {
  const items=useSelector(selectCartItems);
  const quantity=useSelector(selectTotalQuantity);
  return <Screen navigation={navigation} title="Giỏ hàng" subtitle="YOUR SHOPPING BAG">
    {!items.length?<EmptyState icon="bag-handle-outline" title="Giỏ hàng đang trống" description="Hãy khám phá bộ sưu tập và chọn những món đồ yêu thích." action="Tiếp tục mua sắm" onPress={()=>navigation.navigate('Home')}/>:
      <Body style={{maxWidth:720,paddingTop:20}}>
        <Text style={ui.title}>Lựa chọn của bạn.</Text>
        <Text style={[ui.body,{marginTop:5,marginBottom:17}]}>{quantity} sản phẩm · {items.length} phân loại</Text>
        <View style={[ui.row,{backgroundColor:COLORS.accent,borderRadius:14,padding:13,marginBottom:15}]}>
          <Ionicons name="cube-outline" size={25} color={COLORS.primary}/><Text style={[ui.small,{flex:1,color:COLORS.primary,fontWeight:'700'}]}>Miễn phí vận chuyển cho mọi đơn hàng giả lập</Text>
        </View>
        {items.map(item=><CartItem key={item.cartId} item={item}/>)}
        <CartSummary onCheckout={()=>navigation.navigate('Checkout')}/>
        <Button secondary label="Tiếp tục mua sắm" icon="arrow-back" onPress={()=>navigation.navigate('Home')}/>
      </Body>}
  </Screen>;
}