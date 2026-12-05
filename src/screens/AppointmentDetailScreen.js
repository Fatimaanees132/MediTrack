import React from "react";
import { Text } from "react-native";
import { COLORS as C } from "../constants/theme";
import { formatDate,formatTime } from "../utils";
import { Page,Heading,Card,Icon } from "../components/UI";
export default function AppointmentDetailScreen({appointment,onBack}) {
 return <Page><Heading title="Appointment details" subtitle="Review your scheduled visit." onBack={onBack}/>
 {appointment?<Card><Text style={{fontSize:19,fontWeight:"900",color:C.ink}}>{appointment.title}</Text><Text style={{fontSize:12,color:C.muted,marginTop:12}}>{appointment.doctor}</Text><Text style={{fontSize:11,color:C.ink,marginTop:18}}><Icon name="calendar-outline" color={C.teal}/>  {formatDate(appointment.date)}</Text><Text style={{fontSize:11,color:C.ink,marginTop:10}}><Icon name="time-outline" color={C.teal}/>  {formatTime(appointment.time)}</Text><Text style={{fontSize:11,color:C.ink,marginTop:10}}><Icon name="location-outline" color={C.teal}/>  {appointment.location}</Text></Card>:<Text>No appointment selected.</Text>}</Page>;
}
