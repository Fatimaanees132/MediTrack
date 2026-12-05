import React,{useState} from "react";
import { Alert,Text } from "react-native";
import { COLORS as C } from "../constants/theme";
import { Page,Heading,Field,Button,Card } from "../components/UI";
import { isValidDate,isValidTime,todayISO } from "../utils";
export default function AddAppointmentScreen({onBack,onSave}) {
 const [title,setTitle]=useState("");const [doctor,setDoctor]=useState("");const [date,setDate]=useState("");const [time,setTime]=useState("");const [location,setLocation]=useState("");const [errors,setErrors]=useState({});
 const save=()=>{const e={};if(!title.trim())e.title="Appointment title is required.";if(!doctor.trim())e.doctor="Doctor name is required.";if(!isValidDate(date))e.date="Enter a real date in YYYY-MM-DD format.";if(!isValidTime(time))e.time="Enter time in 24-hour format, e.g. 14:30.";if(isValidDate(date)&&date<todayISO())e.date="Appointment date cannot be in the past.";if(!location.trim())e.location="Clinic or location is required.";setErrors(e);if(Object.keys(e).length){Alert.alert("Check appointment details","Please correct the highlighted fields.");return;}onSave({title:title.trim(),doctor:doctor.trim(),date,time,location:location.trim()});};
 return <Page><Heading title="New appointment" subtitle="Save your next healthcare visit." onBack={onBack}/><Card style={{padding:17}}>
  <Field label="APPOINTMENT TITLE" placeholder="e.g. General check-up" value={title} onChangeText={setTitle} error={errors.title}/>
  <Field label="DOCTOR NAME" placeholder="e.g. Dr. Sarah Ahmed" value={doctor} onChangeText={setDoctor} error={errors.doctor}/>
  <Field label="DATE (YYYY-MM-DD)" placeholder="2026-12-12" value={date} onChangeText={setDate} error={errors.date}/>
  <Field label="TIME (24-HOUR)" placeholder="10:30" value={time} onChangeText={setTime} error={errors.time}/>
  <Field label="CLINIC / LOCATION" placeholder="e.g. City Medical Centre, Lahore" value={location} onChangeText={setLocation} error={errors.location}/>
  <Text style={{fontSize:10,color:C.muted,lineHeight:16,marginBottom:10}}>Use a real calendar date, a future date, and 24-hour time. Example: 4:30 PM = 16:30.</Text>
  <Button title="Save appointment" onPress={save}/>
 </Card></Page>;
}
