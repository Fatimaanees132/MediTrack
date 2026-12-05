import React,{useState} from "react";
import { View,Text,TextInput,StyleSheet,Alert,Share,Pressable } from "react-native";
import { COLORS as C } from "../constants/theme";
import * as Clipboard from "expo-clipboard";
import { Page,Heading,SectionTitle,Card,Button,Icon,Pill } from "../components/UI";
export const DEMO_CARE_CODE="MT-284-916";
export default function CareCircleScreen({onConnect}) {
 const [code,setCode]=useState("");
 const shareCode=async()=>{try{await Share.share({message:`Connect with me on MediTrack using this Care Code: ${DEMO_CARE_CODE}`});}catch(e){Alert.alert("Share unavailable","You can copy the care code manually: "+DEMO_CARE_CODE);}};
 const connect=()=>{if(code.trim().toUpperCase()!==DEMO_CARE_CODE){Alert.alert("Invalid care code","Please check the code and try again.");return;}onConnect();};
 return <Page><Heading title="CareCircle" subtitle="A little support, from someone you trust."/>
  <View style={s.hero}><View style={s.icon}><Icon name="people" color={C.white} size={28}/></View><Text style={s.title}>Care is better together.</Text><Text style={s.desc}>Connect one trusted family member or caregiver so they can keep up with your medicine routine.</Text></View>
  <SectionTitle title="Your patient care code"/><Card><Text style={s.name}>Share this code with your caregiver</Text><Text style={s.meta}>They can use it to open the separate read-only caregiver view in this demo.</Text><View style={s.code}><Text style={s.codeText}>{DEMO_CARE_CODE}</Text><Pill text="Active" tone="green"/></View><Button title="Share care code" icon="share-social-outline" onPress={shareCode}/><Button title="Copy care code" icon="copy-outline" secondary onPress={async()=>{await Clipboard.setStringAsync(DEMO_CARE_CODE);Alert.alert("Copied","Care code copied to clipboard.");}}/></Card>
  <SectionTitle title="Connect as a caregiver"/><Card><Text style={s.name}>Have a Care Code?</Text><Text style={s.meta}>Enter the code shared by the patient to view their care summary.</Text><TextInput value={code} onChangeText={setCode} autoCapitalize="characters" placeholder="e.g. MT-284-916" placeholderTextColor="#AAA39A" style={s.input}/><Button title="Connect to patient" onPress={connect}/></Card>
  <View style={s.permission}><Icon name="lock-closed-outline" color={C.teal}/><Text style={s.meta}>Demo mode: caregiver access is read-only. Real access permissions will be enforced through Supabase authentication and Row Level Security.</Text></View>
 </Page>;
}
const s=StyleSheet.create({hero:{backgroundColor:C.teal,borderRadius:20,padding:22,alignItems:"center",marginBottom:22},icon:{width:54,height:54,borderRadius:18,backgroundColor:"#477A86",alignItems:"center",justifyContent:"center",marginBottom:13},title:{fontSize:18,fontWeight:"900",color:C.white},desc:{fontSize:11,lineHeight:18,color:"#DDE9E9",textAlign:"center",marginTop:8},name:{fontSize:13,fontWeight:"800",color:C.ink},meta:{fontSize:10,color:C.muted,lineHeight:16,marginTop:5},code:{backgroundColor:C.cream,borderRadius:12,padding:13,flexDirection:"row",justifyContent:"space-between",alignItems:"center",marginTop:14},codeText:{fontSize:18,fontWeight:"900",letterSpacing:2,color:C.teal},input:{height:48,borderRadius:11,borderWidth:1,borderColor:C.line,backgroundColor:"#FFFDFA",paddingHorizontal:13,fontSize:13,color:C.ink,marginTop:13},permission:{flexDirection:"row",gap:10,alignItems:"flex-start",paddingHorizontal:5}});
