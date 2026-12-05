import React from "react";
import { View, Text, Pressable, TextInput, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { COLORS as C } from "../constants/theme";

export function Icon({ name, color = C.charcoal, size = 20 }) {
  return <Ionicons name={name} size={size} color={color}/>;
}
export function Page({ children, style }) {
  return <View style={[s.page,style]}>{children}</View>;
}
export function Heading({ title, subtitle, onBack }) {
  return <View style={s.heading}>
    {onBack ? <Pressable onPress={onBack} style={s.back}><Icon name="arrow-back"/></Pressable> : null}
    <View style={{flex:1}}><Text style={s.headingTitle}>{title}</Text>{subtitle ? <Text style={s.sub}>{subtitle}</Text> : null}</View>
  </View>;
}
export function SectionTitle({ title, action, onAction }) {
  return <View style={s.section}><Text style={s.sectionText}>{title}</Text>{action ? <Pressable onPress={onAction} hitSlop={8}><Text style={s.link}>{action}</Text></Pressable> : null}</View>;
}
export function Button({ title, onPress, secondary=false, icon, disabled=false }) {
  return <Pressable disabled={disabled} onPress={onPress} style={[s.button,secondary&&s.secondary,disabled&&{opacity:.45}]}>
    {icon ? <Icon name={icon} color={secondary?C.teal:C.white} size={18}/> : null}
    <Text style={[s.buttonText,secondary&&{color:C.teal}]}>{title}</Text>
  </Pressable>;
}
export function Card({ children, style, onPress }) {
  const content=<View style={[s.card,style]}>{children}</View>;
  return onPress ? <Pressable onPress={onPress}>{content}</Pressable> : content;
}
export function Pill({ text, tone="teal" }) {
  const tones={teal:[C.paleTeal,C.teal],green:["#E7F0EA",C.green],red:["#F7E9E6",C.red],ochre:[C.paleOchre,"#96652E"]};
  return <View style={[s.pill,{backgroundColor:tones[tone][0]}]}><Text style={[s.pillText,{color:tones[tone][1]}]}>{text}</Text></View>;
}
export function Field({ label, placeholder, value, onChangeText, secureTextEntry=false, keyboardType="default", error, autoCapitalize="sentences" }) {
  return <View style={s.field}>
    <Text style={s.label}>{label}</Text>
    <TextInput value={value} onChangeText={onChangeText} placeholder={placeholder} placeholderTextColor="#AAA39A"
      secureTextEntry={secureTextEntry} keyboardType={keyboardType} autoCapitalize={autoCapitalize}
      style={[s.input,error&&{borderColor:C.red,borderWidth:1.5}]}/>
    {error ? <Text style={s.error}>{error}</Text> : null}
  </View>;
}
export function StatTile({ value, label, onPress, tone="teal" }) {
  const color=tone==="green"?C.green:tone==="red"?C.red:tone==="ochre"?C.ochre:C.teal;
  return <Pressable onPress={onPress} style={s.statTile}><Text style={[s.statValue,{color}]}>{value}</Text><Text style={s.statLabel}>{label}</Text><Text style={s.statHint}>Tap to view</Text></Pressable>;
}
const s=StyleSheet.create({
 page:{paddingHorizontal:20,paddingTop:14,paddingBottom:30},
 heading:{flexDirection:"row",alignItems:"center",marginBottom:22,gap:10},
 back:{width:30,height:36,justifyContent:"center"},
 headingTitle:{fontSize:25,fontWeight:"900",color:C.ink},
 sub:{fontSize:12,color:C.muted,marginTop:5},
 section:{flexDirection:"row",justifyContent:"space-between",alignItems:"center",marginTop:8,marginBottom:12},
 sectionText:{fontSize:16,fontWeight:"800",color:C.ink},
 link:{fontSize:12,fontWeight:"800",color:C.teal},
 button:{minHeight:48,borderRadius:13,backgroundColor:C.teal,alignItems:"center",justifyContent:"center",flexDirection:"row",gap:8,marginTop:8,marginBottom:15,paddingHorizontal:14},
 secondary:{backgroundColor:C.paleTeal,borderWidth:1,borderColor:"#C9DCDD"},
 buttonText:{color:C.white,fontWeight:"800",fontSize:12},
 card:{backgroundColor:C.paper,borderRadius:17,padding:15,marginBottom:15,borderWidth:1,borderColor:"#EEE8DE"},
 pill:{paddingHorizontal:9,paddingVertical:6,borderRadius:20,alignSelf:"flex-start"},
 pillText:{fontSize:10,fontWeight:"800"},
 field:{marginBottom:15},
 label:{fontSize:10,fontWeight:"900",letterSpacing:.8,color:C.charcoal,marginBottom:8},
 input:{minHeight:48,borderRadius:11,borderWidth:1,borderColor:C.line,backgroundColor:"#FFFDFA",paddingHorizontal:13,fontSize:13,color:C.ink},
 error:{fontSize:10,color:C.red,marginTop:5},
 statTile:{flex:1,minWidth:90,backgroundColor:C.paper,borderRadius:15,padding:12,alignItems:"center",borderWidth:1,borderColor:C.line},
 statValue:{fontSize:23,fontWeight:"900"},statLabel:{fontSize:9,fontWeight:"900",letterSpacing:.5,color:C.muted,marginTop:4,textAlign:"center"},
 statHint:{fontSize:8,color:C.teal,marginTop:5}
});
