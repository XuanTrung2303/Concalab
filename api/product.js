import {db,body,limited} from './_lib.js'
const UUID=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i
export default async function handler(req,res){
  // POST: ghi nhận 1 lượt xem sản phẩm (trang chủ gọi khi khách mở chi tiết, mỗi sản phẩm tối đa 1 lần cho mỗi phiên truy cập)
  if(req.method==='POST'){
    const id=String((body(req)||{}).id||'')
    if(!UUID.test(id))return res.status(400).json({error:'Sản phẩm không hợp lệ'})
    if(/bot|crawl|spider|slurp|headless|preview|facebookexternalhit/i.test(String(req.headers['user-agent']||'')))return res.json({ok:true})   // bỏ qua công cụ quét web
    if(limited(req,40,600000,'trk'))return res.json({ok:true})        // quá nhiều lượt từ một địa chỉ: lặng lẽ bỏ qua, tránh bị làm giả lượt xem
    try{await db().rpc('track_click',{pid:id})}catch{}
    return res.json({ok:true})
  }
  // GET: mô tả chi tiết của 1 sản phẩm, chỉ tải khi khách bấm "Xem mô tả"
  const id=String((req.query&&req.query.id)||'')
  const {data}=await db().from('products').select('content_html').eq('id',id).eq('is_active',true).maybeSingle()
  res.setHeader('Cache-Control','s-maxage=60, stale-while-revalidate=86400')
  res.json({content_html:(data&&data.content_html)||''})
}