import React,{createContext,useContext} from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View, ViewStyle } from 'react-native';
import {MaterialCommunityIcons} from '@expo/vector-icons';

export const PatientNavigationContext=createContext<any>(null);

export function PatientBottomNav(){
 const nav=useContext(PatientNavigationContext);
 if(!nav)return null;
 const items=[
  {name:'Home',label:'الرئيسية',icon:'home-variant-outline'},
  {name:'Bookings',label:'المواعيد',icon:'calendar-month-outline'},
  {name:'Notifications',label:'الإشعارات',icon:'bell-outline'},
  {name:'PatientProfile',label:'حسابي',icon:'account-circle-outline'},
  {name:'More',label:'المزيد',icon:'dots-horizontal-circle-outline'},
 ] as const;
 const active=nav.activeRoute==='PatientHealthFile'||nav.activeRoute==='AccountSecurity'?'More':nav.activeRoute;
 return <View style={styles.nav}>{items.map(item=>{
  const selected=active===item.name;
  return <Pressable key={item.name} accessibilityRole="button" accessibilityLabel={item.label} accessibilityState={{selected}} onPress={()=>{if(nav.navigationRef?.isReady())nav.navigationRef.navigate(item.name);}} style={styles.navItem}>
   <MaterialCommunityIcons name={item.icon} size={23} color={selected?'#49698D':'#98A7B8'}/>
   <Text style={[styles.navLabel,{color:selected?'#49698D':'#98A7B8',fontWeight:selected?'900':'600'}]}>{item.label}</Text>
  </Pressable>;
 })}</View>;
}

export function Screen({children,style,stickyHeaderIndices,footer,scrollRef,onScroll}:{children:React.ReactNode;style?:ViewStyle;stickyHeaderIndices?:number[];footer?:React.ReactNode;scrollRef?:React.RefObject<ScrollView>;onScroll?:(event:any)=>void}) {
 const patientNavigation=useContext(PatientNavigationContext);
 return <View style={styles.shell}><ScrollView ref={scrollRef} onScroll={onScroll} scrollEventThrottle={16} style={styles.root} contentContainerStyle={[styles.content,style]} keyboardShouldPersistTaps="handled" stickyHeaderIndices={stickyHeaderIndices}>{stickyHeaderIndices?children:<View>{children}</View>}</ScrollView>{(footer||patientNavigation)&&<View style={styles.footer}>{footer||<PatientBottomNav/>}</View>}</View>;
}
const styles=StyleSheet.create({shell:{flex:1,backgroundColor:'#F8FAFD'},root:{flex:1,backgroundColor:'#F8FAFD'},content:{padding:18,paddingBottom:28},footer:{backgroundColor:'#FFFFFF',borderTopWidth:1,borderTopColor:'#DCE5EF',paddingTop:8,paddingBottom:8,paddingHorizontal:8},nav:{flexDirection:'row',justifyContent:'space-around',alignItems:'center'},navItem:{flex:1,alignItems:'center',paddingVertical:5},navLabel:{fontSize:10,marginTop:3}});
