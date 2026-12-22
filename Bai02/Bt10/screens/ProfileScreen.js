import React from 'react';
import { View,Text,TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSelector } from 'react-redux';
import { selectOrders,selectFavorites,selectTotalQuantity } from '../redux/cartSlice';
import { BRAND,COLORS } from '../constants/theme';
import { Screen,Body,Button,ui } from '../components/UI';

export default function ProfileScreen({navigation}) {
  const orders=useSelector(selectOrders).length;
  const favorites=useSelector(selectFavorites).length;
  const quantity=useSelector(selectTotalQuantity);
  return <Screen navigation={navigation} title="KHOI STUDIO." subtitle="ABOUT THE STUDIO" current="Profile">
    <Body style={{maxWidth:650,paddingTop:20}}>
      <View style={[ui.card,{backgroundColor:COLORS.accent,alignItems:'center',padding:25}]}>
        <View style={{width:76,height:76,borderRadius:38,backgroundColor:COLORS.primary,alignItems:'center',justifyContent:'center',marginBottom:17}}><Text style={{fontSize:35,color:COLORS.white,fontWeight:'800'}}>K.</Text></View>
        <Text style={ui.eyebrow}>SEOUL INSPIRED · EST. 2026</Text>
        <Text style={[ui.title,{textAlign:'center',marginTop:8}]}>{BRAND.name}</Text>
        <Text style={[ui.body,{textAlign:'center',marginTop:6}]}>{BRAND.slogan}</Text>
        <Text style={[ui.small,{fontWeight:'800',marginTop:15}]}>{BRAND.version}</Text>
      </View>
      <View style={{flexDirection:'row',gap:7,marginBottom:15}}>
        {[['heart-outline',favorites,'Yêu thích','Favorites'],['bag-handle-outline',quantity,'Giỏ hàng','Cart'],['receipt-outline',orders,'Đơn hàng','Orders']].map(([icon,value,label,route])=>
          <TouchableOpacity key={label} onPress={()=>navigation.navigate(route)} style={[ui.card,{flex:1,padding:9,alignItems:'center',gap:7,marginBottom:0}]}>
            <Ionicons name={icon} size={22} color={COLORS.primary}/><Text style={ui.price}>{value}</Text><Text style={ui.small}>{label}</Text>
          </TouchableOpacity>)}
      </View>
      <View style={ui.card}>
        <Text style={ui.h2}>Designed & developed by</Text>
        <Text style={[ui.title,{fontSize:23,marginTop:13}]}>{BRAND.author}</Text>
        <Text style={[ui.body,{marginTop:5}]}>MSSV: {BRAND.studentId}</Text>
        <View style={ui.divider}/>
        <Text style={ui.body}>Bài 02 · Bài tập 10</Text>
        <Text style={ui.body}>Ứng dụng giỏ hàng mini với Redux</Text>
        <Text style={ui.body}>React Native · Redux Toolkit · Expo Snack</Text>
      </View>
      <View style={{gap:9}}>
        <Button label="Lịch sử đơn hàng" icon="receipt-outline" onPress={()=>navigation.navigate('Orders')}/>
        <Button secondary label="Sản phẩm yêu thích" icon="heart-outline" onPress={()=>navigation.navigate('Favorites')}/>
      </View>
    </Body>
  </Screen>;
}