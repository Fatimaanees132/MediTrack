import React from "react";
import { View,Text,StyleSheet } from "react-native";
import { COLORS as C } from "../constants/theme";
import { formatDate,formatTime } from "../utils";
import { Page,Heading,Button,Card,Pill,SectionTitle,Icon } from "../components/UI";
export default function AppointmentsScreen({appointments,onAdd,onOpen}) {
 return <Page><Heading title="Appointments" subtitle="Keep your healthcare visits in one place."/><Button title="Add appointment" icon="add" onPress={onAdd}/><SectionTitle title="Upcoming visits"/>
 {appointments.map(a=><Card key={a.id} onPress={()=>onOpen(a)}><View style={s.top}><View style={s.date}><Text style={s.month}>{formatDate(a.date).split(" ")[1]?.toUpperCase()}</Text><Text style={s.day}>{formatDate(a.date).split(" ")[0]}</Text></View><View style={{flex:1}}><Text style={s.name}>{a.title}</Text><Text style={s.meta}>{a.doctor}</Text></View><Pill text="View details" tone="ochre"/></View><View style={s.details}><Text style={s.meta}><Icon name="calendar-outline" color={C.teal} size={14}/> {formatDate(a.date)}</Text><Text style={s.meta}><Icon name="time-outline" color={C.teal} size={14}/> {formatTime(a.time)}</Text><Text style={s.meta}><Icon name="location-outline" color={C.teal} size={14}/> {a.location}</Text></View></Card>)}
 {appointments.length===0?<Text style={s.meta}>No appointments added yet.</Text>:null}
 </Page>;
}
const s=StyleSheet.create({top:{flexDirection:"row",alignItems:"center",gap:11},date:{width:46,height:51,borderRadius:12,backgroundColor:C.paleOchre,alignItems:"center",justifyContent:"center"},month:{fontSize:9,fontWeight:"900",color:"#986B36"},day:{fontSize:19,fontWeight:"900",color:C.ink},name:{fontSize:13,fontWeight:"800",color:C.ink},meta:{fontSize:10,color:C.muted,marginTop:5},details:{borderTopWidth:1,borderTopColor:C.line,marginTop:14,paddingTop:12,gap:8}});
