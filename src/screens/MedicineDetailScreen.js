import React from "react";
import { Text,View,StyleSheet } from "react-native";
import { COLORS as C } from "../constants/theme";
import { formatTime } from "../utils";
import { Page,Heading,Card,Button,Icon,Pill } from "../components/UI";
export default function MedicineDetailScreen({medicine,onBack,onEdit,onDelete,onMarkTaken}) {
 if(!medicine)return <Page><Heading title="Medicine details" onBack={onBack}/><Text>No medicine selected.</Text></Page>;
 return <Page><Heading title="Medicine details" subtitle="Review this medicine's information." onBack={onBack}/>
  <Card style={s.hero}><View style={s.icon}><Icon name="medkit-outline" color={C.white} size={26}/></View><Text style={s.name}>{medicine.name}</Text><Text style={s.dose}>{medicine.dosage}</Text><Pill text="Active medicine" tone="green"/></Card>
  <Card><Text style={s.label}>REMINDER TIME</Text><Text style={s.value}>{formatTime(medicine.time)}</Text><View style={s.line}/><Text style={s.label}>INSTRUCTIONS</Text><Text style={s.value}>{medicine.note}</Text><View style={s.line}/><Text style={s.label}>FREQUENCY</Text><Text style={s.value}>{medicine.frequency||"Daily"}</Text></Card>
  <Button title="Mark dose as taken" icon="checkmark-circle-outline" onPress={onMarkTaken}/>
  <Button title="Edit medicine" icon="create-outline" secondary onPress={onEdit}/>
  <Button title="Remove medicine" icon="trash-outline" secondary onPress={onDelete}/>
 </Page>;
}
const s=StyleSheet.create({hero:{alignItems:"center",padding:22},icon:{width:64,height:64,borderRadius:20,backgroundColor:C.ochre,alignItems:"center",justifyContent:"center",marginBottom:12},name:{fontSize:21,fontWeight:"900",color:C.ink},dose:{fontSize:12,color:C.muted,marginTop:6,marginBottom:12},label:{fontSize:9,fontWeight:"900",letterSpacing:1,color:C.muted},value:{fontSize:14,fontWeight:"800",color:C.ink,marginTop:6},line:{height:1,backgroundColor:C.line,marginVertical:14}});
