import { update } from './shared.mjs';
export default async () => {
  try {const result=await update();console.log('Updated',result.videos.length,'Wren Evans videos');return new Response('ok')} 
  catch(e){console.error('Scheduled refresh failed',e);return new Response('error',{status:500})}
}
