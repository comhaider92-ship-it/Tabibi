import React,{useEffect,useState} from 'react';
import { Alert, Image, Linking, Pressable, Text, View } from 'react-native';
import { Screen } from '../components/Screen';
import { Action, Field, Heading, Item, Loading, Body } from '../components/UI';
import { api } from '../api/client';

const services=[
 {title:'المستشفيات',query:'مستشفى',icon:'🏥'},
 {title:'المراكز الطبية',query:'مركز طبي',icon:'🏨'},
 {title:'العيادات',query:'عيادة',icon:'🩺'},
 {title:'المختبرات',query:'مختبر',icon:'🧪'},
 {title:'الأشعة',query:'أشعة',icon:'🩻'},
 {title:'الرنين المغناطيسي',query:'رنين مغناطيسي',icon:'🧲'},
 {title:'المفراس CT',query:'مفراس CT',icon:'🖥️'},
 {title:'السونار',query:'سونار',icon:'📡'},
 {title:'الصيدليات',query:'صيدلية',icon:'💊'},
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

 const openAd=async()=>{
  if(!ad)return;
  try{
   await api.recordAdClick(ad.id);
   if(ad.targetType&&ad.targetType!=='none'&&ad.targetId){onAdTarget(ad);return;}
   if(ad.targetUrl)await Linking.openURL(ad.targetUrl);
  }catch{Alert.alert('تعذر فتح الإعلان','تحقق من اتصال الإنترنت أو رابط الإعلان.');}
 };

 const footer=<View style={{flexDirection:'row',justifyContent:'space-around',alignItems:'center'}}>{[{label:'الرئيسية',icon:'⌂',active:true,action:()=>{}},{label:'المواعيد',icon:'▣',action:onBookings},{label:'الإشعارات',icon:'♧',action:onNotifications},{label:'حسابي',icon:'◉',action:onProfile},{label:'المزيد',icon:'⋯',action:onHealthFile}].map(item=><Pressable key={item.label} accessibilityRole="button" accessibilityLabel={item.label} onPress={item.action} style={{flex:1,alignItems:'center',paddingVertical:5}}><Text style={{fontSize:19,color:item.active?'#59658F':'#778196',fontWeight:'800'}}>{item.icon}</Text><Text style={{fontSize:10,color:item.active?'#59658F':'#778196',fontWeight:item.active?'900':'600',marginTop:3}}>{item.label}</Text></Pressable>)}</View>;\n\n return <Screen footer={footer}>
  <View style={{backgroundColor:'#29344E',borderRadius:22,padding:18,marginBottom:16}}>
   <Text style={{color:'#FFFFFF',fontSize:25,fontWeight:'900',textAlign:'right'}}>طبيبي ✚</Text>
   <Text style={{color:'#E3E6EF',fontSize:14,textAlign:'right',marginTop:6,lineHeight:22}}>رعايتك الصحية أقرب وأسهل. ابحث عن الطبيب أو الخدمة المناسبة لك.</Text>
   <View style={{backgroundColor:'#FFFFFF',borderRadius:14,paddingHorizontal:10,marginTop:14}}>
    <Field value={q} onChangeText={setQ} placeholder="اسم الطبيب، الاختصاص أو الخدمة" returnKeyType="search" onSubmitEditing={()=>onSearch('doctors',q.trim())}/>
   </View>
   <Pressable accessibilityRole="button" accessibilityLabel="ابحث عن طبيب" onPress={()=>onSearch('doctors',q.trim())} style={{backgroundColor:'#EEF0F6',padding:12,borderRadius:12,alignItems:'center',marginTop:10}}>
    <Text style={{color:'#29344E',fontWeight:'900'}}>ابحث الآن</Text>
   </Pressable>
  </View>

  {ad&&<Pressable accessibilityRole="button" accessibilityLabel={'إعلان: '+ad.title} onPress={openAd} style={{backgroundColor:'#F2F3F8',borderRadius:16,padding:12,marginBottom:14,borderWidth:1,borderColor:'#E1E4ED'}}>
   {ad.imageUrl&&<Image source={{uri:ad.imageUrl}} style={{width:'100%',height:145,borderRadius:11,marginBottom:8}} resizeMode="cover"/>}
   <Text style={{textAlign:'right',fontSize:11,color:'#59658F',fontWeight:'800'}}>إعلان</Text>
   <Text numberOfLines={2} style={{textAlign:'right',fontWeight:'900',fontSize:16,color:'#29344E',marginTop:3}}>{ad.title}</Text>
   {!!ad.description&&<Text numberOfLines={3} style={{textAlign:'right',color:'#6D778B',marginTop:4,lineHeight:20}}>{ad.description}</Text>}
  </Pressable>}

  <View style={{flexDirection:'row',gap:9,marginBottom:5}}>
   <Pressable accessibilityRole="button" onPress={onBookings} style={{flex:1,backgroundColor:'#EEF0F6',borderRadius:15,padding:13,alignItems:'center'}}>
    <Text style={{fontSize:21}}>📅</Text><Text style={{color:'#59658F',fontWeight:'800',marginTop:5}}>مواعيدي</Text>
   </Pressable>
   <Pressable accessibilityRole="button" onPress={onHealthFile} style={{flex:1,backgroundColor:'#EEF0F6',borderRadius:15,padding:13,alignItems:'center'}}>
    <Text style={{fontSize:21}}>📋</Text><Text style={{color:'#59658F',fontWeight:'800',marginTop:5}}>ملفي الصحي</Text>
   </Pressable>
   <Pressable accessibilityRole="button" onPress={onProfile} style={{flex:1,backgroundColor:'#F2F3F8',borderRadius:15,padding:13,alignItems:'center'}}>
    <Text style={{fontSize:21}}>👤</Text><Text style={{color:'#6D778B',fontWeight:'800',marginTop:5}}>حسابي</Text>
   </Pressable>
  </View>

  <Heading>استكشف الخدمات الطبية</Heading>
  <Body>اختر نوع الخدمة لعرض المستشفيات والمراكز والجهات المتاحة في محافظتك.</Body>
  <View style={{flexDirection:'row',flexWrap:'wrap',gap:9,marginTop:10}}>
   {services.map(service=><Pressable key={service.title} accessibilityRole="button" accessibilityLabel={'بحث '+service.title} onPress={()=>onSearch('facilities',service.query)} style={{width:'31.5%',minHeight:98,backgroundColor:'#FFFFFF',borderWidth:1,borderColor:'#E1E4ED',borderRadius:15,padding:9,alignItems:'center',justifyContent:'center'}}>
    <Text style={{fontSize:25}}>{service.icon}</Text>
    <Text numberOfLines={2} style={{fontSize:12,fontWeight:'800',color:'#29344E',textAlign:'center',marginTop:7}}>{service.title}</Text>
   </Pressable>)}
  </View>

  <Heading>الأطباء والاختصاصات</Heading>
  {busy?<Loading/>:cats?.doctors?.length?cats.doctors.map(x=><Item key={x.code} title={x.name} onPress={()=>onSearch('doctors',x.name)}/>):<Body>ستظهر الاختصاصات عند توفر بياناتها.</Body>}

  <Heading>المختبرات ومراكز الفحوصات</Heading>
  {busy?<Loading/>:cats?.diagnostics?.length?cats.diagnostics.map(x=><Item key={x.code} title={x.name} onPress={()=>onSearch('facilities',x.name)}/>):<Body>يمكنك البحث عن المختبر أو خدمة الفحص من قسم الخدمات الطبية أعلاه.</Body>}
 </Screen>;
}
