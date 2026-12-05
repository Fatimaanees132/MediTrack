import React,{useState} from "react";
import { Text,Alert } from "react-native";
import { COLORS as C } from "../constants/theme";
import { Page,Heading,Field,Button,Card } from "../components/UI";
import { isValidTime } from "../utils";
export default function AddMedicineScreen({onBack,onSave,medicine}) {
 const [name,setName]=useState(medicine?.name||""); const [dosage,setDosage]=useState(medicine?.dosage||""); const [time,setTime]=useState(medicine?.time||""); const [note,setNote]=useState(medicine?.note||""); const [frequency,setFrequency]=useState(medicine?.frequency||"Daily"); const [errors,setErrors]=useState({});
 const save=()=>{const e={};if(!name.trim())e.name="Medicine name is required.";if(!dosage.trim())e.dosage="Enter the dosage.";if(!isValidTime(time))e.time="Use 24-hour time format, e.g. 08:30 or 17:45.";if(!note.trim())e.note="Enter when to take this medicine.";setErrors(e);if(Object.keys(e).length){Alert.alert("Invalid medicine details","Please fix the highlighted fields.");return;}onSave({...medicine,name:name.trim(),dosage:dosage.trim(),time,note:note.trim(),frequency});};
 return <Page><Heading title={medicine?"Edit medicine":"Add medicine"} subtitle="Enter accurate medicine and reminder details." onBack={onBack}/><Card style={{padding:17}}>
  <Field label="MEDICINE NAME" placeholder="e.g. Vitamin D3" value={name} onChangeText={setName} error={errors.name}/>
  <Field label="DOSAGE" placeholder="e.g. 1 capsule · 1000 IU" value={dosage} onChangeText={setDosage} error={errors.dosage}/>
  <Field label="REMINDER TIME (24-HOUR)" placeholder="08:00" value={time} onChangeText={setTime} error={errors.time}/>
  <Field label="INSTRUCTIONS" placeholder="e.g. After breakfast" value={note} onChangeText={setNote} error={errors.note}/>
  <Field label="FREQUENCY" placeholder="Daily / Weekly" value={frequency} onChangeText={setFrequency}/>
  <Text style={{fontSize:10,color:C.muted,lineHeight:16,marginBottom:10}}>Time must be entered in 24-hour format. Example: 08:00 AM = 08:00, 05:30 PM = 17:30.</Text>
  <Button title={medicine?"Save changes":"Save medicine"} onPress={save}/>
 </Card></Page>;
}
