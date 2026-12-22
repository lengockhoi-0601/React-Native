import React from 'react';
import { Text } from 'react-native';
import { useSelector } from 'react-redux';
import { selectFavorites } from '../redux/cartSlice';
import { products } from '../data/products';
import { Screen,Body,ProductGrid,EmptyState,ui } from '../components/UI';
import ProductCard from '../components/ProductCard';

export default function FavoritesScreen({navigation}) {
  const favorites=useSelector(selectFavorites);
  const selected=products.filter(p=>favorites.includes(p.id));
  return <Screen navigation={navigation} title="Yêu thích" subtitle="YOUR WISHLIST" current="Favorites">
    {!selected.length?<EmptyState icon="heart-outline" title="Chưa có sản phẩm yêu thích" description="Nhấn biểu tượng trái tim trên sản phẩm để lưu lựa chọn của bạn." action="Khám phá ngay" onPress={()=>navigation.navigate('Home')}/>:
      <Body style={{paddingTop:20}}>
        <Text style={ui.title}>Những món đồ bạn thích.</Text>
        <Text style={[ui.body,{marginTop:8,marginBottom:19}]}>{selected.length} sản phẩm đã lưu</Text>
        <ProductGrid products={selected} renderCard={product=><ProductCard product={product} onPress={()=>navigation.navigate('Detail',{productId:product.id})}/>}/>
      </Body>}
  </Screen>;
}