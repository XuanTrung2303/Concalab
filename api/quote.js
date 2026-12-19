import {db,body,limited,notify,PHONE} from './_lib.js'
// phương thức liên hệ: facebook/instagram chỉ nhận link, email chỉ nhận email, zalo/phone chỉ nhận số điện thoại
const LABEL={facebook:'Facebook',instagram:'Instagram',email:'Email',zalo:'Zalo',phone:'Gọi trực tiếp'}
const HOSTS={facebook:['facebook.com','fb.com','fb.me','m.me','messenger.com'],instagram:['instagram.com','instagr.am']}
function checkContact(method,raw){
  const v=String(raw==null?'':raw).trim()
  if(!LABEL[method])return {error:'Vui lòng chọn phương thức liên hệ'}
  if(!v)return {error:'Vui lòng điền thông tin liên hệ'}
  if(method==='zalo'||method==='phone'){const p=v.replace(/[\s.\-]/g,'');return PHONE.test(p)?{value:p}:{error:'Số điện thoại không hợp lệ'}}
  if(method==='email')return v.length<=120&&/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)?{value:v}:{error:'Email không hợp lệ'}
  try{   // facebook, instagram: phải là link của đúng mạng xã hội đó
    const u=new URL(/^[a-z][a-z0-9+.-]*:\/\//i.test(v)?v:'https://'+v)
    const h=u.hostname.toLowerCase().replace(/^www\./,'')
    if(!/^https?:$/.test(u.protocol)||v.length>300||!HOSTS[method].some(d=>h===d||h.endsWith('.'+d)))throw 0
    return {value:u.href}
  }catch{return {error:'Link '+LABEL[method]+' không hợp lệ'}}
}
const MATS=['PLA','PETG','ABS / ASA','TPU','Chưa biết, cần tư vấn']
const EXT=['stl','obj','3mf','jpg','jpeg','png'],MAX=50*1024*1024
export default async function handler(req,res){
  if(req.method!=='POST')return res.status(405).json({error:'Method not allowed'})
  const b=body(req)
  if(b.hp)return res.json({ok:true})
  if(limited(req))return res.status(429).json({error:'Bạn gửi quá nhanh, vui lòng thử lại sau'})
  const name=String(b.name||'').trim().slice(0,100),desc=String(b.description||'').trim().slice(0,2000),q=Number(b.quantity)
  const method=b.contact_method||'phone',cc=checkContact(method,b.contact_method?b.contact_value:b.phone)   // bản trang cũ chỉ gửi số điện thoại thì vẫn nhận
  if(cc.error)return res.status(400).json({error:cc.error})
  const phone=(method==='zalo'||method==='phone')?cc.value:null
  if(!name||!desc||!Number.isInteger(q)||q<1||q>100000||!MATS.includes(b.material))return res.status(400).json({error:'Thông tin chưa hợp lệ'})
  let path=null
  if(b.file_name){
    const ext=String(b.file_name).split('.').pop().toLowerCase()
    if(!EXT.includes(ext))return res.status(400).json({error:'Chỉ nhận file .stl, .obj, .3mf, .jpg, .png'})
    if(!(b.file_size>0)||b.file_size>MAX)return res.status(400).json({error:'File tối đa 50 MB'})
    path=`quotes/${Date.now()}-${Math.random().toString(36).slice(2,8)}.${ext}`
  }
  const s=db()
  const rec={customer_name:name,phone,contact_method:method,contact_value:cc.value,has_file:!!path,file_path:path,material:b.material,quantity:q,description:desc}
  let {data:row,error}=await s.from('quote_requests').insert(rec).select('id').single()
  if(error){   // chưa chạy file SQL 022: lưu theo kiểu cũ (thông tin liên hệ nằm trong cột phone và đầu mô tả) để khách vẫn gửi được
    const {contact_method,contact_value,...old}=rec
    ;({data:row,error}=await s.from('quote_requests').insert({...old,phone:cc.value,description:'[Liên hệ '+LABEL[method]+': '+cc.value+']\n'+desc}).select('id').single())
  }
  if(error)return res.status(500).json({error:'Không gửi được yêu cầu'})
  let upload=null
  if(path){
    const {data,error:e2}=await s.storage.from('models').createSignedUploadUrl(path)   // bucket riêng tư, khách chỉ ghi được đúng 1 file này
    if(e2){await s.from('quote_requests').delete().eq('id',row.id);return res.status(500).json({error:'Không tạo được liên kết tải file'})}
    upload={url:data.signedUrl}
  }
  await notify([
    '📐 Bạn có đơn hàng theo yêu cầu mới',
    `Tên KH: ${name}`,
    `Liên hệ (${LABEL[method]}): ${cc.value}`,
    `Vật liệu: ${b.material}`,
    `Số lượng: x${q}`,
    path?'📎 Có file đính kèm':null,   // không có file thì không hiện dòng này
    `Mô tả: ${desc}`
  ].filter(Boolean).join('\n'))
  res.json({ok:true,upload})
}