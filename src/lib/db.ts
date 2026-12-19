import { openDB } from 'idb';
export type Note = { id:string; title:string; body:string; updatedAt:number; pinned:boolean };
export type Task = { id:string; text:string; done:boolean; createdAt:number };
const db = openDB('vaultnote-local',1,{upgrade(db){db.createObjectStore('notes',{keyPath:'id'});db.createObjectStore('tasks',{keyPath:'id'});}});
export async function allNotes():Promise<Note[]>{return (await db).getAll('notes');}
export async function saveNote(note:Note){return (await db).put('notes',note);}
export async function removeNote(id:string){return (await db).delete('notes',id);}
export async function allTasks():Promise<Task[]>{return (await db).getAll('tasks');}
export async function saveTask(task:Task){return (await db).put('tasks',task);}
export async function removeTask(id:string){return (await db).delete('tasks',id);}
