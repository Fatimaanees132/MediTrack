import React from "react";
import { View,Text,Pressable,StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { COLORS as C } from "../constants/theme";
export default function BrandHeader({onProfile,displayName="Fatima"}) {
 const initial=(displayName||"U").trim().charAt(0).toUpperCase();
 return <View style={s.bar}>
  <View style={s.mark}><Ionicons name="heart" size={15} color={C.white}/></View>
  <Text style={s.brand}>MediTrack</Text>
  <Pressable style={s.avatar} onPress={onProfile}><Text style={s.avatarText}>{initial}</Text></Pressable>
 </View>;
}
const s=StyleSheet.create({bar:{minHeight:58,backgroundColor:C.cream,flexDirection:"row",alignItems:"center",paddingHorizontal:20,borderBottomWidth:1,borderBottomColor:C.line},mark:{width:30,height:30,borderRadius:10,backgroundColor:C.teal,alignItems:"center",justifyContent:"center"},brand:{fontSize:18,fontWeight:"900",color:C.ink,marginLeft:9,flex:1},avatar:{width:34,height:34,borderRadius:17,backgroundColor:C.teal,alignItems:"center",justifyContent:"center"},avatarText:{color:C.white,fontWeight:"900"}});
