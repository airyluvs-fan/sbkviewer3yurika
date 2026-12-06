const DB='sbk-viewer-pwa-v1';let pending;
export function db(){if(!pending)pending=new Promise((ok,no)=>{const r=indexedDB.open(DB,1);r.onupgradeneeded=()=>{for(const n of ['books','state'])r.result.createObjectStore(n)};r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});return pending}
export async function get(store,key){let d=await db();return new Promise((ok,no)=>{let r=d.transaction(store).objectStore(store).get(key);r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)})}
export async function keys(store){let d=await db();return new Promise((ok,no)=>{let r=d.transaction(store).objectStore(store).getAllKeys();r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)})}
export async function write(store,key,value){let d=await db();return new Promise((ok,no)=>{let tx=d.transaction(store,'readwrite');tx.oncomplete=()=>ok();tx.onabort=tx.onerror=()=>no(tx.error||Error('保存失敗'));if(value===undefined)tx.objectStore(store).delete(key);else tx.objectStore(store).put(value,key)})}
