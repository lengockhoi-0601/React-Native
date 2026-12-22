import React,{useState} from 'react';
import { View,Text,StyleSheet,Modal } from 'react-native';
import { useDispatch } from 'react-redux';
import { increaseQuantity,decreaseQuantity,removeFromCart } from '../redux/cartSlice';
import { COLORS,formatPrice } from '../constants/theme';
import { ProductImage,IconButton,Button,ui } from './UI';

export default function CartItem({ item }) {
  const dispatch=useDispatch();
  const [confirm,setConfirm]=useState(false);
  return <View style={ui.card}>
    <View style={[ui.row,{alignItems:'flex-start'}]}>
      <ProductImage uri={item.image} style={{width:72,height:100,borderRadius:12}}/>
      <View style={{flex:1,gap:5}}>
        <Text style={{fontSize:15,fontWeight:'800',color:COLORS.text}}>{item.name}</Text>
        <Text style={ui.small}>{item.color} · Size {item.size}</Text>
        <Text style={[ui.price,{fontSize:15}]}>{formatPrice(item.price)}</Text>
        <View style={[ui.row,{gap:9}]}>
          <IconButton size={30} name="remove" label="Giảm số lượng" disabled={item.quantity<=1} onPress={()=>dispatch(decreaseQuantity(item.cartId))}/>
          <Text style={{fontWeight:'800',color:COLORS.text}}>{item.quantity}</Text>
          <IconButton size={30} name="add" label="Tăng số lượng" onPress={()=>dispatch(increaseQuantity(item.cartId))}/>
        </View>
      </View>
      <IconButton size={34} name="trash-outline" label={'Xóa '+item.name} color={COLORS.danger} onPress={()=>setConfirm(true)}/>
    </View>
    <View style={ui.divider}/>
    <View style={ui.between}><Text style={ui.small}>Thành tiền</Text><Text style={ui.price}>{formatPrice(item.price*item.quantity)}</Text></View>
    <Modal visible={confirm} transparent animationType="fade" onRequestClose={()=>setConfirm(false)}>
      <View style={styles.overlay}>
        <View style={[ui.card,styles.dialog]}>
          <Text style={ui.h2}>Xóa sản phẩm?</Text>
          <Text style={[ui.body,{marginVertical:13}]}>{item.name} · Size {item.size} sẽ được xóa khỏi giỏ hàng.</Text>
          <Button label="Xóa sản phẩm" icon="trash-outline" onPress={()=>{setConfirm(false);dispatch(removeFromCart(item.cartId));}}/>
          <View style={{height:9}}/><Button secondary label="Giữ lại" onPress={()=>setConfirm(false)}/>
        </View>
      </View>
    </Modal>
  </View>;
}
const styles=StyleSheet.create({
  overlay:{flex:1,backgroundColor:'rgba(30,36,28,0.55)',alignItems:'center',justifyContent:'center',padding:22},
  dialog:{width:'100%',maxWidth:370,padding:23},
});