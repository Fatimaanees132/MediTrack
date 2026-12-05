import React from "react";
import { View,Text,Pressable,StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { COLORS as C } from "../constants/theme";
const items=[["Home","home-outline"],["Medicines","medkit-outline"],["History","time-outline"],["CareCircle","people-outline"]];
export default function BottomNavigation({active,onNavigate}) {
 return <View style={s.bar}>{items.map(([label,icon])=><Pressable key={label} onPress={()=>onNavigate(label)} style={s.item}>
  <Ionicons name={icon} size={22} color={active===label?C.teal:C.muted}/>
  <Text style={[s.label,active===label&&{color:C.teal,fontWeight:"900"}]}>{label}</Text>
 </Pressable>)}</View>;
}
const s=StyleSheet.create({bar:{minHeight:68,backgroundColor:C.paper,borderTopWidth:1,borderTopColor:C.line,flexDirection:"row",justifyContent:"space-around",alignItems:"center",paddingVertical:8},item:{alignItems:"center",gap:4,minWidth:62},label:{fontSize:10,color:C.muted}});
