import React,{useEffect,useMemo,useState} from 'react';
import {Alert,Image,Linking,Pressable,Text,View} from 'react-native';
import {Screen} from '../components/Screen';
import {Action,Field,Heading,Item,Loading,Body} from '../components/UI';
import {api} from '../api/client';
import {MEDICAL_SPECIALTIES,FEATURED_SPECIALTY_NAMES} from '../medical/medicalSpecialties';

export function HomeScreen({onSearch,onBookings,onProfile,onHealthFile,onAdTarget}:{onSearch:(kind:'doctors'|'facilities',q:string)=>void;onBookings:()=>void;onProfile:()=>void;onHealthFile:()=>void;onAdTarget:(ad:any)=>void}){
 const [q,setQ]=useState('');const [cats,setCats]=useState<{doctors:{code:string;name:string}[];diagnostics:{code:string;name:string}[]}|null>(null);const [busy,setBusy]=useState(true);const [ad,setAd]=useState<any>(null);const [showAll,setShowAll]=useState(false);
 useEffect(()=>{api.categories().then(setCats).catch(e=>Alert.alert('تعذر تحميل الأقسام',e.message)).finally(()=>setBusy(false));api.publicAds('home').then(rows=>{const first=rows?.[0];if(first){setAd(first);api.recordAdImpression(first.id).catch(()=>{});}}).catch(()=>{});},[]);
 const openAd=async()=>{if(!ad)return;try{await api.recordAdClick(ad.id);if(ad.targetType&&ad.targetType!=='none'&&ad.targetId){onAdTarget(ad);return;}if(ad.targetUrl)await Linking.openURL(ad.targetUrl);}catch{Alert.alert('تعذر فتح الإعلان','تحقق من اتصال الإنترنت أو رابط الإعلان.');}};
 const shown=useMemo(()=>showAll?MEDICAL_SPECIALTIES:MEDICAL_SPECIALTIES.filter(x=>FEATURED_SPECIALTY_NAMES.includes(x.name)),[showAll]);
 const card=(name:string,icon:string,onPress:()=>void)=><Pressable key={name} onPress={onPress} style={({pressed})=>({width:'31.5%',minHeight:112,backgroundColor:'#FFFFFF',borderColor:'#DCE6EF',borderWidth:1,borderRadius:18,paddingVertical:12,paddingHorizontal:5,marginBottom:9,alignItems:'center',justifyContent:'center',opacity:pressed ? 0.8 : 1})}><View style={{width:43,height:43,borderRadius:15,backgroundColor:'#EAF2F8',alignItems:'center',justifyContent:'center'}}><Text style={{fontSize:23}}>{icon}</Text></View><Text style={{color:'#20364B',fontWeight:'800',fontSize:12,textAlign:'center',marginTop:8,lineHeight:18}}>{name}</Text></Pressable>;
 return <Screen><Heading>طبيبي</Heading><Body>الرعاية الصحية أقرب إليك</Body>
 {ad&&<Pressable onPress={openAd} style={{backgroundColor:'#EAF2F8',borderRadius:18,padding:12,marginVertical:10,borderWidth:1,borderColor:'#D7E3EF'}}>{ad.imageUrl&&<Image source={{uri:ad.imageUrl}} style={{width:'100%',height:135,borderRadius:12,marginBottom:8}} resizeMode="cover"/>}<Text style={{textAlign:'right',fontSize:11,color:'#356A9A',fontWeight:'800'}}>إعلان طبي</Text><Text style={{textAlign:'right',fontWeight:'800',fontSize:16,color:'#20364B',marginTop:3}}>{ad.title}</Text>{!!ad.description&&<Text style={{textAlign:'right',color:'#637A90',marginTop:4}}>{ad.description}</Text>}</Pressable>}
 <Field value={q} onChangeText={setQ} placeholder="ابحث عن طبيب أو اختصاص أو مركز..." returnKeyType="search" onSubmitEditing={()=>onSearch('doctors',q)}/>
 <View style={{flexDirection:'row',gap:8}}><View style={{flex:1}}><Action title="بحث عن طبيب" onPress={()=>onSearch('doctors',q)}/></View><View style={{flex:1}}><Action title="المراكز والفحوصات" onPress={()=>onSearch('facilities',q)}/></View></View>
 <Heading>اختصاصات الأطباء</Heading><Body>اختَر الاختصاص مباشرة، أو استعرض القائمة الكاملة.</Body>
 {busy?<Loading/>:<View style={{flexDirection:'row',flexWrap:'wrap',justifyContent:'space-between'}}>{shown.map(s=>card(s.name,s.icon,()=>onSearch('doctors',s.name)))}</View>}
 <Action title={showAll?'عرض الاختصاصات الرئيسية فقط':'عرض كل الاختصاصات الـ 38'} onPress={()=>setShowAll(v=>!v)}/>
 <Heading>الخدمات الطبية والفحوصات</Heading><Body>خدمات التشخيص منفصلة عن اختصاصات الأطباء.</Body>
 <View style={{flexDirection:'row',flexWrap:'wrap',justifyContent:'space-between'}}>
 {[
  ['المختبرات','🧪'],['الأشعة','🩻'],['الرنين المغناطيسي','🧲'],['المفراس الطبقي','🩻'],['السونار','📡'],['تخطيط القلب','💓']
 ].map(([name,icon])=>card(name,icon,()=>onSearch('facilities',name)))}
 </View>
 <Heading>خدماتك</Heading><Item icon="📅" title="حجوزاتي" subtitle="متابعة مواعيدك الطبية" onPress={onBookings}/><Item icon="📋" title="ملفي الصحي" subtitle="السجلات والتقارير الطبية" onPress={onHealthFile}/><Item icon="👤" title="ملفي الشخصي" onPress={onProfile}/>
 </Screen>;
}
