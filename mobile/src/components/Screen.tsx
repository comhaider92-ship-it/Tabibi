import React,{createContext,useContext} from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View, ViewStyle } from 'react-native';

export const PatientNavigationContext=createContext<any>(null);

export function PatientBottomNav(){
 const nav=useContext(PatientNavigationContext);
 if(!nav)return null;
 const items=[
  {name:'Home',label:'الرئيسية',icon:'⌂'},
  {name:'Bookings',label:'المواعيد',icon:'▣'},
  {name:'Notifications',label:'الإشعارات',icon:'♧'},
  {name:'PatientProfile',label:'حسابي',icon:'◉'},
  {name:'More',label:'المزيد',icon:'⋯'},
 ];
 const active=nav.activeRoute==='PatientHealthFile'||nav.activeRoute==='AccountSecurity'?'More':nav.activeRoute;
 return <View style={styles.nav}>{items.map(item=>{
  const selected=active===item.name;
  return <Pressable key={item.name} accessibilityRole="button" accessibilityLabel={item.label} accessibilityState={{selected}} onPress={()=>{if(nav.navigationRef?.isReady())nav.navigationRef.navigate(item.name);}} style={styles.navItem}>
   <Text style={[styles.navIcon,{color:selected?'#59658F':'#8790A2'}]}>{item.icon}</Text>
   <Text style={[styles.navLabel,{color:selected?'#59658F':'#8790A2',fontWeight:selected?'900':'600'}]}>{item.label}</Text>
  </Pressable>;
 })}</View>;
}

export function Screen({children,style,stickyHeaderIndices,footer,scrollRef,onScroll}:{children:React.ReactNode;style?:ViewStyle;stickyHeaderIndices?:number[];footer?:React.ReactNode;scrollRef?:React.RefObject<ScrollView>;onScroll?:(event:any)=>void}) {
 const patientNavigation=useContext(PatientNavigationContext);
 return <View style={styles.shell}><ScrollView ref={scrollRef} onScroll={onScroll} scrollEventThrottle={16} style={styles.root} contentContainerStyle={[styles.content,style]} keyboardShouldPersistTaps="handled" stickyHeaderIndices={stickyHeaderIndices}>{stickyHeaderIndices?children:<View>{children}</View>}</ScrollView>{(footer||patientNavigation)&&<View style={styles.footer}>{footer||<PatientBottomNav/>}</View>}</View>;
}
const styles=StyleSheet.create({shell:{flex:1,backgroundColor:'#F7F7FA'},root:{flex:1,backgroundColor:'#F7F7FA'},content:{padding:18,paddingBottom:28},footer:{backgroundColor:'#FFFFFF',borderTopWidth:1,borderTopColor:'#E1E4ED',paddingTop:8,paddingBottom:8,paddingHorizontal:8},nav:{flexDirection:'row',justifyContent:'space-around',alignItems:'center'},navItem:{flex:1,alignItems:'center',paddingVertical:5},navIcon:{fontSize:19,fontWeight:'800'},navLabel:{fontSize:10,marginTop:3}});
