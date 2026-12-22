import React,{useState} from 'react';
import { View,Text,TextInput,TouchableOpacity } from 'react-native';
import { useSelector,useDispatch } from 'react-redux';
import { selectTotalQuantity,selectTotalPrice,selectDiscount,selectFinalPrice,selectSavings,selectPromoCode,applyPromo,removePromo,PROMO_CODE } from '../redux/cartSlice';
import { COLORS,formatPrice } from '../constants/theme';
import { Button,ui } from './UI';

export default function CartSummary({ onCheckout,checkout=false }) {
  const dispatch=useDispatch();
  const quantity=useSelector(selectTotalQuantity);
  const subtotal=useSelector(selectTotalPrice);
  const discount=useSelector(selectDiscount);
  const total=useSelector(selectFinalPrice);
  const savings=useSelector(selectSavings);
  const promo=useSelector(selectPromoCode);
  const [code,setCode]=useState(promo);
  const [message,setMessage]=useState('');
  const apply=()=>{
    if (!quantity) return;
    if(code.trim().toUpperCase()!==PROMO_CODE){setMessage('Mã không hợp lệ. Thử KHOI10.');return;}
    dispatch(applyPromo(code));setCode(PROMO_CODE);setMessage('');
  };
  const line=(label,value,color=COLORS.text)=> <View style={[ui.between,{marginBottom:10}]}><Text style={ui.body}>{label}</Text><Text style={{color,fontWeight:'700',fontSize:14}}>{value}</Text></View>;
  return <View style={ui.card}>
    <Text style={[ui.h2,{marginBottom:15}]}>{checkout?'Chi tiết thanh toán':'Tóm tắt đơn hàng'}</Text>
    {!checkout && <View style={{marginBottom:18}}>
      <Text style={[ui.small,{marginBottom:8}]}>Ưu đãi 10% cho đơn hàng · KHOI10</Text>
      {!promo ? <View style={ui.row}>
        <TextInput accessibilityLabel="Mã giảm giá" placeholder="Nhập mã KHOI10" placeholderTextColor={COLORS.textLight} style={[ui.input,{flex:1,minWidth:0}]} autoCapitalize="characters" value={code} onChangeText={v=>{setCode(v);setMessage('');}}/>
        <Button label="Áp dụng" onPress={apply} disabled={!quantity}/>
      </View> : <View style={[ui.between,{backgroundColor:COLORS.accent,padding:11,borderRadius:10}]}>
        <Text style={{color:COLORS.primary,fontWeight:'800'}}>✓ {promo} · giảm 10%</Text>
        <TouchableOpacity onPress={()=>{dispatch(removePromo());setCode('');setMessage('');}}><Text style={{fontWeight:'700',color:COLORS.danger}}>Bỏ mã</Text></TouchableOpacity>
      </View>}
      {!!message && <Text style={{color:COLORS.danger,marginTop:7,fontSize:12}}>{message}</Text>}
    </View>}
    {line('Tổng số lượng',quantity+' sản phẩm')}
    {line('Tạm tính',formatPrice(subtotal))}
    {line('Mã giảm giá','− '+formatPrice(discount),COLORS.primary)}
    {line('Phí vận chuyển','Miễn phí',COLORS.primary)}
    <View style={ui.divider}/>
    <View style={[ui.between,{flexWrap:'wrap'}]}><Text style={{fontWeight:'800',color:COLORS.text}}>Tổng thanh toán</Text><Text style={[ui.price,{fontSize:24}]}>{formatPrice(total)}</Text></View>
    <View style={{backgroundColor:COLORS.accent,borderRadius:10,padding:10,marginTop:13}}><Text style={{color:COLORS.primary,fontSize:12,fontWeight:'700'}}>Bạn tiết kiệm {formatPrice(savings)} so với giá niêm yết</Text></View>
    {!!onCheckout && <View style={{marginTop:17}}><Button label="Tiến hành thanh toán" icon="arrow-forward" onPress={onCheckout} disabled={!quantity}/></View>}
  </View>;
}