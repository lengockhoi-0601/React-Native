import React from 'react';
import { products } from '../data/products';
import { Screen,EmptyState } from '../components/UI';
import ProductDetail from '../components/ProductDetail';

export default function DetailScreen({ navigation,route }) {
  const product=products.find(p=>p.id===route.params?.productId);
  return <Screen navigation={navigation} title="Chi tiết sản phẩm">
    {product?<ProductDetail key={product.id} product={product} onGoToCart={()=>navigation.navigate('Cart')}/>:
      <EmptyState icon="alert-circle-outline" title="Không tìm thấy sản phẩm" description="Sản phẩm không còn trong danh mục." action="Về trang chủ" onPress={()=>navigation.navigate('Home')}/>}
  </Screen>;
}