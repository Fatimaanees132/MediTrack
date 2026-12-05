import React from "react";
import { View,Text,StyleSheet,Pressable,Alert } from "react-native";
import { COLORS as C } from "../constants/theme";
import { formatTime } from "../utils";
import { Page,Heading,SectionTitle,Button,Icon,Card } from "../components/UI";
export default function MedicinesScreen({medicines,onAdd,onEdit,onDelete,onOpen,onSchedule}) {
 const remove=m=>Alert.alert("Remove medicine",`Remove ${m.name} from your medicine list?`,[{text:"Cancel",style:"cancel"},{text:"Remove",style:"destructive",onPress:()=>onDelete(m.id)}]);
 return <Page><Heading title="Your medicines" subtitle="Keep your daily routine organised."/>
  <View style={s.summary}>
   <Pressable style={s.stat} onPress={()=>onOpen(medicines[0]||null)}><Text style={s.num}>{medicines.length}</Text><Text style={s.label}>ACTIVE MEDICINES</Text><Text style={s.hint}>Tap to view</Text></Pressable>
   <View style={s.divider}/>
   <Pressable style={s.stat} onPress={onSchedule}><Text style={s.num}>{medicines.length}</Text><Text style={s.label}>DAILY TIME SLOTS</Text><Text style={s.hint}>Tap to view</Text></Pressable>
  </View>
  <SectionTitle title="Medicine list" action="+ Add new" onAction={onAdd}/>
  {medicines.map((m,i)=><Card key={m.id} style={s.medCard}>
   <Pressable style={s.main} onPress={()=>onOpen(m)}>
    <View style={[s.icon,{backgroundColor:[C.ochre,C.teal,C.dove][i%3]}]}><Icon name="medkit-outline" color={C.white}/></View>
    <View style={{flex:1,minWidth:0}}><Text style={s.name}>{m.name}</Text><Text style={s.meta}>{m.dosage}</Text><Text style={s.time}><Icon name="time-outline" color={C.teal} size={13}/> {formatTime(m.time)} · {m.note}</Text></View>
   </Pressable>
   <View style={s.actions}><Pressable style={s.action} onPress={()=>onEdit(m)}><Icon name="create-outline" color={C.teal} size={17}/><Text style={s.actionText}>Edit</Text></Pressable><Pressable style={s.action} onPress={()=>remove(m)}><Icon name="trash-outline" color={C.red} size={17}/><Text style={[s.actionText,{color:C.red}]}>Remove</Text></Pressable></View>
  </Card>)}
  <Button title="Add a medicine" icon="add" onPress={onAdd}/>
 </Page>;
}
const s=StyleSheet.create({
 summary:{backgroundColor:C.paleTeal,borderRadius:16,padding:15,flexDirection:"row",alignItems:"center",marginBottom:20},
 stat:{flex:1,alignItems:"center",paddingVertical:3},num:{fontSize:23,fontWeight:"900",color:C.teal},label:{fontSize:8,fontWeight:"900",color:C.teal,letterSpacing:.5,marginTop:4,textAlign:"center"},hint:{fontSize:8,color:C.teal,marginTop:4},
 divider:{width:1,height:45,backgroundColor:"#C8DADB",marginHorizontal:8},
 medCard:{padding:13},main:{flexDirection:"row",alignItems:"center",gap:11},
 icon:{width:42,height:42,borderRadius:13,alignItems:"center",justifyContent:"center"},
 name:{fontSize:13,fontWeight:"800",color:C.ink},meta:{fontSize:10,color:C.muted,marginTop:4},time:{fontSize:10,color:C.teal,marginTop:8,fontWeight:"600"},
 actions:{flexDirection:"row",justifyContent:"flex-end",gap:18,borderTopWidth:1,borderTopColor:C.line,marginTop:12,paddingTop:10},
 action:{flexDirection:"row",alignItems:"center",gap:5},actionText:{fontSize:10,fontWeight:"800",color:C.teal}
});
