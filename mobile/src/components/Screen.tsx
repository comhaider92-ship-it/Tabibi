import React from 'react';
import { ScrollView, StyleSheet, View, ViewStyle } from 'react-native';
export function Screen({children,style,stickyHeaderIndices,footer,scrollRef,onScroll}:{children:React.ReactNode;style?:ViewStyle;stickyHeaderIndices?:number[];footer?:React.ReactNode;scrollRef?:React.RefObject<ScrollView>;onScroll?:(event:any)=>void}) {
 return <View style={styles.shell}><ScrollView ref={scrollRef} onScroll={onScroll} scrollEventThrottle={16} style={styles.root} contentContainerStyle={[styles.content,style]} keyboardShouldPersistTaps="handled" stickyHeaderIndices={stickyHeaderIndices}>{stickyHeaderIndices?children:<View>{children}</View>}</ScrollView>{footer&&<View style={styles.footer}>{footer}</View>}</View>;
}
const styles=StyleSheet.create({shell:{flex:1,backgroundColor:'#F7F7FA'},root:{flex:1,backgroundColor:'#F7F7FA'},content:{padding:18,paddingBottom:28},footer:{backgroundColor:'#FFFFFF',borderTopWidth:1,borderTopColor:'#E1E4ED',paddingTop:8,paddingBottom:8,paddingHorizontal:8}});
