import React,{useEffect,useState} from 'react';
import { Alert, Image, Text, View } from 'react-native';
import { Screen } from '../components/Screen';
import { Action, Heading, Body, Item, Loading } from '../components/UI';
import { api } from '../api/client';
const SERVICE_CATEGORIES:any={
 department:'الأقسام الطبية',laboratory:'المختبر',analysis:'التحاليل والفحوصات',radiology:'الأشعة',
 mri:'الرنين المغناطيسي',ct:'المفراس',ultrasound:'السونار',pharmacy:'الصيدلية',emergency:'الطوارئ',surgery:'العمليات',other:'خدمات أخرى'
};
const FACILITY_TYPES:any={clinic:'عيادة',medical_center:'مركز طبي',hospital:'مستشفى',laboratory:'مختبر',radiology:'مركز أشعة',imaging:'مركز تصوير',diagnostics:'مركز فحوصات'};
const DAYS=['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
export function DetailScreen({item,kind,onBook}:{item:any;kind:'doctors'|'facilities';onBook:(practitioner?:any)=>void}){
 const [detail,setDetail]=useState<any>(item||{});const [services,setServices]=useState<any[]>([]);const [practitioners,setPractitioners]=useState<any[]>([]);
 const [schedules,setSchedules]=useState<Record<string,any[]>>({});const [chosenPractitioner,setChosenPractitioner]=useState<any>(null);const [busy,setBusy]=useState(true);
 useEffect(()=>{let alive=true;setDetail(item||{});setServices([]);setPractitioners([]);setSchedules({});setChosenPractitioner(null);setBusy(true);
  const load=async()=>{try{if(kind==='doctors'){const full=await api.doctor(item.id);if(alive)setDetail(full);}else{
   const [list,doctors]=await Promise.all([api.facilityServices(item.id),api.facilityPractitioners(item.id)]);
   if(alive){const active=Array.isArray(list)?list:[];setServices(active);setPractitioners(Array.isArray(doctors)?doctors:[]);
    const hours=await Promise.all(active.map(async s=>{try{return [s.id,await api.facilityWeeklySchedule(item.id,s.id)] as const;}catch{return [s.id,[]] as const;}}));
    if(alive)setSchedules(Object.fromEntries(hours));
   }
  }}catch(e){if(alive)Alert.alert('تعذر تحميل بعض التفاصيل',e instanceof Error?e.message:'سيتم عرض المعلومات المتاحة.');}finally{if(alive)setBusy(false);}};
  if(item?.id)load();else setBusy(false);return()=>{alive=false;};
 },[item?.id,kind]);
 const name=detail.fullName||detail.name||'التفاصيل';
 const grouped=services.reduce((acc:any,s:any)=>{const key=s.category||'other';(acc[key]??=[]).push(s);return acc;},{});
 return <Screen>
 {detail.photoUrl&&kind==='doctors'&&<Image source={{uri:detail.photoUrl}} style={{width:112,height:112,borderRadius:56,alignSelf:'center',marginBottom:14,backgroundColor:'#E8EDF2'}}/>}
 {detail.imageUrl&&kind==='facilities'&&<Image source={{uri:detail.imageUrl}} style={{width:'100%',height:180,borderRadius:14,marginBottom:12,backgroundColor:'#E8EDF2'}}/>}
 <Heading>{name}</Heading>
 <Body>{kind==='facilities'?(FACILITY_TYPES[detail.facilityType]||detail.facilityType||'منشأة طبية'):(detail.specialty||detail.description||'')}</Body>
 {busy&&<Loading/>}
 {detail.subSpecialty&&<Item title="الاختصاص الدقيق" subtitle={detail.subSpecialty}/>}
 {detail.qualifications&&<Item title="المؤهلات" subtitle={detail.qualifications}/>}
 {detail.experienceYears!==undefined&&detail.experienceYears!==null&&<Item title="سنوات الخبرة" subtitle={`${detail.experienceYears} سنة`}/>}
 {detail.ratingCount>0&&<Item title="تقييم المرضى" subtitle={`${Number(detail.ratingAverage||0).toFixed(1)} من 5 · ${detail.ratingCount} تقييم`}/>}
 {(detail.description||detail.bio)&&<><Heading>نبذة عن {kind==='facilities'?'المنشأة':'الطبيب'}</Heading><Body>{detail.description||detail.bio}</Body></>}
 {detail.city&&<Item title="المحافظة" subtitle={detail.city}/>}
 {detail.address&&<Item title="العنوان" subtitle={detail.address}/>}
 {detail.clinicName&&<Item title="العيادة" subtitle={detail.clinicName}/>}
 {(detail.contactPhone||detail.phone)&&<Item title="رقم التواصل" subtitle={detail.contactPhone||detail.phone}/>}
 {kind==='facilities'&&<>
  <Heading>الأطباء العاملون في المنشأة</Heading>
  {practitioners.length?practitioners.map(p=><View key={p.id} style={{backgroundColor:chosenPractitioner?.id===p.id?'#EAF2F8':'#fff',borderWidth:1,borderColor:chosenPractitioner?.id===p.id?'#356A9A':'#DCE6EF',borderRadius:12,padding:12,marginVertical:5}}>
   <Text style={{textAlign:'right',fontWeight:'800',color:'#20364B'}}>{p.fullName}</Text><Text style={{textAlign:'right',color:'#71859A',marginTop:4}}>{p.specialty}</Text>
   {p.consultationPriceIqd!==null&&p.consultationPriceIqd!==undefined&&<Text style={{textAlign:'right',fontWeight:'800',color:'#356A9A',marginTop:6}}>{Number(p.consultationPriceIqd).toLocaleString('ar-IQ')} د.ع</Text>}
   <Action title={chosenPractitioner?.id===p.id?'تم اختيار الطبيب':'اختيار الطبيب'} onPress={()=>setChosenPractitioner(p)}/>
  </View>):!busy&&<Body>لا توجد أسماء أطباء مضافة لهذه المنشأة حالياً.</Body>}
  <Heading>{detail.facilityType==='hospital'?'أقسام وخدمات المستشفى':'الخدمات والأقسام المتاحة'}</Heading>
  {Object.keys(grouped).length?Object.entries(grouped).map(([category,items]:any)=><View key={category}>
   <Heading>{SERVICE_CATEGORIES[category]||'خدمات أخرى'}</Heading>
   {items.map((s:any)=>{const rules=schedules[s.id]||[];const days=[...new Set(rules.map((r:any)=>r.weekday))].sort((a:any,b:any)=>a-b);const hours=rules.length?rules.map((r:any)=>`${DAYS[r.weekday]||''} ${r.startTime}–${r.endTime}`).join(' · '):'لم يحدد دوام أسبوعي لهذه الخدمة';
    return <View key={s.id} style={{backgroundColor:'#fff',borderWidth:1,borderColor:'#DCE6EF',borderRadius:12,padding:12,marginVertical:5}}>
     <Text style={{textAlign:'right',fontWeight:'800',color:'#20364B'}}>{s.name}</Text>
     <Text style={{textAlign:'right',color:'#71859A',marginTop:4}}>{s.priceIqd!==undefined&&s.priceIqd!==null?`${Number(s.priceIqd).toLocaleString('ar-IQ')} د.ع`:''}{s.expectedDurationMinutes?`${s.priceIqd!==undefined&&s.priceIqd!==null?' · ':''}${s.expectedDurationMinutes} دقيقة`:''}</Text>
     <Text style={{textAlign:'right',color:'#71859A',marginTop:4}}>{hours}</Text>
    </View>;
   })}
  </View>):!busy&&<Body>لا توجد أقسام أو خدمات مضافة لهذه المنشأة حالياً.</Body>}
  {detail.facilityType==='hospital'&&<Body>يعرض هذا الملف كل الأقسام والخدمات التي يسجلها المستشفى، ويمكن إضافة أقسام وخدمات أخرى من إدارة المنشأة.</Body>}
 </>}
 {kind==='doctors'&&<Body>اختر موعداً متاحاً من جدول الطبيب. المواعيد المعروضة تُحدَّث من جدول الدوام الفعلي.</Body>}
 <Action title={kind==='doctors'?'عرض المواعيد والحجز':'اختيار الخدمة والموعد'} onPress={()=>onBook(chosenPractitioner)}/>
 </Screen>;
}
