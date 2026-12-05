import React,{useState} from "react";
import { View,Text,StyleSheet,Pressable } from "react-native";
import { COLORS as C } from "../constants/theme";
import { formatDate,formatTime } from "../utils";
import { Page,Heading,SectionTitle,Card,Pill,StatTile } from "../components/UI";
export default function HistoryScreen({history,onOpen}) {
 const [filter,setFilter]=useState("All");
 const taken=history.filter(h=>h.status==="Taken").length, missed=history.filter(h=>h.status==="Missed").length;
 const filtered=history.filter(h=>filter==="All"||h.status===filter);
 return <Page><Heading title="Dose history" subtitle="A clear view of your medication activity."/>
  <View style={s.hero}><View style={{flex:1,minWidth:0}}><Text style={s.eyebrow}>OVERALL ADHERENCE</Text><Text style={s.heroTitle}>Your care at a glance</Text><Text style={s.heroSub}>Based on your recorded doses</Text></View><View style={s.circle}><Text style={s.percent}>{history.length?Math.round(taken/history.length*100):0}%</Text><Text style={s.caption}>TAKEN</Text></View></View>
  <View style={s.stats}><StatTile value={taken} label="TAKEN" tone="green" onPress={()=>setFilter("Taken")}/><StatTile value={missed} label="MISSED" tone="red" onPress={()=>setFilter("Missed")}/><StatTile value={history.length} label="TOTAL" onPress={()=>setFilter("All")}/></View>
  <SectionTitle title="Recent activity" action={filter==="All"?"All records":"Clear filter"} onAction={()=>setFilter("All")}/>
  <View style={s.filters}>{["All","Taken","Missed"].map(f=><Pressable key={f} onPress={()=>setFilter(f)} style={[s.filter,filter===f&&s.filterActive]}><Text style={[s.filterText,filter===f&&s.filterTextActive]}>{f}</Text></Pressable>)}</View>
  <Card>{filtered.length?filtered.map((h,i)=><Pressable key={h.id} onPress={()=>onOpen(h)} style={[s.row,i<filtered.length-1&&s.border]}><View style={[s.dot,{backgroundColor:h.status==="Taken"?C.green:C.red}]}/><View style={{flex:1}}><Text style={s.name}>{h.name}</Text><Text style={s.meta}>{formatDate(h.date)} · {formatTime(h.time)}</Text></View><Pill text={h.status} tone={h.status==="Taken"?"green":"red"}/></Pressable>):<Text style={s.meta}>No {filter.toLowerCase()} records.</Text>}</Card>
 </Page>;
}
const s=StyleSheet.create({hero:{backgroundColor:C.teal,borderRadius:20,padding:18,flexDirection:"row",alignItems:"center",gap:10,marginBottom:17,minHeight:125},eyebrow:{fontSize:9,fontWeight:"900",letterSpacing:1,color:"#D5E4E5",marginBottom:8},heroTitle:{fontSize:17,fontWeight:"900",color:C.white},heroSub:{fontSize:10,color:"#D5E4E5",marginTop:5},circle:{width:76,height:76,borderRadius:38,borderWidth:5,borderColor:"#D6A45E",alignItems:"center",justifyContent:"center",flexShrink:0},percent:{fontSize:18,fontWeight:"900",color:C.white},caption:{fontSize:7,color:"#D5E4E5",fontWeight:"900"},stats:{flexDirection:"row",gap:8,marginBottom:18},filters:{flexDirection:"row",gap:8,marginBottom:12},filter:{paddingVertical:8,paddingHorizontal:16,borderRadius:20,backgroundColor:C.paper,borderWidth:1,borderColor:C.line},filterActive:{backgroundColor:C.teal,borderColor:C.teal},filterText:{fontSize:10,color:C.charcoal,fontWeight:"700"},filterTextActive:{color:C.white},row:{flexDirection:"row",alignItems:"center",gap:10,paddingVertical:13},border:{borderBottomWidth:1,borderBottomColor:C.line},dot:{width:9,height:9,borderRadius:5},name:{fontSize:13,fontWeight:"800",color:C.ink},meta:{fontSize:10,color:C.muted,marginTop:4}});
