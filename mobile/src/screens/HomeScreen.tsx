import React,{useEffect,useState} from 'react';
import { Alert, Image, Linking, Pressable, Text, TextInput, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Screen } from '../components/Screen';
import { Loading } from '../components/UI';
import { api } from '../api/client';

const C={ink:'#38243A',muted:'#806C7D',primary:'#754568',deep:'#603653',pink:'#F8E8EF',soft:'#FBEFF2',line:'#EBDCE4',white:'#FFFFFF',peach:'#F6D8CF',gold:'#D9A58C'};
const services=[
 {title:'الأطباء',query:'طبيب',icon:'doctor'},
 {title:'المستشفيات',query:'مستشفى',icon:'hospital-building'},
 {title:'المراكز',query:'مركز طبي',icon:'hospital'},
 {title:'العيادات',query:'عيادة',icon:'stethoscope'},
 {title:'المختبرات',query:'مختبر',icon:'microscope'},
 {title:'الأشعة',query:'أشعة',icon:'radiology-box'},
 {title:'الرنين المغناطيسي',query:'رنين مغناطيسي',icon:'magnet'},
 {title:'المفراس CT',query:'مفراس CT',icon:'monitor'},
 {title:'السونار',query:'سونار',icon:'ultrasound'},
 {title:'الصيدليات',query:'صيدلية',icon:'pill'},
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
 const search=()=>{if(q.trim())onSearch('doctors',q.trim());else onSearch('doctors','');};
 return <Screen style={{paddingHorizontal:16,paddingTop:12,backgroundColor:'#FFF9FA'}}>
  <View style={{flexDirection:'row',alignItems:'center',justifyContent:'space-between',marginBottom:8}}>
   <Pressable onPress={onNotifications} style={{width:44,height:44,borderRadius:15,backgroundColor:C.pink,alignItems:'center',justifyContent:'center'}}><MaterialCommunityIcons name="bell-outline" size={23} color={C.primary}/><View style={{position:'absolute',top:5,right:6,width:8,height:8,borderRadius:5,backgroundColor:'#E45C65'}}/></Pressable>
   <View style={{alignItems:'center',flexDirection:'row',gap:7}}><View style={{alignItems:'flex-end'}}><Text style={{fontSize:27,fontWeight:'900',color:C.primary}}>طبيبي</Text><Text style={{fontSize:11,color:C.muted,letterSpacing:.5}}>صحتك أولويتنا</Text></View><View style={{width:43,height:43,borderRadius:15,backgroundColor:C.primary,alignItems:'center',justifyContent:'center'}}><MaterialCommunityIcons name="heart-pulse" size={27} color="#FFFFFF"/></View></View>
   <Pressable onPress={onProfile} style={{width:44,height:44,borderRadius:15,backgroundColor:C.pink,alignItems:'center',justifyContent:'center'}}><MaterialCommunityIcons name="menu" size={25} color={C.primary}/></Pressable>
  </View>
  <Text style={{fontSize:17,fontWeight:'800',color:C.ink,textAlign:'center',marginBottom:13}}>رعايتك الصحية... أقرب وأسهل</Text>
  <View style={{height:54,borderRadius:18,backgroundColor:'#FFFFFF',borderWidth:1,borderColor:C.line,flexDirection:'row',alignItems:'center',paddingHorizontal:14,marginBottom:17}}>
   <Pressable onPress={search}><MaterialCommunityIcons name="magnify" size={26} color={C.primary}/></Pressable>
   <TextInput value={q} onChangeText={setQ} onSubmitEditing={search} returnKeyType="search" placeholder="ابحث عن طبيب أو اختصاص" placeholderTextColor="#A18D9D" textAlign="right" style={{flex:1,fontSize:15,color:C.ink,paddingHorizontal:10}}/>
  </View>
  <View style={{backgroundColor:C.soft,borderRadius:25,minHeight:190,overflow:'hidden',padding:19,marginBottom:19,borderWidth:1,borderColor:'#F0E1E7'}}>
   <View style={{position:'absolute',right:-27,top:-24,width:150,height:150,borderRadius:80,backgroundColor:'#E7C9D8'}}/>
   <View style={{position:'absolute',right:16,top:24,width:104,height:104,borderRadius:55,backgroundColor:'#D7B4C9',alignItems:'center',justifyContent:'center'}}><MaterialCommunityIcons name="doctor" size={74} color={C.deep}/></View>
   <View style={{width:'62%',alignItems:'flex-start'}}>
    <Text style={{fontSize:22,fontWeight:'900',color:C.primary,textAlign:'right',lineHeight:31}}>رعايتك الصحية{ '\n' }بين أيدٍ أمينة</Text>
    <Text style={{fontSize:13,color:C.ink,textAlign:'right',marginTop:7}}>مع طبيبي... صحتك أسهل</Text>
    <Pressable onPress={()=>onSearch('doctors','')} style={{marginTop:15,backgroundColor:C.primary,borderRadius:22,paddingHorizontal:20,paddingVertical:10,flexDirection:'row',alignItems:'center',gap:7}}><Text style={{color:'#FFFFFF',fontWeight:'900',fontSize:14}}>احجز الآن</Text><MaterialCommunityIcons name="arrow-left" size={18} color="#FFFFFF"/></Pressable>
   </View>
   <View style={{position:'absolute',bottom:12,left:0,right:0,flexDirection:'row',justifyContent:'center',gap:7}}><View style={{width:8,height:8,borderRadius:5,backgroundColor:C.primary}}/><View style={{width:8,height:8,borderRadius:5,backgroundColor:'#D8BACB'}}/><View style={{width:8,height:8,borderRadius:5,backgroundColor:'#D8BACB'}}/></View>
  </View>
  <View style={{flexDirection:'row',justifyContent:'space-between',alignItems:'center',marginBottom:10}}><Text style={{fontSize:19,fontWeight:'900',color:C.ink}}>اكتشف الخدمات</Text><Text style={{fontSize:12,color:C.muted}}>كل احتياجاتك بمكان واحد</Text></View>
  <View style={{flexDirection:'row',flexWrap:'wrap',justifyContent:'space-between',rowGap:10,marginBottom:18}}>
   {services.map((service,i)=><Pressable key={service.title} accessibilityRole="button" accessibilityLabel={`فتح خدمة ${service.title}`} onPress={()=>onSearch(service.title==='الأطباء'?'doctors':'facilities',service.query)} style={{width:'23.7%',minHeight:105,backgroundColor:i%3===0?'#F9E8EE':i%3===1?'#F6EBF2':'#FBEDE8',borderRadius:18,borderWidth:1,borderColor:'#F0E0E7',alignItems:'center',justifyContent:'center',padding:7}}>
    <MaterialCommunityIcons name={service.icon as any} size={31} color={C.primary}/>
    <Text style={{fontSize:11,fontWeight:'800',color:C.ink,textAlign:'center',marginTop:8}}>{service.title}</Text>
   </Pressable>)}
  </View>
  <Pressable onPress={onHealthFile} style={{backgroundColor:'#F6DDE4',borderRadius:20,padding:15,marginBottom:17,flexDirection:'row',alignItems:'center',justifyContent:'space-between'}}>
   <MaterialCommunityIcons name="heart-pulse" size={62} color={C.primary}/>
   <View style={{flex:1,alignItems:'flex-end',marginRight:9}}><Text style={{fontSize:19,fontWeight:'900',color:C.primary}}>خطوة صغيرة لصحة أفضل</Text><Text style={{fontSize:12,color:C.ink,marginTop:4}}>تابع معلوماتك الصحية مع طبيبي</Text></View>
   <MaterialCommunityIcons name="chevron-left" size={24} color={C.primary}/>
  </Pressable>
  {ad&&<Pressable onPress={openAd} style={{backgroundColor:'#FFFFFF',borderRadius:20,borderWidth:1,borderColor:C.line,padding:12,marginBottom:17}}>
   {ad.imageUrl?<Image source={{uri:ad.imageUrl}} style={{width:'100%',height:135,borderRadius:14,marginBottom:8}} resizeMode="cover"/>:null}
   <Text style={{textAlign:'right',fontSize:11,color:C.gold,fontWeight:'900'}}>إعلان مميز</Text>
   <Text numberOfLines={2} style={{textAlign:'right',fontWeight:'900',fontSize:16,color:C.primary,marginTop:4}}>{ad.title}</Text>
   {!!ad.description&&<Text numberOfLines={2} style={{textAlign:'right',color:C.muted,marginTop:4,lineHeight:20}}>{ad.description}</Text>}
  </Pressable>}
  <View style={{backgroundColor:'#F4EAF1',borderRadius:20,padding:14,marginBottom:16,flexDirection:'row',alignItems:'center',gap:10}}>
   <MaterialCommunityIcons name="hospital-building" size={66} color={C.primary}/>
   <View style={{flex:1,alignItems:'flex-end'}}><Text style={{fontSize:19,fontWeight:'900',color:C.primary}}>المستشفيات</Text><Text style={{fontSize:12,color:C.ink,marginTop:3}}>تعرّف على الخدمات والأقسام المتاحة</Text><Pressable onPress={()=>onSearch('facilities','مستشفى')} style={{marginTop:9,backgroundColor:C.primary,paddingHorizontal:16,paddingVertical:8,borderRadius:17}}><Text style={{color:'#FFFFFF',fontWeight:'800',fontSize:12}}>استكشف الآن</Text></Pressable></View>
  </View>
  <Text style={{fontSize:19,fontWeight:'900',color:C.ink,textAlign:'right',marginBottom:8}}>الأطباء والاختصاصات</Text>
  {busy?<Loading/>:cats?.doctors?.length?cats.doctors.slice(0,8).map(x=><Pressable key={x.code} onPress={()=>onSearch('doctors',x.name)} style={{backgroundColor:'#FFFFFF',borderRadius:14,padding:13,marginBottom:7,borderWidth:1,borderColor:C.line,flexDirection:'row',justifyContent:'space-between'}}><Text style={{color:C.primary,fontWeight:'800'}}>‹</Text><Text style={{color:C.ink,fontWeight:'800'}}>{x.name}</Text></Pressable>):<Text style={{color:C.muted,textAlign:'right'}}>ستظهر الاختصاصات عند توفر بياناتها.</Text>}
  <Text style={{fontSize:19,fontWeight:'900',color:C.ink,textAlign:'right',marginTop:12,marginBottom:8}}>المختبرات والفحوصات</Text>
  {busy?<Loading/>:cats?.diagnostics?.length?cats.diagnostics.slice(0,6).map(x=><Pressable key={x.code} onPress={()=>onSearch('facilities',x.name)} style={{backgroundColor:'#FFFFFF',borderRadius:14,padding:13,marginBottom:7,borderWidth:1,borderColor:C.line,flexDirection:'row',justifyContent:'space-between'}}><Text style={{color:C.primary,fontWeight:'800'}}>‹</Text><Text style={{color:C.ink,fontWeight:'800'}}>{x.name}</Text></Pressable>):<Text style={{color:C.muted,textAlign:'right',marginBottom:20}}>ابحث عن المختبر أو خدمة الفحص من الأقسام أعلاه.</Text>}
 </Screen>;
}
