import { cached,update } from './shared.mjs';
export default async () => {
  try {
    let data=await cached();let stale=false;
    if(!data || Date.now()-Date.parse(data.updatedAt)>30*60*1000){
      try {data=await update()} catch(e){if(!data)throw e;stale=true;console.error('Refresh failed, using stale cache:',e.message)}
    }
    return Response.json({ok:true,...data,stale},{headers:{'Cache-Control':'public,max-age=60'}});
  }catch(e){console.error(e);return Response.json({ok:false,error:e.message},{status:503,headers:{'Cache-Control':'no-store'}})}
}
