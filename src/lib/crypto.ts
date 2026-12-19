// Client-side encryption helpers. The passphrase never leaves this browser.
const enc = new TextEncoder();
export async function deriveVaultKey(passphrase:string,salt:Uint8Array){
 const material=await crypto.subtle.importKey('raw',enc.encode(passphrase),'PBKDF2',false,['deriveKey']);
 return crypto.subtle.deriveKey({name:'PBKDF2',salt,iterations:600000,hash:'SHA-256'},material,{name:'AES-GCM',length:256},false,['encrypt','decrypt']);
}
export async function encryptText(plainText:string,key:CryptoKey){
 const iv=crypto.getRandomValues(new Uint8Array(12));
 const ciphertext=await crypto.subtle.encrypt({name:'AES-GCM',iv},key,enc.encode(plainText));
 return {iv:Array.from(iv),ciphertext:Array.from(new Uint8Array(ciphertext))};
}
export async function decryptText(payload:{iv:number[];ciphertext:number[]},key:CryptoKey){
 const plain=await crypto.subtle.decrypt({name:'AES-GCM',iv:new Uint8Array(payload.iv)},key,new Uint8Array(payload.ciphertext));
 return new TextDecoder().decode(plain);
}
