import React from "react";
import { View,Text,StyleSheet,Pressable,useWindowDimensions } from "react-native";
import { COLORS as C } from "../constants/theme";
import { formatTime,formatDate } from "../utils";
import { Page,SectionTitle,Card,Pill,Icon } from "../components/UI";
export default function DashboardScreen({displayName,medicines,history,onNavigate,onOpenMedicine,onOpenHistory,onOpenSchedule}) {
 const {width}=useWindowDimensions();
 const compact=width<390;
 const now=new Date();
 const hour=now.getHours();
 const greeting=hour<12?"Good morning":hour<17?"Good afternoon":"Good evening";
 const taken=history.filter(h=>h.status==="Taken").length;
 const total=history.length||1;
 const percent=Math.round(taken/total*100);
 const today=now.toLocaleDateString(undefined,{weekday:"long",day:"numeric",month:"long"});
 const firstName=(displayName||"there").split(" ")[0];
 return <Page>
  <View style={s.greet}><View style={{flex:1}}><Text style={s.eyebrow}>{today.toUpperCase()}</Text><Text style={[s.hello,compact&&{fontSize:22}]}>{greeting}, {firstName}</Text><Text style={s.sub}>A little care goes a long way.</Text></View><View style={s.avatar}><Text style={{color:C.white,fontWeight:"900"}}>{firstName.charAt(0).toUpperCase()}</Text></View></View>
  <View style={s.progress}>
   <View style={s.progressInfo}><Text style={s.eyebrowLight}>YOUR DAILY PROGRESS</Text><Text style={s.progressTitle}>You're doing great!</Text><Text style={s.progressSub}>{taken} of {total} recent doses marked taken</Text><View style={s.track}><View style={[s.fill,{width:`${percent}%`}]}/></View></View>
   <View style={[s.circle,compact&&s.circleCompact]}><Text style={s.percent}>{percent}%</Text><Text style={s.caption}>ADHERENCE</Text></View>
  </View>
  <View style={s.quickStats}>
   <Pressable style={s.quickTile} onPress={()=>onNavigate("Medicines")}><Text style={s.quickNumber}>{medicines.length}</Text><Text style={s.quickLabel}>ACTIVE MEDICINES</Text><Text style={s.quickHint}>Tap to view</Text></Pressable>
   <Pressable style={s.quickTile} onPress={onOpenSchedule}><Text style={s.quickNumber}>{medicines.length}</Text><Text style={s.quickLabel}>DAILY TIME SLOTS</Text><Text style={s.quickHint}>Tap to view schedule</Text></Pressable>
  </View>
  <SectionTitle title="Today's medicines" action="View all" onAction={()=>onNavigate("Medicines")}/>
  <Card>{medicines.length?medicines.map((m,i)=><Pressable key={m.id} onPress={()=>onOpenMedicine(m)} style={[s.row,i<medicines.length-1&&s.border]}><View style={s.medIcon}><Icon name="medical-outline" color={C.white}/></View><View style={{flex:1,minWidth:0}}><Text style={s.item}>{m.name}</Text><Text style={s.meta} numberOfLines={1}>{m.dosage} · {formatTime(m.time)}</Text></View><Pill text="View" tone="teal"/></Pressable>):<Text style={s.meta}>No medicines added yet.</Text>}</Card>
  <SectionTitle title="Recent activity" action="See history" onAction={()=>onNavigate("History")}/>
  <Card>{history.slice(0,3).map((h,i)=><Pressable key={h.id} onPress={()=>onOpenHistory(h)} style={[s.activity,i<Math.min(3,history.length)-1&&s.border]}><View style={[s.dot,{backgroundColor:h.status==="Taken"?C.green:C.red}]}/><View style={{flex:1}}><Text style={s.item}>{h.name}</Text><Text style={s.meta}>{formatDate(h.date)} · {formatTime(h.time)}</Text></View><Pill text={h.status} tone={h.status==="Taken"?"green":"red"}/></Pressable>)}</Card>
 </Page>;
}
const s=StyleSheet.create({
 greet:{flexDirection:"row",justifyContent:"space-between",alignItems:"center",marginVertical:12,gap:10},
 eyebrow:{fontSize:9,fontWeight:"900",letterSpacing:1,color:C.muted,marginBottom:7},
 hello:{fontSize:25,fontWeight:"900",color:C.ink},sub:{fontSize:12,color:C.muted,marginTop:5},
 avatar:{width:44,height:44,borderRadius:22,backgroundColor:C.teal,alignItems:"center",justifyContent:"center",flexShrink:0},
 progress:{backgroundColor:C.teal,borderRadius:20,padding:17,flexDirection:"row",alignItems:"center",gap:12,marginBottom:18,minHeight:150},
 progressInfo:{flex:1,minWidth:0},eyebrowLight:{fontSize:9,fontWeight:"900",letterSpacing:.8,color:"#D5E4E5",marginBottom:8},
 progressTitle:{fontSize:17,fontWeight:"900",color:C.white,flexShrink:1},progressSub:{fontSize:10,color:"#D5E4E5",marginTop:6,flexWrap:"wrap"},
 track:{height:6,backgroundColor:"#527D87",borderRadius:5,marginTop:15,width:"100%",overflow:"hidden"},fill:{height:6,backgroundColor:"#E3B16D",borderRadius:5},
 circle:{width:82,height:82,borderRadius:41,borderWidth:5,borderColor:"#D6A45E",alignItems:"center",justifyContent:"center",flexShrink:0,backgroundColor:C.teal},
 circleCompact:{width:70,height:70,borderRadius:35,borderWidth:4},percent:{fontSize:18,fontWeight:"900",color:C.white},caption:{fontSize:7,fontWeight:"900",color:"#D5E4E5",marginTop:3,textAlign:"center"},
 quickStats:{flexDirection:"row",gap:10,marginBottom:13},
 quickTile:{flex:1,minWidth:0,backgroundColor:C.paleTeal,borderRadius:15,padding:13,alignItems:"center",justifyContent:"center"},
 quickNumber:{fontSize:22,fontWeight:"900",color:C.teal},quickLabel:{fontSize:8,fontWeight:"900",color:C.teal,letterSpacing:.4,marginTop:4,textAlign:"center"},quickHint:{fontSize:8,color:C.teal,marginTop:4},
 row:{flexDirection:"row",alignItems:"center",paddingVertical:12,gap:10},border:{borderBottomWidth:1,borderBottomColor:C.line},
 medIcon:{width:38,height:38,borderRadius:13,backgroundColor:C.ochre,alignItems:"center",justifyContent:"center"},
 item:{fontSize:12,fontWeight:"800",color:C.ink},meta:{fontSize:10,color:C.muted,marginTop:4},
 activity:{flexDirection:"row",alignItems:"center",gap:10,paddingVertical:11},dot:{width:9,height:9,borderRadius:5}
});
