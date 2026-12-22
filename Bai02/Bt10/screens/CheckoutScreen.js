import React,{useState,useRef} from 'react';
import { View,Text,TextInput,TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useDispatch,useSelector } from 'react-redux';
import { selectTotalQuantity,selectOrders,placeOrder } from '../redux/cartSlice';
import { COLORS,formatPrice } from '../constants/theme';
import { Screen,Body,Button,EmptyState,ui } from '../components/UI';
import CartSummary from '../components/CartSummary';

const METHODS=[{id:'cod',label:'Thanh toán khi nhận hàng',icon:'cash-outline'},{id:'bank',label:'Chuyển khoản giả lập',icon:'card-outline'}];
export default function CheckoutScreen({navigation}) {
  const dispatch=useDispatch();
  const quantity=useSelector(selectTotalQuantity);
  const orders=useSelector(selectOrders);
  const [name,setName]=useState('');
  const [phone,setPhone]=useState('');
  const [address,setAddress]=useState('');
  const [payment,setPayment]=useState('cod');
  const [error,setError]=useState('');
  const [orderId,setOrderId]=useState(null);
  const submitted=useRef(false);
  const order=orders.find(o=>o.id===orderId);
  const confirm=()=>{
    if(submitted.current||!quantity)return;
    if(!name.trim()||!phone.trim()||!address.trim()){setError('Vui lòng nhập đầy đủ thông tin mẫu.');return;}
    if(!/^0\d{9}$/.test(phone.trim())){setError('Số điện thoại mẫu phải có 10 chữ số và bắt đầu bằng 0.');return;}
    submitted.current=true;
    const id='KS-'+Date.now()+'-'+Math.random().toString(36).slice(2,5).toUpperCase();
    const date=new Date().toISOString();
    const method=METHODS.find(m=>m.id===payment).label;
    dispatch(placeOrder({id,date,payment:method}));
    setOrderId(id);
    setError('');
  };
  if(order) return <Screen navigation={navigation} title="Đặt hàng thành công" showCart={false}>
    <Body style={{maxWidth:600,alignItems:'center',paddingTop:35}}>
      <View style={{width:108,height:108,borderRadius:54,backgroundColor:COLORS.accent,alignItems:'center',justifyContent:'center',marginBottom:23}}>
        <Ionicons name="checkmark-circle" size={76} color={COLORS.primary}/>
      </View>
      <Text style={[ui.title,{textAlign:'center'}]}>Cảm ơn bạn!</Text>
      <Text style={[ui.body,{textAlign:'center',marginTop:9,marginBottom:20}]}>Đơn hàng giả lập của KHOI STUDIO. đã được ghi nhận.</Text>
      <View style={[ui.card,{width:'100%',gap:8}]}>
        <Text style={ui.eyebrow}>MÃ ĐƠN HÀNG</Text><Text selectable style={{fontSize:16,color:COLORS.text,fontWeight:'800'}}>{order.id}</Text>
        <View style={ui.divider}/>
        <View style={ui.between}><Text style={ui.body}>Số lượng</Text><Text style={ui.h2}>{order.quantity}</Text></View>
        <View style={ui.between}><Text style={ui.body}>Giảm giá</Text><Text style={ui.price}>{formatPrice(order.discount)}</Text></View>
        <Text style={ui.small}>{order.payment}</Text>
        <View style={ui.divider}/>
        <Text style={ui.eyebrow}>TỔNG GIÁ TRỊ ĐƠN HÀNG</Text><Text style={[ui.price,{fontSize:30}]}>{formatPrice(order.total)}</Text>
      </View>
      <View style={{width:'100%',gap:9}}>
        <Button label="Xem lịch sử đơn hàng" icon="receipt-outline" onPress={()=>{navigation.reset();navigation.navigate('Orders');}}/>
        <Button secondary label="Về trang chủ" icon="home-outline" onPress={navigation.reset}/>
      </View>
    </Body>
  </Screen>;
  if(!quantity)return <Screen navigation={navigation} title="Thanh toán"><EmptyState icon="bag-outline" title="Giỏ hàng đang trống" description="Chọn sản phẩm trước khi đặt hàng." action="Về trang chủ" onPress={()=>navigation.navigate('Home')}/></Screen>;
  return <Screen navigation={navigation} title="Thanh toán" subtitle="ĐƠN HÀNG GIẢ LẬP">
    <Body style={{maxWidth:680,paddingTop:20}} keyboardShouldPersistTaps="handled">
      <Text style={ui.title}>Hoàn tất đơn hàng.</Text>
      <Text style={[ui.body,{marginTop:8,marginBottom:18}]}>Chỉ nhập thông tin mẫu. Không có giao dịch thật.</Text>
      <View style={ui.card}>
        <Text style={[ui.h2,{marginBottom:16}]}>Thông tin nhận hàng</Text>
        <Text style={ui.small}>Họ tên</Text>
        <TextInput value={name} onChangeText={setName} placeholder="Khách hàng mẫu" placeholderTextColor={COLORS.textLight} style={[ui.input,{marginTop:5,marginBottom:12}]}/>
        <Text style={ui.small}>Số điện thoại</Text>
        <TextInput value={phone} onChangeText={setPhone} placeholder="0900000000" placeholderTextColor={COLORS.textLight} keyboardType="phone-pad" maxLength={10} style={[ui.input,{marginTop:5,marginBottom:12}]}/>
        <Text style={ui.small}>Địa chỉ</Text>
        <TextInput multiline value={address} onChangeText={setAddress} placeholder="Địa chỉ mẫu" placeholderTextColor={COLORS.textLight} style={[ui.input,{marginTop:5,minHeight:80,textAlignVertical:'top'}]}/>
      </View>
      <View style={ui.card}>
        <Text style={[ui.h2,{marginBottom:12}]}>Phương thức thanh toán</Text>
        {METHODS.map(m=><TouchableOpacity key={m.id} onPress={()=>setPayment(m.id)} accessibilityState={{selected:m.id===payment}}
          style={[ui.row,{padding:12,borderRadius:12,borderWidth:1,borderColor:m.id===payment?COLORS.primary:COLORS.border,backgroundColor:m.id===payment?COLORS.accent:COLORS.surface,marginBottom:8}]}>
          <Ionicons name={m.icon} size={22} color={COLORS.primary}/><Text style={{flex:1,color:COLORS.text,fontSize:13}}>{m.label}</Text>
          <Ionicons name={m.id===payment?'radio-button-on':'radio-button-off'} size={22} color={COLORS.primary}/>
        </TouchableOpacity>)}
      </View>
      <CartSummary checkout/>
      {!!error&&<Text accessibilityLiveRegion="polite" style={{color:COLORS.danger,padding:12,marginBottom:10,backgroundColor:'#FBE6E1',borderRadius:10}}>{error}</Text>}
      <Button label="Xác nhận đặt hàng" icon="checkmark-circle-outline" onPress={confirm}/>
      <Text style={[ui.small,{textAlign:'center',marginTop:12}]}>Thông tin tên, số điện thoại và địa chỉ không được lưu vào lịch sử đơn hàng.</Text>
    </Body>
  </Screen>;
}