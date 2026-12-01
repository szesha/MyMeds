(function(root){
class ValidationResult { constructor(ok,message=''){this.ok=ok;this.message=message;} isOk(){return this.ok;} getMessage(){return this.message;} }
class Medicine {
 constructor(id,name,reminderTime){Object.assign(this,{id,name,reminderTime});}
 getId(){return this.id;} getName(){return this.name;} getReminderTime(){return this.reminderTime;}
 isValid(){
  if (!this.name || !this.name.trim()) return false; // B1
  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(this.reminderTime)) return false; // B2
  return true; // B3
 }
}
class RecordStore {
 constructor(storage){this.storage=storage;}
 loadAll(collection){return JSON.parse(this.storage.getItem('mymeds:'+collection)||'[]');}
 replace(collection,records){this.storage.setItem('mymeds:'+collection,JSON.stringify(records));}
 save(collection,record){const rows=this.loadAll(collection);const i=rows.findIndex(r=>r.id===record.id);if(i<0)rows.push(record);else rows[i]=record;this.replace(collection,rows);}
 remove(collection,id){this.replace(collection,this.loadAll(collection).filter(r=>r.id!==id));}
}
const id=()=>globalThis.crypto.randomUUID();
class MedicineService {
 constructor(store){this.store=store;}
 addMedicine(name,time){return this.editMedicine(id(),name,time);}
 editMedicine(key,name,time){const med=new Medicine(key,name.trim(),time);if(!med.isValid())return new ValidationResult(false,'Enter a medicine name and a valid time.');this.store.save('medicines',med);return new ValidationResult(true);}
 listMedicines(){return this.store.loadAll('medicines');}
 deleteMedicine(key){this.store.remove('medicines',key);}
}
function dayKey(d=new Date()){return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;}
class DoseService {
 constructor(store){this.store=store;}
 list(now=new Date()){const day=dayKey(now),time=now.toTimeString().slice(0,5),marks=this.store.loadAll('taken');return this.store.loadAll('medicines').map(m=>({...m,status:marks.some(r=>r.id===day+':'+m.id)?'Taken':m.reminderTime<=time?'Due':'Upcoming'})).sort((a,b)=>a.reminderTime.localeCompare(b.reminderTime));}
 markTaken(key,now=new Date()){this.store.save('taken',{id:dayKey(now)+':'+key});}
 undo(key,now=new Date()){this.store.remove('taken',dayKey(now)+':'+key);}
}
class AppointmentService {
 constructor(store){this.store=store;}
 save(name,date,time,key=id(),now=new Date()){const dt=new Date(date+'T'+time);if(!name.trim()||!date||!time||!Number.isFinite(+dt)||dt<=now)return new ValidationResult(false,'Enter a doctor name and a future date and time.');this.store.save('appointments',{id:key,name:name.trim(),date,time});return new ValidationResult(true);}
 list(now=new Date()){return this.store.loadAll('appointments').filter(a=>new Date(a.date+'T'+a.time)>=now).sort((a,b)=>(a.date+a.time).localeCompare(b.date+b.time));}
 upcoming(now=new Date()){const end=new Date(now);end.setDate(end.getDate()+7);return this.list(now).filter(a=>a.date<dayKey(end));}
}
const api={Medicine,MedicineService,RecordStore,ValidationResult,DoseService,AppointmentService,dayKey};if(typeof module!=='undefined')module.exports=api;else Object.assign(root,api);
})(globalThis);
