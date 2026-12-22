import React,{useState,useRef} from 'react';
import { View,Text,TextInput,TouchableOpacity,ImageBackground,ScrollView,StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { products,categories,bannerImage } from '../data/products';
import { COLORS,BRAND } from '../constants/theme';
import { Screen,ProductGrid,EmptyState,ui } from '../components/UI';
import ProductCard from '../components/ProductCard';

const sorts=[['default','Nổi bật'],['low','Giá thấp → cao'],['high','Giá cao → thấp']];
const normalize=text=>text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d');

export default function HomeScreen({navigation}) {
  const [search,setSearch]=useState('');
  const [category,setCategory]=useState('Tất cả');
  const [sort,setSort]=useState('default');
  const scroll=useRef(null);
  const [listY,setListY]=useState(0);
  const filtered=products.filter(p=>(category==='Tất cả'||p.category===category)&&normalize(p.name+' '+p.category+' '+p.color).includes(normalize(search.trim())));
  if(sort==='low') filtered.sort((a,b)=>a.price-b.price);
  if(sort==='high') filtered.sort((a,b)=>b.price-a.price);
  return <Screen navigation={navigation} title={BRAND.name} subtitle="SEOUL INSPIRED · EST. 2026" current="Home" home>
    <ScrollView ref={scroll} contentContainerStyle={[ui.content,{paddingTop:17}]} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
      <View style={ui.between}>
        <View style={{flex:1}}>
          <Text style={ui.eyebrow}>PHONG CÁCH HẰNG NGÀY</Text>
          <Text style={[ui.title,{marginTop:5,fontSize:30}]}>Mặc theo chất riêng.</Text>
        </View>
        <View style={styles.seal}><Text style={{color:COLORS.primary,fontSize:20,fontWeight:'800'}}>K.</Text></View>
      </View>
      <ImageBackground source={{uri:bannerImage}} imageStyle={{borderRadius:21}} style={styles.hero}>
        <View style={styles.overlay}>
          <Text style={styles.heroLabel}>BỘ SƯU TẬP MỚI</Text>
          <Text style={styles.heroTitle}>Seoul{'\n'}Collection.</Text>
          <Text style={styles.heroText}>Everyday wear, effortless style.</Text>
          <TouchableOpacity style={styles.heroButton} onPress={()=>{setSearch('');setCategory('Tất cả');setSort('default');scroll.current?.scrollTo({y:listY,animated:true});}}>
            <Text style={{fontWeight:'800',color:COLORS.text,fontSize:13}}>Khám phá bộ sưu tập</Text>
            <Ionicons name="arrow-forward" size={17} color={COLORS.text}/>
          </TouchableOpacity>
        </View>
      </ImageBackground>
      <View style={styles.promo}>
        <Ionicons name="pricetag-outline" size={23} color={COLORS.primary}/>
        <View style={{flex:1}}><Text style={{color:COLORS.primary,fontWeight:'800'}}>Ưu đãi dành riêng cho bạn</Text><Text style={ui.small}>Nhập KHOI10 trong giỏ hàng · giảm 10%</Text></View>
      </View>
      <View style={styles.search}>
        <Ionicons name="search-outline" size={20} color={COLORS.textLight}/>
        <TextInput style={{flex:1,minWidth:0,fontSize:14,color:COLORS.text,paddingVertical:12}} value={search} onChangeText={setSearch} placeholder="Tìm tên, danh mục, màu sắc..." placeholderTextColor={COLORS.textLight}/>
        {!!search&&<TouchableOpacity onPress={()=>setSearch('')} accessibilityLabel="Xóa tìm kiếm"><Ionicons name="close-circle" size={20} color={COLORS.textLight}/></TouchableOpacity>}
      </View>
      <Text style={[ui.h2,{marginBottom:10}]}>Danh mục</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{gap:7,paddingBottom:15}}>
        {categories.map(value=><TouchableOpacity key={value} onPress={()=>setCategory(value)} style={[styles.chip,value===category&&styles.active]} accessibilityState={{selected:value===category}}>
          <Text style={{fontSize:12,fontWeight:'700',color:value===category?COLORS.white:COLORS.text}}>{value}</Text>
        </TouchableOpacity>)}
      </ScrollView>
      <View onLayout={e=>setListY(e.nativeEvent.layout.y)}>
        <View style={[ui.between,{marginBottom:12}]}>
          <Text style={ui.h2}>Khám phá sản phẩm</Text><Text style={ui.small}>{filtered.length} sản phẩm</Text>
        </View>
        <View style={[ui.row,{flexWrap:'wrap',gap:6,marginBottom:15}]}>
          <Ionicons name="swap-vertical" color={COLORS.textLight} size={19}/>
          {sorts.map(([id,label])=><TouchableOpacity key={id} accessibilityState={{selected:sort===id}} onPress={()=>setSort(id)} style={[styles.sort,sort===id&&{backgroundColor:COLORS.accent,borderColor:COLORS.primary}]}>
            <Text style={{fontSize:11,color:COLORS.primary,fontWeight:sort===id?'800':'500'}}>{label}</Text>
          </TouchableOpacity>)}
        </View>
      </View>
      {filtered.length?<ProductGrid products={filtered} renderCard={product=><ProductCard product={product} onPress={()=>navigation.navigate('Detail',{productId:product.id})}/>}/>:
        <EmptyState icon="search-outline" title="Không tìm thấy sản phẩm" description="Thử từ khóa khác hoặc chọn lại danh mục." action="Xem tất cả" onPress={()=>{setSearch('');setCategory('Tất cả');}}/>}
      <View style={styles.footer}>
        <Text style={{fontSize:21,fontWeight:'800',letterSpacing:2,color:COLORS.text}}>{BRAND.name}</Text>
        <Text style={ui.small}>{BRAND.slogan}</Text>
        <Text style={[ui.small,{color:COLORS.primary,fontWeight:'700',marginTop:8}]}>Designed by {BRAND.author} · {BRAND.studentId}</Text>
      </View>
    </ScrollView>
  </Screen>;
}
const styles=StyleSheet.create({
  seal:{width:46,height:46,borderRadius:23,backgroundColor:COLORS.accent,justifyContent:'center',alignItems:'center'},
  hero:{marginVertical:17,minHeight:250,borderRadius:21,overflow:'hidden',backgroundColor:'#686F5F'},
  overlay:{padding:22,flex:1,justifyContent:'center',backgroundColor:'rgba(28,34,27,0.48)'},
  heroLabel:{fontSize:10,letterSpacing:2,fontWeight:'800',color:'#E6EADB'},
  heroTitle:{fontSize:43,lineHeight:46,letterSpacing:-1.7,fontWeight:'800',color:'white',marginVertical:10},
  heroText:{fontSize:13,color:'white',marginBottom:17},
  heroButton:{alignSelf:'flex-start',flexDirection:'row',alignItems:'center',gap:10,backgroundColor:COLORS.surface,borderRadius:10,paddingHorizontal:13,paddingVertical:12},
  promo:{flexDirection:'row',alignItems:'center',gap:12,backgroundColor:COLORS.accent,borderRadius:15,padding:13,marginBottom:15},
  search:{flexDirection:'row',alignItems:'center',gap:10,paddingHorizontal:13,backgroundColor:COLORS.surface,borderWidth:1,borderColor:COLORS.border,borderRadius:14,marginBottom:21},
  chip:{paddingHorizontal:15,paddingVertical:10,borderRadius:20,backgroundColor:COLORS.surface,borderWidth:1,borderColor:COLORS.border},
  active:{backgroundColor:COLORS.primary,borderColor:COLORS.primary},
  sort:{borderWidth:1,borderColor:COLORS.border,borderRadius:8,paddingHorizontal:9,paddingVertical:8,backgroundColor:COLORS.surface},
  footer:{borderTopWidth:1,borderColor:COLORS.border,paddingVertical:25,marginTop:12,alignItems:'center',gap:5},
});