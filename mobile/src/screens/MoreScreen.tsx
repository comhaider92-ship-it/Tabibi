import React from 'react';
import {Screen} from '../components/Screen';
import {Action,Body,Heading,Item} from '../components/UI';

export function MoreScreen({onHealthFile,onSecurity,onLogout}:{onHealthFile:()=>void;onSecurity:()=>void;onLogout:()=>void}){
 return <Screen>
  <Heading>المزيد</Heading>
  <Body>إدارة معلوماتك وخيارات حسابك من مكان واحد.</Body>
  <Item title="ملفي الصحي" subtitle="التقارير والوصفات والمرفقات الطبية" onPress={onHealthFile}/>
  <Item title="أمان الحساب" subtitle="كلمة المرور والجلسات والأجهزة" onPress={onSecurity}/>
  <Action title="تسجيل الخروج" onPress={onLogout}/>
 </Screen>;
}
