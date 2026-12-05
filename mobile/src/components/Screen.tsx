import React from 'react';
import { ScrollView, StyleSheet, View, ViewStyle } from 'react-native';
export function Screen({children,style,stickyHeaderIndices}:{children:React.ReactNode;style?:ViewStyle;stickyHeaderIndices?:number[]}) {
 return <ScrollView style={styles.root} contentContainerStyle={[styles.content,style]} keyboardShouldPersistTaps="handled" stickyHeaderIndices={stickyHeaderIndices}>{stickyHeaderIndices?children:<View>{children}</View>}</ScrollView>;
}
const styles=StyleSheet.create({root:{flex:1,backgroundColor:'#F6F8FB'},content:{padding:18,paddingBottom:36}});
