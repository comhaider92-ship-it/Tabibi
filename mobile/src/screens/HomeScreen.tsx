import React,{useEffect,useState} from 'react';
import { Alert, Image, Linking, Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Screen } from '../components/Screen';
import { Loading } from '../components/UI';
import { api } from '../api/client';

const C={ink:'#281D27',muted:'#8C7885',primary:'#7B3D65',deep:'#65304F',soft:'#F8E8EA',pale:'#FBEFF0',line:'#F0DDE2',white:'#FFFAFA',accent:'#D85B70',accentSoft:'#FCE8EB'};
const services=[
 {title:'الصيدليات',query:'صيدلية',icon:'pill'},
 {title:'الأشعة',query:'أشعة',icon:'radiology-box'},
 {title:'الرنين المغناطيسي',query:'رنين مغناطيسي',icon:'magnet'},
 {title:'الأطباء',query:'طبيب',icon:'doctor'},
 {title:'المختبرات',query:'مختبر',icon:'microscope'},
 {title:'المفراس CT',query:'مفراس CT',icon:'monitor'},
 {title:'المراكز',query:'مركز طبي',icon:'hospital'},
 {title:'المستشفيات',query:'مستشفى',icon:'hospital-building'},
 {title:'العيادات',query:'عيادة',icon:'hospital-building'},
 {title:'السونار',query:'سونار',icon:'ultrasound'},
];

export function HomeScreen({onSearch,onBookings,onProfile,onHealthFile,onNotifications,onAdTarget}:{onSearch:(kind:'doctors'|'facilities',q:string)=>void;onBookings:()=>void;onProfile:()=>void;onHealthFile:()=>void;onNotifications:()=>void;onAdTarget:(ad:any)=>void}){
 const [q,setQ]=useState('');
 const [cats,setCats]=useState<{doctors:{code:string;name:string}[];diagnostics:{code:string;name:string}[]}|null>(null);
 const [busy,setBusy]=useState(true);
 const [ad,setAd]=useState<any>(null);
 useEffect(()=>{
  let alive=true;
  api.categories().then(value=>{if(alive)setCats(value);}).catch(e=>Alert.alert('تعذر تحميل الأقسام',e.message)).finally(()=>{if(alive)setBusy(false);});
  api.publicAds('home').then(rows=>{if(!alive)return;const first=rows?.[0];if(first){setAd(first);api.recordAdImpression(first.id).catch(()=>{});}}).catch(()=>{});
  return()=>{alive=false;};
 },[]);
 const openAd=async()=>{if(!ad)return;try{await api.recordAdClick(ad.id);if(ad.targetType&&ad.targetType!=='none'&&ad.targetId){onAdTarget(ad);return;}if(ad.targetUrl)await Linking.openURL(ad.targetUrl);}catch{Alert.alert('تعذر فتح الإعلان','تحقق من اتصال الإنترنت أو رابط الإعلان.');}};
 const search=()=>onSearch('doctors',q.trim());
 const Tile=({item,index}:{item:typeof services[number];index:number})=><Pressable key={item.title} accessibilityRole="button" accessibilityLabel={`فتح خدمة ${item.title}`} onPress={()=>onSearch(item.title==='الأطباء'?'doctors':'facilities',item.query)} style={{width:'23.7%',minHeight:112,backgroundColor:index%2===0?C.soft:C.pale,borderRadius:18,borderWidth:1,borderColor:C.line,alignItems:'center',justifyContent:'center',padding:6,marginBottom:10}}>
   <View style={{width:51,height:51,borderRadius:17,backgroundColor:C.white,alignItems:'center',justifyContent:'center',borderWidth:1,borderColor:'#E4EBF3'}}><MaterialCommunityIcons name={item.icon as any} size={31} color={C.primary}/></View>
   <Text style={{fontSize:12,fontWeight:'900',color:C.ink,textAlign:'center',marginTop:7}}>{item.title}</Text>
  </Pressable>;
 return <Screen style={{paddingHorizontal:16,paddingTop:10,backgroundColor:'#FFF8F8'}}>
  <View style={{flexDirection:'row',alignItems:'center',justifyContent:'space-between',marginBottom:12}}>
   <Pressable onPress={onNotifications} accessibilityRole="button" accessibilityLabel="الإشعارات" style={{width:42,height:42,borderRadius:14,backgroundColor:C.soft,alignItems:'center',justifyContent:'center'}}><MaterialCommunityIcons name="bell-outline" size={23} color={C.primary}/></Pressable>
   <View style={{alignItems:'center',flexDirection:'row',gap:7}}><View style={{alignItems:'flex-end'}}><Text style={{fontSize:29,fontWeight:'900',color:C.deep}}>طبيبي</Text><Text style={{fontSize:11,color:C.muted}}>صحتك بين يديك</Text></View><View style={{width:42,height:42,borderRadius:14,backgroundColor:C.primary,alignItems:'center',justifyContent:'center'}}><MaterialCommunityIcons name="heart-pulse" size={27} color={C.white}/></View></View>
   <Pressable onPress={onProfile} accessibilityRole="button" accessibilityLabel="القائمة" style={{width:42,height:42,borderRadius:14,backgroundColor:C.soft,alignItems:'center',justifyContent:'center'}}><MaterialCommunityIcons name="menu" size={24} color={C.primary}/></Pressable>
  </View>
  <View style={{height:54,borderRadius:19,backgroundColor:C.white,borderWidth:1,borderColor:C.line,flexDirection:'row',alignItems:'center',paddingHorizontal:13,marginBottom:15}}>
   <Pressable onPress={search}><MaterialCommunityIcons name="magnify" size={25} color={C.primary}/></Pressable>
   <TextInput value={q} onChangeText={setQ} onSubmitEditing={search} returnKeyType="search" placeholder="ابحث عن طبيب أو مركز أو خدمة..." placeholderTextColor="#91A0B1" textAlign="right" style={{flex:1,fontSize:14,color:C.ink,paddingHorizontal:9}}/>
  </View>
  <Pressable onPress={()=>onSearch('doctors','')} style={{backgroundColor:'#F5E4E9',borderRadius:23,minHeight:174,overflow:'hidden',padding:18,marginBottom:17,borderWidth:1,borderColor:C.line}}>
   <View style={{position:'absolute',right:-23,top:-35,width:170,height:170,borderRadius:90,backgroundColor:'#E9D3E0'}}/>
   <View style={{position:'absolute',right:16,top:25,width:112,height:112,borderRadius:58,backgroundColor:'#E4C5D8',alignItems:'center',justifyContent:'center'}}><MaterialCommunityIcons name="doctor" size={77} color={C.deep}/></View>
   <View style={{width:'62%',alignItems:'flex-start'}}>
    <Text style={{fontSize:23,fontWeight:'900',color:C.deep,textAlign:'right',lineHeight:32}}>رعاية صحية أفضل{ '\n' }لحياة أكثر صحة</Text>
    <Text style={{fontSize:13,color:C.ink,textAlign:'right',marginTop:7}}>مع طبيبي .. صحتك أسهل</Text>
    <View style={{marginTop:13,backgroundColor:C.primary,borderRadius:20,paddingHorizontal:18,paddingVertical:9,flexDirection:'row',alignItems:'center',gap:6}}><Text style={{color:C.white,fontWeight:'900',fontSize:13}}>احجز الآن</Text><MaterialCommunityIcons name="arrow-left" size={17} color={C.white}/></View>
   </View>
  </Pressable>
  <View style={{flexDirection:'row',justifyContent:'space-between',alignItems:'center',marginBottom:10}}><Text style={{fontSize:19,fontWeight:'900',color:C.ink}}>الخدمات الطبية</Text><Text style={{fontSize:12,color:C.muted}}>اكتشف ما تحتاجه</Text></View>
  <View style={{flexDirection:'row',flexWrap:'wrap',justifyContent:'space-between',marginBottom:8}}>
   {services.map((item,index)=><Tile key={item.title} item={item} index={index}/>)}
  </View>
  <Pressable onPress={onHealthFile} style={{backgroundColor:'#F8E5E8',borderRadius:20,padding:14,marginBottom:15,flexDirection:'row',alignItems:'center',justifyContent:'space-between',borderWidth:1,borderColor:'#F0DDE2'}}>
   <MaterialCommunityIcons name="heart-pulse" size={54} color={C.primary}/>
   <View style={{flex:1,alignItems:'flex-end',marginRight:9}}><Text style={{fontSize:17,fontWeight:'900',color:C.deep}}>صحتك تهمنا</Text><Text style={{fontSize:12,color:C.ink,marginTop:4}}>تابع معلوماتك الصحية مع طبيبي</Text></View>
   <MaterialCommunityIcons name="chevron-left" size={23} color={C.primary}/>
  </Pressable>
  {ad&&<Pressable onPress={openAd} style={{backgroundColor:C.white,borderRadius:19,borderWidth:1,borderColor:C.line,padding:11,marginBottom:15}}>
   {ad.imageUrl?<Image source={{uri:ad.imageUrl}} style={{width:'100%',height:132,borderRadius:13,marginBottom:8}} resizeMode="cover"/>:null}
   <Text style={{textAlign:'right',fontSize:11,color:C.accent,fontWeight:'900'}}>إعلان مميز</Text>
   <Text numberOfLines={2} style={{textAlign:'right',fontWeight:'900',fontSize:15,color:C.deep,marginTop:4}}>{ad.title}</Text>
   {!!ad.description&&<Text numberOfLines={2} style={{textAlign:'right',color:C.muted,marginTop:4,lineHeight:20}}>{ad.description}</Text>}
  </Pressable>}
  <View style={{backgroundColor:'#F9E9EC',borderRadius:19,padding:13,marginBottom:15,flexDirection:'row',alignItems:'center',gap:10}}>
   <MaterialCommunityIcons name="hospital-building" size={57} color={C.primary}/>
   <View style={{flex:1,alignItems:'flex-end'}}><Text style={{fontSize:18,fontWeight:'900',color:C.deep}}>المستشفيات والمراكز</Text><Text style={{fontSize:12,color:C.ink,marginTop:3}}>تعرّف على الأقسام والخدمات المتاحة</Text><Pressable onPress={()=>onSearch('facilities','مستشفى')} style={{marginTop:8,backgroundColor:C.primary,paddingHorizontal:15,paddingVertical:7,borderRadius:16}}><Text style={{color:C.white,fontWeight:'800',fontSize:12}}>ادخل الآن</Text></Pressable></View>
  </View>
  <View style={{flexDirection:'row',alignItems:'center',justifyContent:'space-between',marginBottom:8}}><Text style={{fontSize:18,fontWeight:'900',color:C.ink}}>الاختصاصات الطبية</Text><Text style={{fontSize:12,color:C.primary,fontWeight:'800'}}>عرض الكل ({cats?.doctors?.length||38})</Text></View>
  {busy?<Loading/>:<ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{gap:9,paddingBottom:18,flexDirection:'row-reverse'}}>{(cats?.doctors||[]).map((item,index)=><Pressable key={item.code} onPress={()=>onSearch('doctors',item.name)} style={{width:88,minHeight:88,backgroundColor:C.white,borderWidth:1,borderColor:C.line,borderRadius:14,alignItems:'center',justifyContent:'center',padding:6,marginBottom:5}}><View style={{width:35,height:35,borderRadius:11,backgroundColor:C.soft,alignItems:'center',justifyContent:'center'}}><MaterialCommunityIcons name={['baby-face-outline','heart-pulse','stethoscope','eye-outline','brain','bone','tooth-outline','ear-hearing'][index%8] as any} size={21} color={C.primary}/></View><Text numberOfLines={2} style={{fontSize:10.5,fontWeight:'800',color:C.ink,textAlign:'center',marginTop:5,lineHeight:14}}>{item.name}</Text></Pressable>)}</ScrollView>}
  <Text style={{fontSize:18,fontWeight:'900',color:C.ink,textAlign:'right',marginBottom:8}}>الفحوصات والتصوير</Text>
  {busy?<Loading/>:cats?.diagnostics?.length?cats.diagnostics.slice(0,6).map(item=><Pressable key={item.code} onPress={()=>onSearch('facilities',item.name)} style={{backgroundColor:C.white,borderRadius:14,padding:12,marginBottom:7,borderWidth:1,borderColor:C.line,flexDirection:'row',justifyContent:'space-between'}}><Text style={{color:C.primary,fontWeight:'900'}}>‹</Text><Text style={{color:C.ink,fontWeight:'800'}}>{item.name}</Text></Pressable>):<Text style={{color:C.muted,textAlign:'right',marginBottom:18}}>ابحث عن خدمة الفحص من الأقسام أعلاه.</Text>}
 </Screen>;
}
