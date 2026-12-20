import React,{useEffect,useState} from 'react';
import { Alert, Image, Linking, Pressable, Text, View } from 'react-native';
import { Screen } from '../components/Screen';
import { Action, Field, Heading, Item, Loading, Body } from '../components/UI';
import { api } from '../api/client';
import { MEDICAL_SPECIALTIES, FEATURED_SPECIALTY_NAMES } from '../medical/medicalSpecialties';

const SPECIALTY_TONES = [
 {background:'#E8F2ED',border:'#D8E8DF',icon:'#397B68'},
 {background:'#F8EFE7',border:'#F0E1D2',icon:'#A87952'},
 {background:'#EAF0F8',border:'#DCE5F1',icon:'#5577A2'},
 {background:'#F2ECF6',border:'#E8DDED',icon:'#80618F'},
];

export function HomeScreen({query,onQueryChange,onSearch,onBookings,onProfile,onHealthFile,onAdTarget}:{query:string;onQueryChange:(q:string)=>void;onSearch:(kind:'doctors'|'facilities',q:string,fromSpecialty?:boolean)=>void;onBookings:()=>void;onProfile:()=>void;onHealthFile:()=>void;onAdTarget:(ad:any)=>void}){
 const [showAllSpecialties,setShowAllSpecialties]=useState(false);
 const [cats,setCats]=useState<{doctors:{code:string;name:string}[];diagnostics:{code:string;name:string}[]}|null>(null);
 const [busy,setBusy]=useState(true);
 const [ad,setAd]=useState<any>(null);

 useEffect(()=>{
  api.categories().then(setCats).catch(e=>Alert.alert('تعذر تحميل الأقسام',e.message)).finally(()=>setBusy(false));
  api.publicAds('home').then(rows=>{const first=rows?.[0];if(first){setAd(first);api.recordAdImpression(first.id).catch(()=>{});}}).catch(()=>{});
 },[]);

 const openAd=async()=>{
  if(!ad)return;
  try{
   await api.recordAdClick(ad.id);
   if(ad.targetType&&ad.targetType!=='none'&&ad.targetId){onAdTarget(ad);return;}
   if(ad.targetUrl)await Linking.openURL(ad.targetUrl);
  }catch{Alert.alert('تعذر فتح الإعلان','تحقق من اتصال الإنترنت أو رابط الإعلان.');}
 };

 const visibleSpecialties=showAllSpecialties
  ? MEDICAL_SPECIALTIES
  : MEDICAL_SPECIALTIES.filter(x=>FEATURED_SPECIALTY_NAMES.includes(x.name));

 return <Screen>
  <Heading>طبيبي</Heading>
  <Body>الرعاية الصحية أقرب إليك</Body>
  {ad&&<Pressable onPress={openAd} style={{backgroundColor:'#EAF2F8',borderRadius:14,padding:12,marginVertical:10,borderWidth:1,borderColor:'#D7E3EF'}}>
   {ad.imageUrl&&<Image source={{uri:ad.imageUrl}} style={{width:'100%',height:135,borderRadius:10,marginBottom:8}} resizeMode="cover"/>}
   <Text style={{textAlign:'right',fontSize:11,color:'#356A9A',fontWeight:'800'}}>إعلان</Text>
   <Text style={{textAlign:'right',fontWeight:'800',fontSize:16,color:'#20364B',marginTop:3}}>{ad.title}</Text>
   {!!ad.description&&<Text style={{textAlign:'right',color:'#637A90',marginTop:4}}>{ad.description}</Text>}
  </Pressable>}
  <Field value={query} onChangeText={onQueryChange} placeholder="ابحث باسم الطبيب أو المختبر أو الخدمة" returnKeyType="search" onSubmitEditing={()=>onSearch('doctors',query)}/>
  <Action title="بحث عن طبيب" onPress={()=>onSearch('doctors',query)}/>
  <Action title="بحث عن مختبر أو مركز" onPress={()=>onSearch('facilities',query)}/>
  <Action title="حجوزاتي" onPress={onBookings}/>
  <Action title="ملفي الصحي" onPress={onHealthFile}/>
  <Action title="ملفي الشخصي" onPress={onProfile}/>

  <View style={{flexDirection:'row',alignItems:'center',justifyContent:'space-between',marginTop:8,marginBottom:8}}>
   <Text style={{fontSize:12,color:'#2D7771',fontWeight:'900'}}>{showAllSpecialties?'38 اختصاصاً':'عرض الكل'}</Text>
   <Text style={{fontSize:21,fontWeight:'900',color:'#243B3A'}}>الأطباء والاختصاصات</Text>
  </View>
  {busy?<Loading/>:<>
   <View style={{flexDirection:'row',flexWrap:'wrap',justifyContent:'space-between'}}>
    {visibleSpecialties.map((x,i)=>{
     const tone=SPECIALTY_TONES[i%SPECIALTY_TONES.length];
     return <Pressable key={x.name} onPress={()=>onSearch('doctors',x.name,true)} android_ripple={{color:'#E8F0EB'}} style={({pressed})=>({
      width:'31.7%',
      minHeight:102,
      marginBottom:9,
      paddingHorizontal:5,
      paddingTop:10,
      paddingBottom:8,
      alignItems:'center',
      justifyContent:'flex-start',
      backgroundColor:'#FFFFFF',
      borderRadius:16,
      borderWidth:1,
      borderColor:pressed?'#BFD7CA':'#E0E9E4',
      elevation:1,
      opacity:pressed?0.88:1,
     })}>
      <View style={{width:42,height:42,borderRadius:14,backgroundColor:tone.background,borderWidth:1,borderColor:tone.border,alignItems:'center',justifyContent:'center',marginBottom:7}}>
       <Text style={{fontSize:22,lineHeight:28}}>{x.icon}</Text>
      </View>
      <Text numberOfLines={2} adjustsFontSizeToFit style={{fontSize:10.5,lineHeight:15,color:'#243B3A',fontWeight:'800',textAlign:'center',includeFontPadding:false}}>{x.name}</Text>
     </Pressable>;
    })}
   </View>
   <Pressable onPress={()=>setShowAllSpecialties(!showAllSpecialties)} style={({pressed})=>({backgroundColor:'#F0F6F2',borderRadius:14,paddingVertical:12,paddingHorizontal:14,marginTop:2,marginBottom:10,borderWidth:1,borderColor:'#DCE9E1',alignItems:'center',opacity:pressed?0.8:1})}>
    <Text style={{fontSize:12,color:'#2D7771',fontWeight:'900'}}>{showAllSpecialties?'إخفاء الاختصاصات الإضافية ↑':'عرض جميع الاختصاصات الـ 38 ↓'}</Text>
   </Pressable>
  </>}
  <Heading>المختبرات ومراكز الفحوصات</Heading>
  {cats?.diagnostics.map(x=><Item key={x.code} title={x.name} onPress={()=>onSearch('facilities',x.name)}/>)}
 </Screen>;
}
