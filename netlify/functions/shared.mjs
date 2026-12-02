import { getStore } from '@netlify/blobs';

// Thêm ID video tại đây, một video chỉ tính một lần.
export const VIDEOS = [
  ['zepHPnUDROE','TỪNG QUEN'],['3K6PRfAp6O4','CỨU LẤY ÂM NHẠC'],['faSVTByG0LQ','THÍCH EM HƠI NHIỀU'],
  ['ZQsXySoECfo','IDNAT'],['8-bKjcADU18','MVP'],['Rb3hfEPyJxQ','SECRET'],
  ['wnwwK_FCWAM','5 THÁNG'],['naJuM53JNYQ','BỨC TRANH THÁNG SÁU'],['D_iw2ttWV3E','YEU']
];
const STORE='wren-youtube-stats';
const KEY='current';
export async function cached(){ return await getStore(STORE).get(KEY,{type:'json',consistency:'strong'}); }
export async function update(){
  const key=process.env.YOUTUBE_API_KEY;
  if(!key) throw new Error('Chưa cấu hình YOUTUBE_API_KEY trên Netlify');
  const ids=VIDEOS.map(x=>x[0]);
  const url=new URL('https://www.googleapis.com/youtube/v3/videos');
  url.searchParams.set('part','statistics');url.searchParams.set('id',ids.join(','));url.searchParams.set('key',key);
  const res=await fetch(url,{signal:AbortSignal.timeout(12000)});
  const body=await res.json();
  if(!res.ok) throw new Error('YouTube API: '+(body.error?.message||res.status));
  const map=new Map((body.items||[]).map(i=>[i.id,i.statistics]));
  const videos=VIDEOS.map(([id,name])=>{
    const s=map.get(id);return {id,name,views:s?.viewCount===undefined?null:Number(s.viewCount),likes:s?.likeCount===undefined?null:Number(s.likeCount)};
  });
  if(!videos.some(v=>Number.isFinite(v.views)))throw new Error('YouTube không trả view cho video nào; kiểm tra ID và quyền truy cập');
  const prev=await cached().catch(()=>null);
  const updatedAt=new Date().toISOString();
  const total=videos.reduce((sum,v)=>sum+(Number.isFinite(v.views)?v.views:0),0);
  const history=[...(Array.isArray(prev?.history)?prev.history:[]),{t:updatedAt,total}].slice(-240);
  const data={updatedAt,videos,history};
  await getStore(STORE).setJSON(KEY,data);
  return data;
}
