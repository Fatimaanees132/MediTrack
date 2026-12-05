import React from "react";
import { Text } from "react-native";
import { COLORS as C } from "../constants/theme";
import { formatDate,formatTime } from "../utils";
import { Page,Heading,Card,Pill } from "../components/UI";
export default function HistoryDetailScreen({record,onBack}) {
 return <Page><Heading title="Dose details" subtitle="Details for this recorded activity." onBack={onBack}/>
  {record?<Card><Text style={{fontSize:19,fontWeight:"900",color:C.ink}}>{record.name}</Text><Text style={{fontSize:11,color:C.muted,marginTop:12}}>Date: {formatDate(record.date)}</Text><Text style={{fontSize:11,color:C.muted,marginTop:8}}>Time: {formatTime(record.time)}</Text><Text style={{fontSize:11,color:C.muted,marginTop:8}}>Record ID: {record.id}</Text><Pill text={record.status} tone={record.status==="Taken"?"green":"red"}/></Card>:<Text>No record selected.</Text>}
 </Page>;
}
