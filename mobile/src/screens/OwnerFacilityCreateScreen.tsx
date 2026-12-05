import React,{useState} from 'react';
import {Alert,Text,View} from 'react-native';
import {Screen} from '../components/Screen';
import {Action,Body,Field,Heading} from '../components/UI';
import {api} from '../api/client';

const types=[
 {value:'hospital',label:'مستشفى'},
 {value:'clinic',label:'عيادة'},
 {value:'medical_center',label:'مركز طبي'},
 {value:'laboratory',label:'مختبر'},
 {value:'radiology',label:'مركز أشعة'},
 {value:'diagnostics',label:'مركز فحوصات'},
 {value:'imaging',label:'مركز تصوير'},
 {value:'pharmacy',label:'صيدلية'},
];
export function OwnerFacilityCreateScreen({onCreated}:{onCreated:()=>void}){
 const [name,setName]=useState('');const [city,setCity]=useState('');const [address,setAddress]=useState('');const [phone,setPhone]=useState('');const [description,setDescription]=useState('');const [latitude,setLatitude]=useState('');const [longitude,setLongitude]=useState('');const [facilityType,setFacilityType]=useState('hospital');const [busy,setBusy]=useState(false);
 const selectedType=types.find(t=>t.value===facilityType)?.label||'المنشأة';
 const submit=async()=>{if(name.trim().length<2||!city.trim()||!address.trim()){Alert.alert('بيانات ناقصة','يرجى إدخال اسم المنشأة والمحافظة والعنوان.');return;}setBusy(true);try{await api.createFacility({name:name.trim(),facilityType,city:city.trim(),address:address.trim(),phone:phone.trim()||undefined,description:description.trim()||undefined,latitude:latitude.trim()?Number(latitude):undefined,longitude:longitude.trim()?Number(longitude):undefined});Alert.alert('تم إرسال الطلب','أُضيفت المنشأة إلى قائمة المراجعة، ولن تظهر للمرضى إلا بعد اعتمادها.');setName('');setCity('');setAddress('');setPhone('');setDescription('');setLatitude('');setLongitude('');onCreated();}catch(e){Alert.alert('تعذر إضافة المنشأة',e instanceof Error?e.message:'حدث خطأ');}finally{setBusy(false);}};
 return <Screen><Heading>إضافة منشأة طبية جديدة</Heading><Body>سجّل المستشفى أو العيادة أو المركز أو المختبر أو الصيدلية. بعد الإرسال يبقى الملف قيد المراجعة، ولا يظهر في دليل المرضى إلا بعد الاعتماد.</Body><Heading>نوع المنشأة</Heading><View style={{gap:4}}>{types.map(t=><View key={t.value} style={{opacity:facilityType===t.value?1:.65}}><Action title={`${facilityType===t.value?'✓ ':''}${t.label}`} onPress={()=>setFacilityType(t.value)}/></View>)}</View><Heading>بيانات {selectedType}</Heading><Field value={name} onChangeText={setName} placeholder={`اسم ${selectedType}`}/><Field value={city} onChangeText={setCity} placeholder="المحافظة"/><Field value={address} onChangeText={setAddress} placeholder="العنوان بالتفصيل"/><Field value={phone} onChangeText={setPhone} placeholder="رقم الهاتف (اختياري)" keyboardType="phone-pad"/><Field value={description} onChangeText={setDescription} placeholder="نبذة عن المنشأة (اختياري)" multiline/><Heading>إحداثيات الموقع على الخريطة (اختياري)</Heading><Field value={latitude} onChangeText={setLatitude} placeholder="خط العرض Latitude مثل 30.508" keyboardType="decimal-pad"/><Field value={longitude} onChangeText={setLongitude} placeholder="خط الطول Longitude مثل 47.780" keyboardType="decimal-pad"/><Body>يمكن إضافة الإحداثيات من تطبيق الخرائط. إذا لم تتوفر الآن، اترك الحقلين فارغين ويمكن تعديلهما لاحقاً.</Body><Action title={busy?'جارٍ الإرسال...':'إرسال للمراجعة والاعتماد'} onPress={submit} disabled={busy}/></Screen>;
}
