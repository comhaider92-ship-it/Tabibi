import React,{useEffect,useState} from 'react';
import {Alert,BackHandler,Text,View,Pressable,ScrollView} from 'react-native';
import {Screen} from './components/Screen';
import {Action,Body,Field,Heading,Item,Panel,Pill} from './components/UI';
import {MEDICAL_SPECIALTIES} from './medical/medicalSpecialties';

type Role='patient'|'doctor'|'owner';
const C={ink:'#243B3A',muted:'#718582',teal:'#2D7771',mint:'#E4F1EB',navy:'#1D4D49',gold:'#D9A879',line:'#DCE7E1'};
const specialties=MEDICAL_SPECIALTIES;
const doctors=[{name:'د. أحمد علي',spec:'طب الأطفال',city:'البصرة',clinic:'عيادة الأمل',days:'الأحد والثلاثاء والخميس',icon:'🧸'},{name:'د. زهراء كريم',spec:'أمراض النساء',city:'البصرة',clinic:'مركز الحياة الطبي',days:'السبت والاثنين والأربعاء',icon:'🌷'},{name:'د. مصطفى حسن',spec:'الباطنية والقلب',city:'بغداد',clinic:'مستشفى الشفاء',days:'الأحد والثلاثاء',icon:'❤️'}];
const facilities=[{name:'مختبر النور',spec:'تحاليل مختبرية',city:'البصرة',clinic:'العشار',icon:'🧪',type:'مختبرات'},{name:'مركز الحياة للأشعة',spec:'سونار وأشعة',city:'البصرة',clinic:'البراضعية',icon:'🩻',type:'أشعة'},{name:'مركز التصوير الطبي',spec:'رنين مغناطيسي',city:'البصرة',clinic:'القبلة',icon:'🧲',type:'رنين'},{name:'مركز الفحص التشخيصي',spec:'تصوير طبقي',city:'بغداد',clinic:'الكرادة',icon:'🩻',type:'طبقي'}];
export function PreviewApp(){
 const [role,setRole]=useState<Role|null>(null); const [page,setPage]=useState('home'); const [history,setHistory]=useState<string[]>([]);
 const [bookingDay,setBookingDay]=useState('الأحد'); const [bookingFor,setBookingFor]=useState<'self'|'other'>('self'); const [query,setQuery]=useState(''); const [facilityFilter,setFacilityFilter]=useState('الكل'); const [selected,setSelected]=useState<any>(null); const [booked,setBooked]=useState(false);
 const [doctorName,setDoctorName]=useState(''); const [doctorSpec,setDoctorSpec]=useState(''); const [doctorPhone,setDoctorPhone]=useState(''); const [showAllSpecialties,setShowAllSpecialties]=useState(false); const [doctorSpecSearch,setDoctorSpecSearch]=useState('');
 const [patientName,setPatientName]=useState('علي محمد'); const [facilityApproved,setFacilityApproved]=useState(false); const [doctorApproved,setDoctorApproved]=useState(false);
 const [subscriptionApproved,setSubscriptionApproved]=useState(false); const [workDays,setWorkDays]=useState<string[]>(['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس']); const [adTitle,setAdTitle]=useState('إعلان تجريبي: مركز الحياة الطبي');
 const go=(p:string)=>{setHistory(h=>[...h,page]);setPage(p);}; const back=()=>{if(history.length){setPage(history[history.length-1]);setHistory(h=>h.slice(0,-1));}else if(page!=='home')setPage('home');else setRole(null);};
 useEffect(()=>{const subscription=BackHandler.addEventListener('hardwareBackPress',()=>{if(!role)return false;back();return true;});return()=>subscription.remove();},[role,page,history]);
 const title=role==='patient'?'بوابة المريض':role==='doctor'?'بوابة الطبيب':'لوحة المالك';
 const button=(label:string,fn:()=>void)=><Action title={label} onPress={fn}/>;
 const note=(s:string)=><Panel><Text style={{textAlign:'right',color:C.ink,lineHeight:25}}>{s}</Text></Panel>;
 const top=<View style={{flexDirection:'row',alignItems:'center',justifyContent:'space-between',marginBottom:18}}><Pressable onPress={back} style={{backgroundColor:'#fff',borderRadius:14,paddingHorizontal:14,paddingVertical:9,borderWidth:1,borderColor:C.line}}><Text style={{color:C.teal,fontWeight:'800'}}>‹ رجوع</Text></Pressable><View style={{alignItems:'flex-end'}}><Text style={{fontSize:22,fontWeight:'900',color:C.ink}}>طبيبي <Text style={{color:C.teal}}>✚</Text></Text><Text style={{fontSize:12,color:C.muted}}>{title} · معاينة</Text></View></View>;
 const patientTop=<View style={{marginBottom:16}}>
  <View style={{flexDirection:'row',alignItems:'center',justifyContent:'space-between'}}>
   <Pressable onPress={()=>go('profile')} style={{width:46,height:46,borderRadius:16,backgroundColor:'#E8F1ED',alignItems:'center',justifyContent:'center',borderWidth:1,borderColor:'#D6E5DE'}}><Text style={{fontSize:23}}>👤</Text></Pressable>
   <View style={{alignItems:'flex-end',flex:1,marginRight:12}}>
    <Text style={{fontSize:23,fontWeight:'900',color:C.ink}}>طبيبي <Text style={{color:C.teal}}>✚</Text></Text>
    <Text style={{fontSize:12,color:C.muted}}>رعايتك الصحية تبدأ من هنا</Text>
   </View>
  </View>
  <View style={{marginTop:18,flexDirection:'row',alignItems:'center',justifyContent:'space-between'}}>
   <View style={{alignItems:'flex-end',flex:1}}>
    <Text style={{fontSize:21,fontWeight:'900',color:C.ink}}>أهلاً بك، {patientName.split(' ')[0]||'عزيزي'}</Text>
    <Text style={{fontSize:13,color:C.muted,marginTop:4}}>ابحث عن الرعاية التي تحتاجها بسهولة</Text>
   </View>
   <Text style={{fontSize:28}}>🌿</Text>
  </View>
 </View>;
 if(!role)return <Screen><View style={{backgroundColor:C.navy,borderRadius:30,padding:26,marginBottom:20}}><View style={{alignSelf:'flex-start',backgroundColor:'#ffffff22',borderRadius:30,padding:10}}><Text style={{fontSize:26}}>✚</Text></View><Text style={{fontSize:35,fontWeight:'900',color:'#fff',textAlign:'right',marginTop:14}}>طبيبي</Text><Text style={{fontSize:17,color:'#E5F1EC',textAlign:'right',marginTop:10,lineHeight:27}}>رعايتك الصحية، أقرب وأسهل.</Text><View style={{backgroundColor:C.gold,borderRadius:15,padding:12,marginTop:18}}><Text style={{color:C.navy,fontWeight:'800',textAlign:'right'}}>ابحث · اكتشف · احجز</Text></View></View><Heading>أهلاً بك</Heading><Body>اختر مساحة الاستخدام لتجربة الواجهات.</Body>{note('هذه نسخة تجريبية مستقلة. البيانات والأزرار توضيحية ولا تتصل بخادم.')}{button('👤  تجربة المريض',()=>{setRole('patient');setPage('home');setHistory([]);})}{button('🩺  تجربة الطبيب',()=>{setRole('doctor');setPage('home');setHistory([]);})}{button('⚙️  لوحة المالك',()=>{setRole('owner');setPage('home');setHistory([]);})}</Screen>;
 return <Screen>{role==='patient'&&page==='home'?patientTop:top}
 {role==='patient'&&page==='home'&&<>
  <View style={{backgroundColor:'#FFFFFF',borderRadius:18,borderWidth:1,borderColor:'#DCE8E1',paddingHorizontal:15,paddingVertical:4,flexDirection:'row',alignItems:'center',marginBottom:16}}>
   <Text style={{fontSize:19,color:C.teal,marginLeft:9}}>⌕</Text>
   <Field value={query} onChangeText={setQuery} placeholder="ابحث عن طبيب، اختصاص، مستشفى أو مركز..." style={{flex:1,borderWidth:0,backgroundColor:'transparent',marginVertical:0,paddingHorizontal:4}}/>
  </View>
  <Pressable onPress={()=>go('doctors')} style={{backgroundColor:'#DDEFE8',borderRadius:26,padding:19,marginBottom:19,overflow:'hidden',borderWidth:1,borderColor:'#C9E2D7'}}>
   <View style={{flexDirection:'row',alignItems:'center'}}>
    <View style={{width:94,height:108,borderRadius:22,backgroundColor:'#C7E3D8',alignItems:'center',justifyContent:'center',marginLeft:13}}>
     <Text style={{fontSize:49}}>🩺</Text>
     <View style={{backgroundColor:'#FFFFFF',borderRadius:20,paddingHorizontal:9,paddingVertical:4,marginTop:3}}><Text style={{fontSize:10,color:C.teal,fontWeight:'900'}}>طبيبي</Text></View>
    </View>
    <View style={{flex:1,alignItems:'flex-end'}}>
     <View style={{backgroundColor:'#FFFFFF',borderRadius:20,paddingHorizontal:10,paddingVertical:5,marginBottom:9}}><Text style={{fontSize:10,color:C.teal,fontWeight:'900'}}>رعاية أقرب إليك</Text></View>
     <Text style={{fontSize:21,lineHeight:29,fontWeight:'900',color:C.navy,textAlign:'right'}}>طبيبك المناسب،{ '\n' }بخطوات أسهل</Text>
     <Text style={{fontSize:12,lineHeight:20,color:'#56736D',textAlign:'right',marginTop:6}}>اكتشف الأطباء واحجز موعدك بكل سهولة</Text>
     <View style={{backgroundColor:C.teal,borderRadius:13,paddingHorizontal:14,paddingVertical:8,marginTop:11}}><Text style={{color:'#FFFFFF',fontWeight:'900',fontSize:12}}>استكشف الأطباء  ‹</Text></View>
    </View>
   </View>
  </Pressable>
  <View style={{flexDirection:'row',alignItems:'center',justifyContent:'space-between',marginBottom:10}}>
   <Pressable onPress={()=>setShowAllSpecialties(v=>!v)}><Text style={{color:C.teal,fontWeight:'900',fontSize:12}}>{showAllSpecialties?'عرض أقل':'عرض الكل  ‹'}</Text></Pressable>
   <Text style={{fontSize:19,fontWeight:'900',color:C.ink}}>التخصصات الطبية</Text>
  </View>
  <View style={{flexDirection:'row',flexWrap:'wrap',justifyContent:'space-between',marginBottom:5}}>
   {specialties.slice(0,showAllSpecialties?38:8).map((s,i)=><Pressable key={i} onPress={()=>{setQuery(s.name);go('doctors');}} style={{width:'23.5%',backgroundColor:'#FFFFFF',borderRadius:17,borderWidth:1,borderColor:'#E0E9E4',paddingVertical:11,paddingHorizontal:3,marginBottom:9,alignItems:'center',minHeight:100}}>
    <View style={{width:48,height:48,borderRadius:16,backgroundColor:i%4===0?'#E4F1EB':i%4===1?'#F7EEE5':i%4===2?'#E9EFF8':'#F4ECF5',alignItems:'center',justifyContent:'center'}}><Text style={{fontSize:25}}>{s.icon}</Text></View>
    <Text numberOfLines={2} style={{color:C.ink,fontWeight:'800',fontSize:10.5,textAlign:'center',marginTop:7,lineHeight:15}}>{s.name}</Text>
   </Pressable>)}
  </View>
  <View style={{backgroundColor:'#FFFFFF',borderRadius:16,padding:13,marginBottom:18,borderWidth:1,borderColor:'#E0E9E4',flexDirection:'row',justifyContent:'center',alignItems:'center'}}>
   <Text style={{fontSize:12,color:C.teal,fontWeight:'900'}}>عرض جميع الاختصاصات الـ 38  {showAllSpecialties?'↑':'↓'}</Text>
   <Text style={{fontSize:13,color:C.teal,marginRight:7}}>✚</Text>
  </View>
  <View style={{flexDirection:'row',alignItems:'center',justifyContent:'space-between',marginBottom:10}}>
   <Pressable onPress={()=>go('doctors')}><Text style={{color:C.teal,fontWeight:'900',fontSize:12}}>عرض الكل  ‹</Text></Pressable>
   <Text style={{fontSize:19,fontWeight:'900',color:C.ink}}>طبيب مميز</Text>
  </View>
  <Pressable onPress={()=>go('doctors')} style={{backgroundColor:'#FFFFFF',borderRadius:21,padding:14,marginBottom:19,borderWidth:1,borderColor:'#DCE8E1',flexDirection:'row',alignItems:'center'}}>
   <View style={{width:76,height:82,borderRadius:18,backgroundColor:'#E9F2ED',alignItems:'center',justifyContent:'center',marginLeft:12}}><Text style={{fontSize:39}}>👨🏻‍⚕️</Text></View>
   <View style={{flex:1,alignItems:'flex-end'}}>
    <Text style={{fontSize:10,color:C.gold,fontWeight:'900'}}>اختيار طبيبي المميز</Text>
    <Text style={{fontSize:16,color:C.ink,fontWeight:'900',marginTop:5}}>د. أحمد علي</Text>
    <Text style={{fontSize:12,color:C.muted,marginTop:4}}>اختصاص طب الأطفال · البصرة</Text>
    <Text style={{fontSize:11,color:C.teal,fontWeight:'900',marginTop:7}}>عرض الملف وحجز موعد  ‹</Text>
   </View>
  </Pressable>
  <View style={{flexDirection:'row',alignItems:'center',justifyContent:'space-between',marginBottom:10}}>
   <Pressable onPress={()=>go('facilities')}><Text style={{color:C.teal,fontWeight:'900',fontSize:12}}>عرض الكل  ‹</Text></Pressable>
   <Text style={{fontSize:19,fontWeight:'900',color:C.ink}}>الخدمات الطبية</Text>
  </View>
  <View style={{flexDirection:'row',flexWrap:'wrap',justifyContent:'space-between',marginBottom:9}}>
   {[{icon:'🏥',name:'المستشفيات',sub:'مستشفيات حكومية وأهلية'},{icon:'🏨',name:'العيادات والمراكز',sub:'مراكز وعيادات تخصصية'},{icon:'🧪',name:'المختبرات',sub:'تحاليل وفحوصات'},{icon:'🩻',name:'الأشعة',sub:'أشعة وسونار'},{icon:'🧲',name:'الرنين المغناطيسي',sub:'مراكز الرنين'},{icon:'📡',name:'المفراس الطبقي',sub:'تصوير طبقي'},{icon:'📶',name:'السونار',sub:'فحص بالموجات'},{icon:'🔬',name:'مراكز الفحوصات',sub:'خدمات تشخيصية'}].map((x,i)=><Pressable key={i} onPress={()=>{setFacilityFilter(i===2?'مختبرات':i===4?'رنين':i===5?'طبقي':i===3||i===6?'أشعة':'الكل');go('facilities');}} style={{width:'48.5%',backgroundColor:'#FFFFFF',borderWidth:1,borderColor:'#E0E9E4',borderRadius:17,padding:12,marginBottom:9,flexDirection:'row',alignItems:'center'}}>
    <View style={{width:44,height:44,borderRadius:14,backgroundColor:i%2===0?'#E8F2ED':'#F7F0E8',alignItems:'center',justifyContent:'center',marginLeft:9}}><Text style={{fontSize:23}}>{x.icon}</Text></View>
    <View style={{flex:1,alignItems:'flex-end'}}><Text style={{fontSize:12,color:C.ink,fontWeight:'900',textAlign:'right'}}>{x.name}</Text><Text style={{fontSize:9,color:C.muted,marginTop:4,textAlign:'right'}}>{x.sub}</Text></View>
   </Pressable>)}
  </View>
  <View style={{backgroundColor:'#EAF2EE',borderRadius:22,padding:17,marginTop:3,marginBottom:16,flexDirection:'row',alignItems:'center'}}>
   <Text style={{fontSize:39,marginLeft:12}}>💚</Text>
   <View style={{flex:1,alignItems:'flex-end'}}><Text style={{fontSize:16,fontWeight:'900',color:C.navy}}>صحتك وراحتك تهمنا</Text><Text style={{fontSize:12,color:C.muted,textAlign:'right',lineHeight:20,marginTop:5}}>خطوة صغيرة للاهتمام بصحتك تصنع فرقاً كبيراً.</Text></View>
  </View>
  <View style={{backgroundColor:'#FFF8F0',borderRadius:18,padding:15,borderWidth:1,borderColor:'#F0E0CE',marginBottom:6}}>
   <View style={{flexDirection:'row',justifyContent:'space-between',alignItems:'center'}}><Text style={{fontSize:10,color:'#A27A57',fontWeight:'900'}}>مساحة إعلانية</Text><Text style={{fontSize:13,color:'#805D40',fontWeight:'900'}}>إعلانات طبية</Text></View>
   <Text style={{fontSize:13,color:'#805D40',textAlign:'right',marginTop:8,fontWeight:'800'}}>{adTitle}</Text>
   <Text style={{fontSize:10,color:'#A27A57',textAlign:'right',marginTop:4}}>خدمات وعروض من الأطباء والمراكز الطبية</Text>
  </View>
 </>}
 {role==='patient'&&page==='doctors'&&<><Heading>الأطباء</Heading><Field value={query} onChangeText={setQuery} placeholder="ابحث بالاسم أو الاختصاص"/>{doctors.filter(d=>(d.name+d.spec+d.city+d.clinic).includes(query)||!query).map((d,i)=><Item key={i} icon={d.icon} title={d.name} subtitle={d.spec+' · '+d.city+' · '+d.clinic} onPress={()=>{setSelected(d);go('detail');}}/> )}</>}
 {role==='patient'&&page==='facilities'&&<><Heading>المراكز والفحوصات</Heading><Field value={query} onChangeText={setQuery} placeholder="ابحث عن مركز أو نوع فحص"/><ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{paddingVertical:8}}>{['الكل','مختبرات','أشعة','رنين','طبقي'].map(t=><Pressable key={t} onPress={()=>setFacilityFilter(t)} style={{backgroundColor:facilityFilter===t?C.teal:'#FFFFFF',borderWidth:1,borderColor:facilityFilter===t?C.teal:C.line,borderRadius:22,paddingHorizontal:17,paddingVertical:11,marginLeft:8}}><Text style={{fontWeight:'800',color:facilityFilter===t?'#fff':C.ink}}>{t}</Text></Pressable>)}</ScrollView>{facilities.filter(d=>(facilityFilter==='الكل'||d.type===facilityFilter)&&((d.name+d.spec+d.city+d.clinic).includes(query)||!query)).map((d,i)=><Item key={i} icon={d.icon} title={d.name} subtitle={d.spec+' · '+d.city+' · '+d.clinic} onPress={()=>{setSelected(d);go('detail');}}/> )}{facilities.filter(d=>(facilityFilter==='الكل'||d.type===facilityFilter)&&((d.name+d.spec+d.city+d.clinic).includes(query)||!query)).length===0&&note('لا توجد نتائج مطابقة حالياً في بيانات المعاينة.')}</>}
 {role==='patient'&&page==='detail'&&<><View style={{backgroundColor:C.mint,borderRadius:24,padding:20}}><Text style={{fontSize:30,textAlign:'right'}}>{selected?.icon||'✦'}</Text><Text style={{fontSize:24,fontWeight:'900',color:C.ink,textAlign:'right',marginTop:12}}>{selected?.name}</Text><Text style={{color:C.teal,fontWeight:'700',textAlign:'right',marginTop:8}}>{selected?.spec}</Text><Text style={{color:C.muted,textAlign:'right',marginTop:6}}>{selected?.city} · {selected?.clinic}</Text></View>{note('أيام الدوام: '+(selected?.days||'وفق جدول المنشأة'))}<View style={{backgroundColor:'#F0F5F1',borderRadius:20,padding:16,marginTop:12,borderWidth:1,borderColor:'#DCE7E1'}}><Text style={{color:C.ink,textAlign:'right',fontWeight:'800'}}>خطوتك القادمة بكل بساطة</Text><Text style={{color:C.muted,textAlign:'right',lineHeight:24,marginTop:7}}>اختر يوم الحجز المناسب لك. وإذا احتجت مساعدة، لا تتردد في سؤال الجهة الطبية.</Text></View>{button('📅  متابعة الحجز',()=>go('booking'))}</>}
 {role==='patient'&&page==='booking'&&<><Heading>بيانات الحجز</Heading><Panel><Text style={{color:C.ink,textAlign:'right',fontWeight:'800'}}>{selected?.name||'الجهة الطبية'}</Text><Body>الموعد حسب اليوم المتاح لدى الجهة.</Body></Panel><Heading>الحجز لمن؟</Heading><View style={{flexDirection:'row',justifyContent:'space-between',marginBottom:12}}><Pressable onPress={()=>{setBookingFor('self');setPatientName('علي محمد');}} style={{width:'48%',padding:14,borderRadius:17,backgroundColor:bookingFor==='self'?C.mint:'#fff',borderWidth:1,borderColor:bookingFor==='self'?C.teal:C.line}}><Text style={{textAlign:'center',fontWeight:'900',color:bookingFor==='self'?C.teal:C.ink}}>👤  لنفسي</Text></Pressable><Pressable onPress={()=>{setBookingFor('other');setPatientName('');}} style={{width:'48%',padding:14,borderRadius:17,backgroundColor:bookingFor==='other'?C.mint:'#fff',borderWidth:1,borderColor:bookingFor==='other'?C.teal:C.line}}><Text style={{textAlign:'center',fontWeight:'900',color:bookingFor==='other'?C.teal:C.ink}}>👥  لشخص آخر</Text></Pressable></View><Heading>اختر اليوم المناسب</Heading><View style={{flexDirection:'row',flexWrap:'wrap',justifyContent:'space-between'}}>{['السبت','الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة'].map(day=><Pressable key={day} onPress={()=>setBookingDay(day)} style={{width:'48%',backgroundColor:bookingDay===day?C.mint:'#fff',borderWidth:1,borderColor:bookingDay===day?C.teal:C.line,borderRadius:17,padding:14,marginBottom:9}}><Text style={{color:bookingDay===day?C.teal:C.ink,fontWeight:'900',textAlign:'center'}}>{bookingDay===day?'✓  ':''}{day}</Text></Pressable>)}</View><Field value={patientName} onChangeText={setPatientName} placeholder={bookingFor==='self'?'اسمك الكامل':'اسم الشخص الذي تحجز له'}/>{button('تأكيد الحجز التجريبي',()=>{if(!patientName.trim()){Alert.alert('الاسم مطلوب',bookingFor==='self'?'اكتب اسمك لإكمال الحجز التجريبي.':'اكتب اسم الشخص الذي تريد الحجز له.');return;}setBooked(true);go('bookings');Alert.alert('معاينة فقط','الحجز توضيحي محلي ولم يُرسل إلى خادم.');})}</>}
 {role==='patient'&&page==='bookings'&&<><Heading>حجوزاتي</Heading>{booked?<Item icon="📅" title="حجز تجريبي" subtitle={(selected?.name||'الجهة')+' · '+bookingDay+' · '+(bookingFor==='self'?'لنفسي: ':'لـ ')+patientName}/>:<Body>لا توجد حجوزات بعد. جرّب رحلة الحجز التوضيحية.</Body>}{button('استعراض الأطباء',()=>go('doctors'))}</>}
 {role==='patient'&&page==='notifications'&&<><Heading>الإشعارات</Heading><Body>لا توجد إشعارات جديدة حالياً.</Body></>}
 {role==='patient'&&page==='more'&&<><Heading>المزيد من الخدمات</Heading><Item icon="🏥" title="المستشفيات" onPress={()=>go('facilities')}/><Item icon="🧪" title="المختبرات ومراكز الفحوصات" onPress={()=>go('facilities')}/><Item icon="👤" title="الملف الشخصي" onPress={()=>go('profile')}/></>}
 {role==='patient'&&page==='profile'&&<><Heading>الملف الشخصي</Heading><Field value={patientName} onChangeText={setPatientName} placeholder="الاسم الكامل"/><Body>رقم الهاتف: 07XXXXXXXXX</Body><Pill>حساب تجريبي</Pill></>}
 {role==='doctor'&&page==='home'&&<><Heading>مساحة الطبيب</Heading><View style={{backgroundColor:C.navy,borderRadius:24,padding:20}}><Text style={{color:'#fff',fontSize:22,fontWeight:'900',textAlign:'right'}}>مرحباً بالطبيب</Text><Text style={{color:'#E5F1EC',textAlign:'right',marginTop:8}}>إدارة الملف والدوام والاشتراك</Text></View>{note('حالة الملف: '+(doctorApproved?'اعتماد تجريبي':'بانتظار المراجعة'))}<Item icon="📝" title="تسجيل الطبيب" subtitle="إرسال معلومات الطلب" onPress={()=>go('doctorRegister')}/><Item icon="📊" title="لوحة الطبيب" onPress={()=>go('doctorDashboard')}/><Item icon="🗓️" title="إدارة الدوام" onPress={()=>go('schedule')}/><Item icon="💳" title="الاشتراك" onPress={()=>go('subscription')}/></>}
 {role==='doctor'&&page==='doctorRegister'&&<><Heading>ملف تسجيل الطبيب</Heading><Field value={doctorName} onChangeText={setDoctorName} placeholder="الاسم الكامل"/><Field value={doctorSpecSearch} onChangeText={setDoctorSpecSearch} placeholder="ابحث عن اختصاصك ضمن 38 اختصاصاً"/><View style={{flexDirection:'row',flexWrap:'wrap',justifyContent:'space-between'}}>{specialties.filter(x=>x.name.includes(doctorSpecSearch.trim())).map(x=><Pressable key={x.name} onPress={()=>setDoctorSpec(x.name)} style={{width:'48%',padding:10,marginBottom:8,borderRadius:13,borderWidth:1,borderColor:doctorSpec===x.name?C.teal:C.line,backgroundColor:doctorSpec===x.name?C.mint:'#fff'}}><Text style={{textAlign:'right',color:C.ink,fontWeight:'700'}}>{x.icon} {x.name}</Text></Pressable>)}</View><Field value={doctorSpec} onChangeText={setDoctorSpec} placeholder="الاختصاص المختار أو اكتبه بنفسك"/><Field value={doctorPhone} onChangeText={setDoctorPhone} placeholder="رقم الهاتف" keyboardType="phone-pad"/>{note('في التطبيق الفعلي تتم مراجعة الوثائق المهنية من المالك.')}{button('إرسال طلب تجريبي',()=>{Alert.alert('معاينة فقط','هذا مسار توضيحي.');go('doctorDashboard');})}</>}
 {role==='doctor'&&page==='doctorDashboard'&&<><Heading>لوحة الطبيب</Heading><Pill>{doctorApproved?'اعتماد تجريبي':'بانتظار مراجعة'}</Pill><Heading>الحجوزات التجريبية</Heading><Item icon="📅" title="سارة أحمد" subtitle="الأحد · بيانات عرض"/><Item icon="📅" title="محمد علي" subtitle="الثلاثاء · بيانات عرض"/>{button('تعديل جدول الدوام',()=>go('schedule'))}</>}
 {role==='doctor'&&page==='subscription'&&<><Heading>الاشتراك</Heading><Body>اشتراك تجريبي · الدفع اليدوي بعد مراجعة المالك.</Body>{note(subscriptionApproved?'تم تفعيل الاشتراك للعرض':'الاشتراك قيد المراجعة التجريبية')}{button('طلب اشتراك توضيحي',()=>Alert.alert('معاينة فقط','لا توجد دفعة مالية في المعاينة.'))}</>}
 {role==='doctor'&&page==='schedule'&&<><Heading>جدول الدوام الأسبوعي</Heading><Body>حدد أيام عملك، جميع أيام الأسبوع متاحة للاختيار بما فيها الجمعة والسبت.</Body><View style={{flexDirection:'row',flexWrap:'wrap',justifyContent:'space-between'}}>{['السبت','الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة'].map(d=><Pressable key={d} onPress={()=>setWorkDays(prev=>prev.includes(d)?prev.filter(x=>x!==d):[...prev,d])} style={{width:'48%',borderRadius:18,padding:16,marginBottom:10,backgroundColor:workDays.includes(d)?C.mint:'#fff',borderWidth:1,borderColor:workDays.includes(d)?C.teal:C.line}}><Text style={{textAlign:'center',fontWeight:'800',color:workDays.includes(d)?C.teal:C.ink}}>{workDays.includes(d)?'✓  ':''}{d}</Text><Text style={{textAlign:'center',fontSize:12,color:C.muted,marginTop:5}}>{workDays.includes(d)?'يوم دوام':'غير محدد'}</Text></Pressable>)}</View>{note('يمكن للطبيب اختيار الجمعة والسبت أو أي أيام أخرى حسب دوامه الفعلي.')}{button('حفظ جدول المعاينة',()=>Alert.alert('معاينة فقط','تم تحديث جدول الدوام محلياً.'))}</>}
 {role==='owner'&&page==='home'&&<><View style={{backgroundColor:C.navy,borderRadius:26,padding:22}}><Text style={{fontSize:24,fontWeight:'900',color:'#fff',textAlign:'right'}}>مركز التحكم</Text><Text style={{color:'#E5F1EC',textAlign:'right',marginTop:8}}>إدارة منصة طبيبي</Text></View><Heading>الإدارة</Heading><Item icon="🩺" title="طلبات الأطباء" onPress={()=>go('review')}/><Item icon="🏥" title="اعتماد المنشآت" onPress={()=>go('facilitiesReview')}/><Item icon="💳" title="الاشتراكات" onPress={()=>go('ownerSubscriptions')}/><Item icon="📣" title="الإعلانات" onPress={()=>go('ads')}/><Item icon="👥" title="المستخدمون" onPress={()=>go('users')}/>{note('صلاحيات المالك في هذه المعاينة توضيحية.')}</>}
 {role==='owner'&&page==='review'&&<><Heading>مراجعة الأطباء</Heading><Item icon="🩺" title={doctorName||'د. أحمد علي'} subtitle={doctorSpec||'طب الأطفال'}/>{note('تدقيق المعلومات والوثائق قبل الاعتماد.')}{button('اعتماد تجريبي',()=>{setDoctorApproved(true);Alert.alert('معاينة','تم تحديث الحالة محلياً.');})}{button('رفض الطلب (توضيحي)',()=>Alert.alert('معاينة','لا يتم إرسال قرار إلى خادم.'))}</>}
 {role==='owner'&&page==='facilitiesReview'&&<><Heading>اعتماد المنشآت</Heading><Item icon="🏥" title="مركز الحياة الطبي" subtitle="طلب تجريبي · البصرة"/>{button(facilityApproved?'اعتماد تجريبي مسجل':'اعتماد المنشأة (تجريبي)',()=>setFacilityApproved(true))}</>}
 {role==='owner'&&page==='ownerSubscriptions'&&<><Heading>الاشتراكات</Heading><Item icon="💳" title="طلب اشتراك د. أحمد" subtitle="دفع يدوي · طلب تجريبي"/>{button('تأكيد تجريبي',()=>setSubscriptionApproved(true))}</>}
 {role==='owner'&&page==='ads'&&<><Heading>الإعلانات</Heading><Field value={adTitle} onChangeText={setAdTitle} placeholder="عنوان الإعلان"/>{note(adTitle)}{button('حفظ إعلان توضيحي',()=>Alert.alert('معاينة','لا يتم حفظ الإعلان على الخادم.'))}</>}
 {role==='owner'&&page==='users'&&<><Heading>المستخدمون</Heading><Item icon="👤" title="علي محمد" subtitle="مريض · بيانات عرض"/><Item icon="🩺" title={doctorName||'د. أحمد علي'} subtitle="طبيب · بيانات عرض"/></>}
 {role==='patient'?<View style={{marginTop:22,borderTopWidth:1,borderTopColor:C.line,paddingTop:12,flexDirection:'row',justifyContent:'space-between'}}>{[{label:'الرئيسية',icon:'⌂',page:'home'},{label:'المواعيد',icon:'▣',page:'bookings'},{label:'الإشعارات',icon:'♧',page:'notifications'},{label:'حسابي',icon:'♙',page:'profile'},{label:'المزيد',icon:'☰',page:'more'}].map((x,i)=><Pressable key={i} onPress={()=>{setPage(x.page);setHistory([]);}} style={{alignItems:'center',flex:1,paddingVertical:8}}><Text style={{fontSize:20,color:page===x.page?'#2D7771':'#718582',fontWeight:'900'}}>{x.icon}</Text><Text style={{fontSize:10,color:page===x.page?'#2D7771':'#718582',fontWeight:page===x.page?'900':'600',marginTop:4}}>{x.label}</Text></Pressable>)}</View>:<View style={{marginTop:24,borderTopWidth:1,borderTopColor:C.line,paddingTop:14}}>{button('⌂  الصفحة الرئيسية',()=>{setPage('home');setHistory([]);})}{button('تغيير الدور',()=>{setRole(null);setPage('home');setHistory([]);})}</View>}
 </Screen>;
}
