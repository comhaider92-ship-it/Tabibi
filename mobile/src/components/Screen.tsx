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
  return <Pressable key={item.name} accessibilityRole="button" accessibilityLabel={item.label} accessibilityState={{selected}} onPress={()=>{if(nav.navigationRef?.isReady())nav.navigationRef.navigate(item.name);}} style={[styles.navItem,selected&&styles.navItemActive]}>
   <MaterialCommunityIcons name={item.icon} size={23} color={selected?'#FFFFFF':'#8D7182'}/>
   <Text style={[styles.navLabel,{color:selected?'#FFFFFF':'#8D7182',fontWeight:selected?'900':'600'}]}>{item.label}</Text>
  </Pressable>;
 })}</View>;
}

export function Screen({children,style,stickyHeaderIndices,footer,scrollRef,onScroll}:{children:React.ReactNode;style?:ViewStyle;stickyHeaderIndices?:number[];footer?:React.ReactNode;scrollRef?:React.RefObject<ScrollView>;onScroll?:(event:any)=>void}) {
 const patientNavigation=useContext(PatientNavigationContext);
 return <View style={styles.shell}><ScrollView ref={scrollRef} onScroll={onScroll} scrollEventThrottle={16} style={styles.root} contentContainerStyle={[styles.content,style]} keyboardShouldPersistTaps="handled" stickyHeaderIndices={stickyHeaderIndices}>{stickyHeaderIndices?children:<View>{children}</View>}</ScrollView>{(footer||patientNavigation)&&<View style={styles.footer}>{footer||<PatientBottomNav/>}</View>}</View>;
}
const styles=StyleSheet.create({shell:{flex:1,backgroundColor:'#FFF8F8'},root:{flex:1,backgroundColor:'#F8FAFD'},content:{padding:18,paddingBottom:28},footer:{backgroundColor:'#FFFAFA',borderTopWidth:1,borderTopColor:'#F0DDE2',paddingTop:7,paddingBottom:7,paddingHorizontal:7},nav:{flexDirection:'row',justifyContent:'space-around',alignItems:'center',gap:3},navItem:{flex:1,alignItems:'center',justifyContent:'center',paddingVertical:8,borderRadius:18,minHeight:58},navItemActive:{backgroundColor:'#77385F',elevation:3},navLabel:{fontSize:10,marginTop:4}});
