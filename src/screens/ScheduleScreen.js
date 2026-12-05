import React from "react";
import { View,Text,Pressable,StyleSheet } from "react-native";
import { COLORS as C } from "../constants/theme";
import { formatTime } from "../utils";
import { Page,Heading,Card,Pill,Icon } from "../components/UI";
export default function ScheduleScreen({medicines,onBack,onOpen}) {
 const sorted=[...medicines].sort((a,b)=>a.time.localeCompare(b.time));
 return <Page><Heading title="Daily time slots" subtitle="Your medicine reminders, arranged by time." onBack={onBack}/>
  {sorted.length?sorted.map((m,i)=><Pressable key={m.id} onPress={()=>onOpen(m)} style={s.row}><View style={s.time}><Icon name="time-outline" color={C.teal}/><Text style={s.timeText}>{formatTime(m.time)}</Text></View><View style={s.line}/><Card style={s.card}><Text style={s.name}>{m.name}</Text><Text style={s.meta}>{m.dosage}</Text><Text style={s.meta}>{m.note}</Text><View style={{marginTop:8}}><Pill text="Daily" tone="teal"/></View></Card></Pressable>):<Text style={s.empty}>No medicine time slots yet. Add a medicine to create one.</Text>}
 </Page>;
}
const s=StyleSheet.create({row:{flexDirection:"row",alignItems:"stretch",gap:10},time:{width:92,alignItems:"center",justifyContent:"flex-start",paddingTop:17,flexDirection:"row",gap:5},timeText:{fontSize:10,fontWeight:"800",color:C.teal},line:{width:2,backgroundColor:"#C8DADB"},card:{flex:1,marginBottom:12},name:{fontSize:13,fontWeight:"900",color:C.ink},meta:{fontSize:10,color:C.muted,marginTop:5},empty:{color:C.muted,fontSize:12,marginTop:20}});
