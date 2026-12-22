import React from 'react';
import { View,Text } from 'react-native';
import { useSelector } from 'react-redux';
import { selectOrders } from '../redux/cartSlice';
import { COLORS,formatPrice } from '../constants/theme';
import { Screen,Body,EmptyState,ProductImage,ui } from '../components/UI';

export default function OrdersScreen({navigation}) {
  const orders=useSelector(selectOrders);
  return <Screen navigation={navigation} title="Đơn hàng" subtitle="ORDER HISTORY" current="Orders">
    {!orders.length?<EmptyState icon="receipt-outline" title="Chưa có đơn hàng" description="Đơn hàng giả lập sẽ xuất hiện tại đây sau khi đặt hàng thành công." action="Mua sắm ngay" onPress={()=>navigation.navigate('Home')}/>:
      <Body style={{paddingTop:20,maxWidth:720}}>
        <Text style={ui.title}>Lịch sử đơn hàng.</Text>
        <Text style={[ui.body,{marginTop:6,marginBottom:18}]}>{orders.length} đơn hàng giả lập</Text>
        {orders.map(order=><View style={ui.card} key={order.id}>
          <View style={[ui.between,{flexWrap:'wrap'}]}><Text style={[ui.small,{fontWeight:'800'}]}>{order.id}</Text><Text style={{fontSize:11,color:COLORS.primary,backgroundColor:COLORS.accent,borderRadius:7,padding:6,fontWeight:'800'}}>Đã đặt</Text></View>
          <Text style={[ui.small,{marginTop:7}]}>{new Date(order.date).toLocaleString('vi-VN')}</Text>
          <View style={ui.divider}/>
          {order.items.map((item,i)=><View key={item.productId+'-'+item.size+'-'+i} style={[ui.row,{marginBottom:10}]}>
            <ProductImage uri={item.image} style={{width:48,height:56,borderRadius:8}}/><View style={{flex:1}}><Text style={{color:COLORS.text,fontWeight:'700'}}>{item.name}</Text><Text style={ui.small}>Size {item.size} · SL {item.quantity}</Text></View><Text style={ui.small}>{formatPrice(item.price*item.quantity)}</Text>
          </View>)}
          <View style={ui.divider}/>
          <Text style={ui.small}>{order.payment} · {order.quantity} sản phẩm</Text>
          <Text style={[ui.small,{marginTop:4}]}>Giảm giá: {formatPrice(order.discount)}</Text>
          <View style={[ui.between,{marginTop:9}]}><Text style={ui.body}>Tổng thanh toán</Text><Text style={ui.price}>{formatPrice(order.total)}</Text></View>
        </View>)}
      </Body>}
  </Screen>;
}