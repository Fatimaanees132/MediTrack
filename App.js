import React,{useState} from "react";
import { SafeAreaView,View,ScrollView,StatusBar,StyleSheet,Platform,Alert } from "react-native";
import { COLORS as C } from "./src/constants/theme";
import { initialMedicines,initialAppointments,initialDoseHistory } from "./src/constants/demoData";
import { todayISO } from "./src/utils";
import BrandHeader from "./src/components/BrandHeader";
import BottomNavigation from "./src/components/BottomNavigation";
import LoginScreen from "./src/screens/LoginScreen";
import DashboardScreen from "./src/screens/DashboardScreen";
import MedicinesScreen from "./src/screens/MedicinesScreen";
import AddMedicineScreen from "./src/screens/AddMedicineScreen";
import MedicineDetailScreen from "./src/screens/MedicineDetailScreen";
import ScheduleScreen from "./src/screens/ScheduleScreen";
import HistoryScreen from "./src/screens/HistoryScreen";
import HistoryDetailScreen from "./src/screens/HistoryDetailScreen";
import AppointmentsScreen from "./src/screens/AppointmentsScreen";
import AddAppointmentScreen from "./src/screens/AddAppointmentScreen";
import AppointmentDetailScreen from "./src/screens/AppointmentDetailScreen";
import CareCircleScreen from "./src/screens/CareCircleScreen";
import CaregiverScreen from "./src/screens/CaregiverScreen";

export default function App() {
 const [screen,setScreen]=useState("login");
 const [activeTab,setActiveTab]=useState("Home");
 const [user,setUser]=useState({name:"Fatima Anees",email:""});
 const [medicines,setMedicines]=useState(initialMedicines);
 const [appointments,setAppointments]=useState(initialAppointments);
 const [history,setHistory]=useState(initialDoseHistory);
 const [selectedMedicine,setSelectedMedicine]=useState(null);
 const [selectedHistory,setSelectedHistory]=useState(null);
 const [selectedAppointment,setSelectedAppointment]=useState(null);
 const [editingMedicine,setEditingMedicine]=useState(null);

 const goTab=tab=>{
  setActiveTab(tab);
  const routes={Home:"dashboard",Medicines:"medicines",History:"history",CareCircle:"carecircle"};
  setScreen(routes[tab]||"dashboard");
 };
 const openMedicine=m=>{setSelectedMedicine(m);setScreen("medicineDetail");};
 const saveMedicine=item=>{
  if(editingMedicine){setMedicines(prev=>prev.map(m=>m.id===editingMedicine.id?{...item,id:editingMedicine.id}:m));}
  else{setMedicines(prev=>[...prev,{...item,id:`med-${Date.now()}`}]);}
  setEditingMedicine(null);setSelectedMedicine(null);setScreen("medicines");
 };
 const editMedicine=m=>{setEditingMedicine(m);setScreen("editMedicine");};
 const deleteMedicine=id=>{
  setMedicines(prev=>prev.filter(m=>m.id!==id));
  setHistory(prev=>prev.filter(h=>h.medicineId!==id));
  setSelectedMedicine(null);setEditingMedicine(null);setScreen("medicines");
 };
 const markTaken=()=>{
  if(!selectedMedicine)return;
  const record={id:`dose-${Date.now()}`,medicineId:selectedMedicine.id,name:selectedMedicine.name,date:todayISO(),time:selectedMedicine.time,status:"Taken"};
  setHistory(prev=>[record,...prev]);Alert.alert("Dose recorded",`${selectedMedicine.name} marked as taken.`);
  setScreen("history");setActiveTab("History");
 };
 const saveAppointment=item=>{setAppointments(prev=>[...prev,{...item,id:`appt-${Date.now()}`}]);setScreen("appointments");};
 const isTab=["dashboard","medicines","history","carecircle","appointments"].includes(screen);
 const logout=()=>{setScreen("login");setActiveTab("Home");};
 const renderScreen=()=>{
  switch(screen){
   case "login":return <LoginScreen onLogin={details=>{setUser({name:details.name||"User",email:details.email||""});setScreen("dashboard");setActiveTab("Home");}}/>;
   case "dashboard":return <DashboardScreen displayName={user.name} medicines={medicines} history={history} onNavigate={goTab} onOpenMedicine={openMedicine} onOpenHistory={r=>{setSelectedHistory(r);setScreen("historyDetail");}} onOpenSchedule={()=>setScreen("schedule")}/>;
   case "medicines":return <MedicinesScreen medicines={medicines} onAdd={()=>{setEditingMedicine(null);setScreen("addMedicine");}} onEdit={editMedicine} onDelete={deleteMedicine} onOpen={openMedicine} onSchedule={()=>setScreen("schedule")}/>;
   case "addMedicine":return <AddMedicineScreen onBack={()=>setScreen("medicines")} onSave={saveMedicine}/>;
   case "editMedicine":return <AddMedicineScreen medicine={editingMedicine} onBack={()=>setScreen("medicineDetail")} onSave={saveMedicine}/>;
   case "medicineDetail":return <MedicineDetailScreen medicine={selectedMedicine} onBack={()=>setScreen("medicines")} onEdit={()=>editMedicine(selectedMedicine)} onDelete={()=>Alert.alert("Remove medicine",`Remove ${selectedMedicine?.name}?`,[{text:"Cancel",style:"cancel"},{text:"Remove",style:"destructive",onPress:()=>deleteMedicine(selectedMedicine.id)}])} onMarkTaken={markTaken}/>;
   case "schedule":return <ScheduleScreen medicines={medicines} onBack={()=>setScreen("dashboard")} onOpen={openMedicine}/>;
   case "history":return <HistoryScreen history={history} onOpen={r=>{setSelectedHistory(r);setScreen("historyDetail");}}/>;
   case "historyDetail":return <HistoryDetailScreen record={selectedHistory} onBack={()=>setScreen("history")}/>;
   case "appointments":return <AppointmentsScreen appointments={appointments} onAdd={()=>setScreen("addAppointment")} onOpen={a=>{setSelectedAppointment(a);setScreen("appointmentDetail");}}/>;
   case "addAppointment":return <AddAppointmentScreen onBack={()=>setScreen("appointments")} onSave={saveAppointment}/>;
   case "appointmentDetail":return <AppointmentDetailScreen appointment={selectedAppointment} onBack={()=>setScreen("appointments")}/>;
   case "carecircle":return <CareCircleScreen onConnect={()=>{setScreen("caregiver");setActiveTab("CareCircle");}}/>;
   case "caregiver":return <CaregiverScreen onBack={()=>setScreen("carecircle")} medicines={medicines} history={history}/>;
   default:return <DashboardScreen displayName={user.name} medicines={medicines} history={history} onNavigate={goTab} onOpenMedicine={openMedicine} onOpenHistory={r=>{setSelectedHistory(r);setScreen("historyDetail");}} onOpenSchedule={()=>setScreen("schedule")}/>;
  }
 };
 return <SafeAreaView style={s.safe}>
  <StatusBar barStyle="dark-content" backgroundColor={C.cream}/>
  {screen==="login"?<View style={{flex:1}}>{renderScreen()}</View>:
   <View style={{flex:1}}>
    {isTab?<BrandHeader onProfile={logout} displayName={user.name}/>:null}
    <ScrollView style={{flex:1}} contentContainerStyle={{flexGrow:1}} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">{renderScreen()}</ScrollView>
    {isTab?<BottomNavigation active={activeTab} onNavigate={goTab}/>:null}
   </View>}
 </SafeAreaView>;
}
const s=StyleSheet.create({safe:{flex:1,backgroundColor:C.cream,paddingTop:Platform.OS==="android"?StatusBar.currentHeight:0}});
