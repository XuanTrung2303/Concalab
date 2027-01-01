<template>
<div class="stage">
<div class="top">
  <div class="brand"><span class="lg mk" role="img" aria-label="Logo Con Cá Lab"><i class="n"></i><i class="c"></i></span><span>Con Cá <b>Lab</b></span></div>
  <div class="tr">
   <nav><a class="h" href="#shop">Sản phẩm</a><a class="h" href="#custom">In theo yêu cầu</a><a class="h" href="#quy-trinh">Quy trình</a><a href="#lien-he">Liên hệ</a></nav>
   <button id="tg" @click="toggleTheme" aria-label="Chuyển chế độ sáng / tối" title="Chuyển chế độ sáng / tối">
    <svg class="moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>
    <svg class="sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>
   </button>
  </div>
 </div>

 
<div class="hero">
  <div class="blob">
   <div class="copy">
    <span class="eyebrow">IN 3D · TỪNG LỚP MỘT</span>
    <h1>In 3D<br>theo ý bạn</h1>
    <p>Sản phẩm làm sẵn và nhận in theo yêu cầu, từ 1 chiếc đến hàng loạt.</p>
    <div class="cta"><a class="btn w" href="#shop">Mua sản phẩm có sẵn</a><a class="btn g" href="#custom">In theo yêu cầu</a></div>
    <div class="stats"><div><b>0,1mm</b>độ mịn lớp in</div><div><b>24h</b>báo giá nhanh</div><div><b>4</b>loại vật liệu</div></div>
   </div>
   <div class="plantwrap">
    <svg viewBox="0 0 160 320" aria-hidden="true">
     <g fill="#4f9d5f"><path d="M80 150C66 100 66 55 80 8C94 55 94 100 80 150Z"/><path fill="#5fb06e" d="M80 150C66 100 66 55 80 8C94 55 94 100 80 150Z" transform="rotate(-24 80 150)"/><path fill="#3f8a52" d="M80 150C66 100 66 55 80 8C94 55 94 100 80 150Z" transform="rotate(26 80 150)"/><path fill="#5fb06e" d="M80 150C66 110 66 70 80 30C94 70 94 110 80 150Z" transform="rotate(-48 80 150)"/><path fill="#4f9d5f" d="M80 150C66 110 66 70 80 30C94 70 94 110 80 150Z" transform="rotate(50 80 150)"/></g>
     <g stroke="#b9855a" stroke-width="6" stroke-linecap="round"><path d="M52 230L36 310M108 230L124 310M80 232V312"/></g>
     <rect x="38" y="138" width="84" height="94" rx="16" fill="#f6f3ec"/>
     <path d="M40 160H120M40 180H120M40 200H120M40 220H120" stroke="#ddd6c8" stroke-width="2"/>
    </svg>
   </div>
  </div>
 </div>

 
 <div class="sec" id="shop">
  <div class="shophead">
   <div><h2>Sản phẩm có sẵn</h2><p class="sub">Bấm vào ảnh để xem chi tiết, chọn màu và đặt mua. Giao nhanh, không cần chờ in.</p></div>
   <div class="chipbar">
    <button class="cnav" :disabled="!cl" @click="chipMove(-1)" aria-label="Danh mục trước"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg></button>
    <div class="chipcol">
     <div class="chipwin" ref="chipWinEl" @scroll.passive="chipThumb" @mousedown="cDown"><div class="chips"><button v-for="c in cats" :key="c" :class="{on:c==cat}" @click="chipPick(c)">{{c}}</button></div></div>
     <div class="ctrack" v-if="thumb.w<99" aria-hidden="true"><i class="cthumb" :style="{width:thumb.w+'%',left:thumb.l+'%'}"></i></div>
    </div>
    <button class="cnav" :disabled="!cr" @click="chipMove(1)" aria-label="Danh mục sau"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></button>
   </div>
  </div>
  <p v-if="loading" class="empty">Đang tải sản phẩm…</p>
  <p v-else-if="loadErr" class="empty">{{loadErr}}</p>
  <div class="pgrid" @touchstart.passive="ts" @touchend.passive="te">
   <article class="pc" :class="{oos:oos(x)}" v-for="x in paged" :key="x.id">
    <button class="pimg" @click="openP(x)" :aria-label="'Xem '+x.name"><span class="badge" v-if="x.badge||oos(x)">{{oos(x)?'Hết hàng':x.badge}}</span><span class="view">Xem chi tiết</span><span style="display:contents" v-html="pic(x,0)"></span></button>
    <div class="pb"><h3>{{x.name}}</h3><div class="crate" v-if="x.rating_count>0"><span class="stars sm" :style="{'--p':(x.rating_avg/5*100)+'%'}"></span><b>{{Number(x.rating_avg).toFixed(1)}}</b><small>({{x.rating_count}})</small></div><p class="d">{{x.description}}</p>
     <div class="sw"><i v-for="c in x.colors" :key="c.name" :style="{background:c.hex}" :title="c.name"></i></div>
     <div class="pf"><div class="price">{{x.price_contact?'Liên hệ':vnd(x.price_vnd)}}</div><button v-if="x.price_contact" class="btn s" @click="openP(x)">Liên hệ</button><button v-else class="btn s" @click="addTo(x,0,1)">Thêm giỏ</button></div>
    </div>
   </article>
  </div>
  <nav class="pgn" v-if="pageCount>1" aria-label="Phân trang sản phẩm">
   <button :disabled="page<=1" @click="goPage(page-1)" aria-label="Trang trước"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg></button>
   <template v-for="(n,i) in pageItems" :key="i"><span v-if="n==='…'" class="pgd" aria-hidden="true">…</span><button v-else :class="{on:n==page}" :aria-current="n==page?'page':null" @click="goPage(n)">{{n}}</button></template>
   <button :disabled="page>=pageCount" @click="goPage(page+1)" aria-label="Trang sau"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></button>
  </nav>
 </div>

 <div class="sec two" id="custom">
  <div>
   <h2>In theo yêu cầu</h2>
   <p class="sub">Có sẵn file 3D (STL, OBJ, 3MF) hay mới chỉ có ý tưởng đều được.</p>
   <div class="mats">
    <div class="mat"><b>PLA</b><span>Dễ in, nhiều màu, hợp mô hình</span></div>
    <div class="mat"><b>PETG</b><span>Bền, chịu nước</span></div>
    <div class="mat"><b>ABS / ASA</b><span>Chịu nhiệt, chi tiết kỹ thuật</span></div>
    <div class="mat"><b>TPU</b><span>Dẻo, ốp lưng, gioăng</span></div>
   </div>
   <ul class="perks"><li>Báo giá trong ngày</li><li>Hỗ trợ thiết kế nếu chưa có file</li><li>Mài, sơn, hoàn thiện theo yêu cầu</li><li>Nhận cả đơn lẻ và đơn số lượng lớn</li></ul>
  </div>
  <form @submit.prevent="submitQuote">
   <input class="hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">
   <div class="f2"><label>Họ tên<input name="n" required autocomplete="name"></label><label>Phương thức liên hệ<select v-model="qc.method" required><option value="" disabled>Chọn phương thức…</option><option v-for="(m,k) in CM" :key="k" :value="k">{{m.label}}</option></select></label></div>
   <label v-if="qc.method">{{CM[qc.method].field}}<input v-model="qc.value" :type="CM[qc.method].type" :inputmode="CM[qc.method].mode" :placeholder="CM[qc.method].ph" :maxlength="CM[qc.method].max" required autocomplete="off" @input="qcInput"></label>
   <div class="f2"><label>Bạn đã có file 3D chưa?<select name="h"><option>Đã có file (sẽ gửi kèm)</option><option>Chưa có, cần thiết kế giúp</option></select></label>
   <label>Vật liệu<select name="m"><option>PLA</option><option>PETG</option><option>ABS / ASA</option><option>TPU</option><option>Chưa biết, cần tư vấn</option></select></label></div>
   <label>Số lượng<input name="q" type="number" min="1" value="1"></label>
   <label>File 3D hoặc ảnh (không bắt buộc · .stl, .obj, .3mf, .jpg, .png · tối đa 50 MB)<input name="f" type="file" accept=".stl,.obj,.3mf,.jpg,.jpeg,.png"></label>
   <label>Mô tả (kích thước, màu sắc, mục đích)<textarea name="d" rows="3" required></textarea></label>
   <button class="btn" type="submit" :disabled="busy">Gửi yêu cầu báo giá</button>
   <p class="res" role="status">{{quoteMsg}}</p>
  </form>
 </div>
<div class="sec" id="quy-trinh">
  <h2>Quy trình</h2><p class="sub">4 bước từ ý tưởng đến tay bạn.</p>
  <div class="steps">
   <div class="step"><i>1</i><h3>Gửi yêu cầu</h3><p>Gửi file hoặc mô tả ý tưởng.</p></div>
   <div class="step"><i>2</i><h3>Báo giá</h3><p>Giá và thời gian in rõ ràng.</p></div>
   <div class="step"><i>3</i><h3>In & hoàn thiện</h3><p>In, gỡ support, mài, sơn nếu cần.</p></div>
   <div class="step"><i>4</i><h3>Giao hàng</h3><p>Đóng gói kỹ, gửi toàn quốc.</p></div>
  </div>
 </div>

 <div class="band"><div><h2>Có ý tưởng rồi?</h2><p>Gửi cho Con Cá Lab, biến nó thành sản phẩm thật.</p></div><a class="btn w" href="#custom">Báo giá ngay</a></div>
 <div class="ct" id="lien-he"><span class="lg fl" role="img" aria-label="Con Cá Lab"><i class="n"></i><i class="c"></i></span>Zalo 09xx xxx xxx · hello@concalab.vn · Hội An, Đà Nẵng<br>© 2026 · In 3D từng lớp, làm nên ý tưởng</div>
</div>

<dialog ref="pd" class="pdd" aria-label="Chi tiết sản phẩm" @click.self="pd.close()">
 <button class="x" @click="pd.close()" aria-label="Đóng"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
 <div class="md" v-if="cur">
  <div class="mleft">
   <div class="mimg" :style="{background:'linear-gradient(135deg,'+BG[0]+','+BG[1]+')'}" @touchstart.passive="gts" @touchend.passive="gte">
    <span class="mmain" v-html="mainHtml"></span>
    <template v-if="gal.length>1"><button type="button" class="gnav gprev" @click="gGo(gIdx-1)" aria-label="Ảnh trước"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg></button><button type="button" class="gnav gnext" @click="gGo(gIdx+1)" aria-label="Ảnh sau"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></button><span class="gcount">{{gIdx+1}}/{{gal.length}}</span></template>
   </div>
   <div class="mthumbs" ref="thumbsEl" v-if="gal.length>1"><button type="button" v-for="(u,i) in gal" :key="u+i" :class="{on:i==gIdx}" @click="gGo(i)" :aria-label="'Xem ảnh '+(i+1)"><img :src="u" alt="" loading="lazy" decoding="async"></button></div>
  </div>
  <div class="minfo">
   <span class="tag">{{cur.p.category}}</span><h3>{{cur.p.name}}</h3>
   <button type="button" class="mrate" @click="openRList"><span class="stars sm" :style="{'--p':((cur.p.rating_avg||0)/5*100)+'%'}"></span><b v-if="cur.p.rating_count">{{Number(cur.p.rating_avg).toFixed(1)}}</b><span>{{cur.p.rating_count?cur.p.rating_count+' đánh giá':'Chưa có đánh giá'}}</span></button><p>{{cur.p.description}}</p>
   <div class="specs"><div>Kích thước<b>{{cur.p.size_mm}} mm</b></div><div>Vật liệu<b>{{cur.p.material}}</b></div></div>
   <button v-if="cur.p.has_content" type="button" class="btn s o descbtn" @click="openDesc">Xem mô tả sản phẩm</button>
   <div class="lbl">Màu sắc: {{cur.p.colors[cur.ci].name}}</div>
   <div class="cols"><button v-for="(c,j) in cur.p.colors" :key="c.name" :class="{on:j==cur.ci}" @click="cur.ci=j;cur.gi=0"><i :style="{background:c.hex}"></i>{{c.name}}</button></div>
   <div class="lbl" v-if="!cur.p.price_contact">Số lượng</div>
   <div class="qty" v-if="!cur.p.price_contact"><button :disabled="cur.q<=1" @click="cur.q=Math.max(1,cur.q-1)" aria-label="Giảm"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M5 12h14"/></svg></button><span>{{cur.q}}</span><button :disabled="cur.q>=99" @click="cur.q=Math.min(99,cur.q+1)" aria-label="Tăng"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></button></div>
   <p v-if="oos(cur.p)" class="res">Sản phẩm này đã hết hàng, vui lòng chọn sản phẩm khác</p>
   <div class="buy" :class="{dim:oos(cur.p)}"><div class="mprice">{{cur.p.price_contact?'Giá liên hệ':vnd(cur.p.price_vnd*cur.q)}}</div>
    <div class="mact" v-if="!cur.p.price_contact"><button class="btn o" @click="addTo(cur.p,cur.ci,cur.q,'Đã thêm vào giỏ')&&pd.close()">Thêm vào giỏ</button><button class="btn c" @click="addTo(cur.p,cur.ci,cur.q,'')&&(pd.close(),openCart())">Mua ngay</button></div>
    <div class="mact" v-else><a class="btn o" :href="FB_URL||'#'" target="_blank" rel="noopener noreferrer" @click="needLink($event,FB_URL)">Liên hệ fanpage</a><a class="btn c" :href="ZALO_URL||'#'" target="_blank" rel="noopener noreferrer" @click="needLink($event,ZALO_URL)">Liên hệ Zalo</a></div></div>
   <div class="mrev"><button type="button" class="btn o" @click="openRForm"><svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z"/></svg> Đánh giá sản phẩm</button><button type="button" class="btn o" @click="openRList">Xem đánh giá<span v-if="cur.p.rating_count"> ({{cur.p.rating_count}})</span></button></div>
  </div>
 </div>
</dialog>

<dialog ref="dd" class="descd" aria-label="Mô tả sản phẩm" @click.self="dd.close()">
 <button class="x" @click="dd.close()" aria-label="Đóng"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
 <div class="cd"><h3>{{descTitle}}</h3><div class="rich full" v-html="descHtml"></div></div>
</dialog>

<dialog ref="rf" class="rfd" aria-label="Đánh giá sản phẩm" @click.self="rf.close()"><button class="x" @click="rf.close()" aria-label="Đóng"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
 <form class="cd" @submit.prevent="rSubmit">
  <h3>Đánh giá sản phẩm</h3>
  <p class="sub" style="margin:0;text-align:left">{{cur&&cur.p.name}}</p>
  <div class="pickrow"><div class="pickwrap"><span class="stars big" :style="{'--p':(shownR/5*100)+'%'}"></span><div class="pickzones" @mouseleave="rHover=0"><button type="button" v-for="k in 10" :key="k" @mouseenter="rHover=k/2" @click="rForm.rating=Math.max(1,k/2)" :aria-label="'Chọn '+(k/2)+' sao'"></button></div></div><b class="rnum">{{shownR?shownR.toFixed(1)+' sao':'Chọn số sao'}}</b></div>
  <label>Tên của bạn<input v-model="rForm.name" maxlength="60" required autocomplete="name"></label>
  <label>Nội dung đánh giá<textarea v-model="rForm.content" rows="4" maxlength="1500" required placeholder="Chia sẻ cảm nhận của bạn về sản phẩm…"></textarea></label>
  <input class="hp" v-model="rForm.hp" tabindex="-1" autocomplete="off" aria-hidden="true" name="website">
  <div class="rimgbar"><label class="btn s o up">+ Thêm ảnh<input type="file" accept="image/*" multiple style="display:none" @change="rPick"></label><small>Tối đa 5 ảnh</small></div>
  <div class="rthumbs" v-if="rForm.images.length||rUp"><div class="rth" v-for="(u,i) in rForm.images" :key="u"><img :src="u" alt=""><button type="button" @click="rForm.images.splice(i,1)" aria-label="Xóa ảnh">×</button></div><span v-if="rUp" class="spin"></span></div>
  <p class="res" v-if="rErr">{{rErr}}</p>
  <button class="btn c" type="submit" :disabled="rBusy||rUp>0">{{rBusy?'Đang gửi…':'Gửi đánh giá'}}</button>
 </form></dialog>

<dialog ref="rl" class="rld" aria-label="Đánh giá của khách hàng" @click.self="rl.close()"><button class="x" @click="rl.close()" aria-label="Đóng"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
 <div class="cd">
  <h3>Đánh giá của khách hàng</h3>
  <p class="sub" style="margin:0;text-align:left">{{cur&&cur.p.name}}</p>
  <div class="rsum" v-if="rList.count"><b class="rbig">{{Number(rList.avg).toFixed(1)}}</b><div><span class="stars" :style="{'--p':(rList.avg/5*100)+'%'}"></span><small>{{rList.count}} đánh giá</small></div></div>
  <p class="empty" v-if="rList.loading&&!rList.rows.length">Đang tải đánh giá…</p>
  <p class="empty" v-else-if="!rList.rows.length">Chưa có đánh giá nào. Hãy là người đầu tiên đánh giá sản phẩm này!</p>
  <div class="ritem" v-for="r in rList.rows" :key="r.id">
   <div class="rhead"><b>{{r.customer_name}}</b><small>{{dmy(r.created_at)}}</small></div>
   <div class="rrow"><span class="stars sm" :style="{'--p':(r.rating/5*100)+'%'}"></span><b>{{Number(r.rating).toFixed(1)}}</b></div>
   <p class="rtxt">{{r.content}}</p>
   <div class="rthumbs" v-if="r.images&&r.images.length"><button type="button" class="rth" v-for="(u,i) in r.images" :key="u" @click="openIv(r.images,i)" :aria-label="'Xem ảnh '+(i+1)"><img :src="u" alt="" loading="lazy" decoding="async"></button></div>
  </div>
  <button v-if="rList.rows.length<rList.total" type="button" class="btn o" :disabled="rList.loading" @click="loadReviews(rList.page+1)">{{rList.loading?'Đang tải…':'Xem thêm đánh giá'}}</button>
  <button type="button" class="btn c" @click="rl.close();openRForm()">Viết đánh giá</button>
 </div></dialog>

<dialog ref="iv" class="ivd" aria-label="Xem ảnh" @click.self="iv.close()"><button class="x" @click="iv.close()" aria-label="Đóng"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
 <div class="ivbox" v-if="ivList.length" @touchstart.passive="ivts" @touchend.passive="ivte"><img class="ivimg" :src="ivList[ivI]" alt="">
  <template v-if="ivList.length>1"><button type="button" class="ivnav ivp" @click="ivGo(-1)" aria-label="Ảnh trước"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg></button><button type="button" class="ivnav ivn" @click="ivGo(1)" aria-label="Ảnh sau"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></button><span class="ivc">{{ivI+1}} / {{ivList.length}}</span></template></div></dialog>

<dialog ref="cd" aria-label="Giỏ hàng" @click.self="cd.close()">
 <button class="x" @click="cd.close()" aria-label="Đóng"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
 <div class="cd">
  <template v-if="done">
   <h3>Đặt hàng thành công 🎉</h3>
   <p class="sub" style="margin:0">Mã đơn của bạn: <b>{{done.code}}</b>. {{done.auto?'Đã xác nhận thanh toán của bạn. Shop sẽ liên hệ giao hàng sớm nhất.':'Cảm ơn bạn! Shop sẽ kiểm tra thanh toán và liên hệ giao hàng sớm nhất.'}}</p>
   <div class="sum"><span>Đã thanh toán</span><span>{{vnd(done.total_vnd)}}</span></div>
   <button class="btn c" @click="done=null;cd.close()">Xong</button>
  </template>
  <template v-else-if="pay">
   <h3>Quét mã để thanh toán</h3>
   <p class="sub" style="margin:0">Mã đơn: <b>{{pay.code}}</b>. Quét mã QR bằng app ngân hàng, số tiền và nội dung đã được điền sẵn. Bạn có thể đóng giỏ hàng, sản phẩm vẫn được giữ lại.</p>
   <img class="qr" :src="pay.qr_url" alt="Mã QR thanh toán" width="320" height="320">
   <div class="sum"><span>Cần thanh toán</span><span>{{vnd(pay.total_vnd)}}</span></div>
   <p class="shipnote" style="text-align:center;margin:0">Tiền hàng {{vnd(pay.items_total)}} + phí vận chuyển {{pay.shipping_fee_vnd?vnd(pay.shipping_fee_vnd):'miễn phí'}}</p>
   <p class="res" style="text-align:center">Nội dung chuyển khoản: thanh toan don hang #{{pay.code}}</p>
   <p class="wait" v-if="(pay.auto||pay.waiting)&&!pay.underpaid&&!pay.cancelled"><span class="spin"></span><span>{{pay.waiting?'Đã ghi nhận! Shop đang kiểm tra khoản chuyển và sẽ xác nhận trong ít phút. Trang này tự cập nhật, bạn không cần bấm gì thêm.':'Đang chờ thanh toán… Hệ thống tự động xác nhận ngay khi nhận được tiền, bạn không cần bấm gì thêm.'}}</span></p>
   <p class="res" v-if="pay.cancelled">Đơn hàng này đã bị hủy. Vui lòng liên hệ shop qua Zalo {{ZALO}} để được hỗ trợ.</p>
   <p class="res" v-if="pay.underpaid">Shop đã nhận được khoản chuyển nhưng chưa đủ số tiền. Vui lòng liên hệ shop qua Zalo {{ZALO}} để được hỗ trợ.</p>
   <p class="res" v-if="orderErr">{{orderErr}}</p>
   <button v-if="!pay.auto&&!pay.waiting" class="btn c" :disabled="busy" @click="confirmOrder">{{busy?'Đang xác nhận…':'Tôi đã chuyển khoản xong'}}</button>
   <button v-if="!pay.waiting" class="btn o" :disabled="busy" @click="pay=null">← Quay lại giỏ hàng</button>
   <button v-else class="btn o" @click="pay.cancelled?(pay=null):cd.close()">Đóng</button>
  </template>
  <template v-else-if="!lines.length">
   <h3>Giỏ hàng</h3><div class="empty">Giỏ hàng đang trống.<br><br><button class="btn c" @click="cd.close();goShop()">Xem sản phẩm</button></div>
  </template>
  <template v-else>
   <h3>Giỏ hàng</h3>
   <div style="display:grid;gap:10px">
    <div class="ci" v-for="(o,k) in lines" :key="o.id+o.ci">
     <div class="t" v-html="pic(o.p,o.ci)"></div>
     <div><b>{{o.p.name}}</b><small>{{o.p.colors[o.ci].name}} · {{vnd(o.p.price_vnd)}}<template v-if="oos(o.p)"> · <b style="color:#ef4444">Hết hàng</b></template></small>
      <div class="qty"><button :disabled="o.q<=1" @click="chq(o,-1)" aria-label="Giảm"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M5 12h14"/></svg></button><span>{{o.q}}</span><button :disabled="o.q>=99" @click="chq(o,1)" aria-label="Tăng"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></button></div>
      <div class="cswatch" v-if="o.p.colors.length>1"><button v-for="(c,j) in o.p.colors" :key="c.name" type="button" :class="{on:j==o.ci}" :style="{background:c.hex}" :title="c.name" :aria-label="'Đổi sang màu '+c.name" @click="setColor(o,j)"></button></div></div>
     <div class="rt">{{vnd(o.p.price_vnd*o.q)}}<button @click="rm(o)">Xóa</button></div>
    </div>
   </div>
   <div class="sum"><span>Tiền hàng</span><span>{{vnd(total)}}</span></div>
   <form @submit.prevent="submitOrder">
    <input class="hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">
    <div class="f2"><label>Họ tên<input name="n" v-model="fm.n" required autocomplete="name"></label><label>SĐT / Zalo<input name="p" v-model="fm.p" required autocomplete="tel"></label></div>
    <label>Khu vực giao hàng<select name="r" v-model="fm.region"><option value="danang">Đà Nẵng</option><option value="other">Tỉnh / thành phố khác</option></select></label>
    <template v-if="fm.region==='danang'">
     <div class="f2"><label>Số nhà, tên đường<input v-model="fm.street" required autocomplete="address-line1" placeholder="VD: 25 Nguyễn Văn Linh"></label><label>Phường / Xã<input v-model="fm.ward" required autocomplete="address-level2" placeholder="VD: Hòa Thuận Nam"></label></div>
    </template>
    <template v-else>
     <div class="f2"><label>Tỉnh / Thành phố<input v-model="fm.province" required autocomplete="address-level1" placeholder="VD: Huế"></label><label>Số nhà, đường, phường/xã<input v-model="fm.street" required autocomplete="address-line1"></label></div>
    </template>
    <label>Ghi chú (không bắt buộc)<textarea name="g" v-model="fm.g" rows="2"></textarea></label>
    <div class="shipbox">
     <div class="srow"><span>Tiền hàng</span><b>{{vnd(total)}}</b></div>
     <div class="srow"><span>Phí vận chuyển</span><b>{{shipLabel}}</b></div>
     <small class="shipnote">{{shipNote}}</small>
     <div class="srow big"><span>Tổng thanh toán</span><b>{{shipInfo?vnd(grand):'—'}}</b></div>
    </div>
    <button class="btn c" type="submit" :disabled="busy||shipBusy||!shipInfo">{{busy?'Đang gửi…':'Đặt hàng & thanh toán'}}</button>
    <template v-if="orderErr"><p class="res">{{orderErr}}</p><button type="button" class="btn o" @click="copyOrder">Sao chép nội dung đơn để gửi Zalo</button></template>
   </form>
  </template>
 </div>
</dialog>

<div id="toast" :class="{on:toastOn}" role="status">{{toastMsg}}</div>
<div id="pill">
 <a href="#shop"><span class="e">🛍️</span>Shop</a>
 <a href="#custom"><span class="e">✏️</span>Đặt in</a>
 <button class="i" @click="openCart"><span class="e">🧺</span>Giỏ<span id="cc" :class="{z:!count}">{{count}}</span></button>
 <button class="go" @click="openCart" aria-label="Mở giỏ hàng"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button>
</div>
</template>

<script setup>
import {ref,reactive,computed,watch,nextTick,onMounted} from 'vue'
import {art} from './art.js'
import DOMPurify from 'dompurify'
const bust=(()=>{try{return localStorage.getItem('cc-bust')||''}catch{return ''}})()   // admin vừa sửa dữ liệu thì máy này bỏ qua bộ nhớ đệm để thấy ngay
const FB_URL=import.meta.env.VITE_FANPAGE_URL||'',ZALO_URL=import.meta.env.VITE_ZALO_URL||''   // liên kết nút "Liên hệ" cho sản phẩm giá liên hệ
const needLink=(e,u)=>{if(!u){e.preventDefault();toast('Shop chưa cập nhật liên kết liên hệ, vui lòng thử lại sau')}}
const ZALO=(/zalo\.me\/(\d+)/.exec(ZALO_URL)||[])[1]||'09xx xxx xxx',BG=['#d6fbf4','#8fe6f2']
const vnd=n=>n.toLocaleString('vi-VN')+'đ'
const products=ref([]),loading=ref(true),loadErr=ref(''),cat=ref('Tất cả'),cart=ref([]),cur=ref(null),done=ref(null)
const pay=ref(null),fm=reactive({n:'',p:'',g:'',region:'danang',province:'',ward:'',street:''}),busy=ref(false),orderErr=ref(''),quoteMsg=ref(''),pd=ref(null),cd=ref(null),toastMsg=ref(''),toastOn=ref(false)
let tt,lastText=''
const cats=computed(()=>['Tất cả',...new Set([...products.value].sort((a,b)=>(a.sort_order??0)-(b.sort_order??0)).map(p=>p.category))])   // sản phẩm hiện mới nhất trước, còn nút danh mục giữ thứ tự ổn định
// SHUFFLE-BEGIN
const fnv=t=>{let h=2166136261;for(let i=0;i<t.length;i++){h^=t.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}   // băm ổn định: cùng mã sản phẩm + cùng "hạt giống" => cùng vị trí
const seed=(()=>{try{let s=sessionStorage.getItem('cc-seed');if(!s){s=String(Math.random()).slice(2);sessionStorage.setItem('cc-seed',s)}return s}catch{return String(Math.random()).slice(2)}})()   // mỗi lượt truy cập một thứ tự mới
// Thứ tự hiển thị gồm 3 nhóm: 1) sản phẩm được xem nhiều nhất (ưu tiên cao nhất, cả khi có sao), 2) sản phẩm đánh sao, 3) còn lại
const HOT_TOP=4,HOT_MIN=3   // tối đa HOT_TOP sản phẩm, mỗi sản phẩm phải có ít nhất HOT_MIN lượt xem trong 30 ngày gần nhất
const hotOf=list=>new Set([...list].filter(p=>(p.hot_clicks||0)>=HOT_MIN).sort((a,b)=>b.hot_clicks-a.hot_clicks).slice(0,HOT_TOP).map(p=>p.id))
const tierOf=(p,hot)=>hot.has(p.id)?0:(p.is_featured?1:2)
const byClicks=(a,b,hot)=>tierOf(a,hot)===0&&tierOf(b,hot)===0?(b.hot_clicks-a.hot_clicks):0
// mục "Tất cả": nhóm 1 theo lượt xem giảm dần, nhóm 2 và 3 xáo trộn ngẫu nhiên (không theo ngày thêm)
const mixAll=(list,sd,hot)=>[...list].sort((a,b)=>tierOf(a,hot)-tierOf(b,hot)||byClicks(a,b,hot)||fnv(sd+a.id)-fnv(sd+b.id))
// các danh mục: cùng thứ tự nhóm, trong cùng nhóm giữ thứ tự của máy chủ (mới thêm xếp trước)
const byTier=(list,hot)=>[...list].sort((a,b)=>tierOf(a,hot)-tierOf(b,hot)||byClicks(a,b,hot))
// SHUFFLE-END
const shown=computed(()=>{const hot=hotOf(products.value);return cat.value=='Tất cả'?mixAll(products.value,seed,hot):byTier(products.value.filter(p=>p.category==cat.value),hot)})
const chipWinEl=ref(null),thumb=ref({w:100,l:0}),cl=ref(false),cr=ref(false)
// THUMB-BEGIN
function thumbOf(o){   // độ dài (w) và vị trí (l) của thanh chỉ báo (%) theo vị trí cuộn của dải danh mục
  const max=o.sw-o.cw;if(max<=2)return {w:100,l:0}
  const w=Math.max(14,o.cw/o.sw*100);return {w,l:Math.min(1,Math.max(0,o.sl/max))*(100-w)}
}
// THUMB-END
function chipThumb(){const e=chipWinEl.value;if(!e)return;thumb.value=thumbOf({sl:e.scrollLeft,sw:e.scrollWidth,cw:e.clientWidth});cl.value=e.scrollLeft>2;cr.value=e.scrollLeft+e.clientWidth<e.scrollWidth-2}
const chipStep=()=>{const b=chipWinEl.value&&chipWinEl.value.querySelector('button');return b?b.offsetWidth+8:100}
function chipMove(d){const e=chipWinEl.value;if(!e)return;const s=chipStep();e.scrollBy({left:d*Math.max(s,Math.floor((e.clientWidth+8)/s)*s),behavior:'smooth'})}   // bấm mũi tên: trượt một lượt (tối đa 4 danh mục)
// kéo bằng chuột trên máy tính (điện thoại vuốt ngang được sẵn)
let drag=null,dragged=false
function cDown(e){if(e.button!==0)return;drag={x:e.clientX,l:chipWinEl.value.scrollLeft,moved:false};window.addEventListener('mousemove',cMove);window.addEventListener('mouseup',cUp)}
function cMove(e){if(!drag)return;const el=chipWinEl.value,dx=e.clientX-drag.x;if(!drag.moved&&Math.abs(dx)>4){drag.moved=true;el.classList.add('drag')}if(drag.moved)el.scrollLeft=drag.l-dx}
function cUp(){
  window.removeEventListener('mousemove',cMove);window.removeEventListener('mouseup',cUp)
  const el=chipWinEl.value
  if(drag&&drag.moved){dragged=true;setTimeout(()=>{dragged=false},60);el.classList.remove('drag');const s=chipStep();el.scrollTo({left:Math.round(el.scrollLeft/s)*s,behavior:'smooth'})}   // thả ra thì tự căn về danh mục gần nhất
  drag=null
}
const chipPick=c=>{if(!dragged)cat.value=c}   // kéo xong rồi thả chuột không bị tính là bấm chọn danh mục
watch(()=>cats.value.length,()=>nextTick(chipThumb))
const PER=8,page=ref(1)   // 8 sản phẩm mỗi trang, áp dụng cho "Tất cả" và từng danh mục
const pageCount=computed(()=>Math.max(1,Math.ceil(shown.value.length/PER)))
const paged=computed(()=>{const c=Math.min(page.value,pageCount.value);return shown.value.slice((c-1)*PER,c*PER)})
// PAGES-BEGIN
// Danh sách số trang rút gọn: từ 5 trang trở lên thì hiện 3 trang đầu, dấu "…", rồi trang cuối (VD: 1 2 3 … 14).
// Đang ở giữa thì hiện thêm trang hiện tại và hai bên; đang ở cuối thì hiện 3 trang cuối.
function pageList(c,n){
  if(n<=4)return Array.from({length:n},(_,i)=>i+1)
  let a
  if(c<=3)a=[1,2,3,'…',n]
  else if(c>=n-2)a=[1,'…',n-2,n-1,n]
  else a=[1,'…',c-1,c,c+1,'…',n]
  const out=[]   // dấu "…" mà chỉ che đúng 1 trang thì hiện luôn trang đó cho gọn
  a.forEach((v,i)=>{if(v==='…'&&a[i-1]+2===a[i+1])out.push(a[i-1]+1);else out.push(v)})
  return out
}
// PAGES-END
const pageItems=computed(()=>pageList(Math.min(page.value,pageCount.value),pageCount.value))
function goPage(n){n=Math.max(1,Math.min(n,pageCount.value));if(n===page.value)return;page.value=n;const el=document.getElementById('shop');if(el)el.scrollIntoView({behavior:'smooth',block:'start'})}
let sx=0,sy=0   // vuốt ngang: trái = trang sau, phải = trang trước
const ts=e=>{const t=e.touches[0];sx=t.clientX;sy=t.clientY}
const te=e=>{const t=e.changedTouches[0],dx=t.clientX-sx,dy=t.clientY-sy;if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*1.5)goPage(page.value+(dx<0?1:-1))}
watch(cat,()=>{page.value=1})
watch(pageCount,c=>{if(page.value>c)page.value=c})
const lines=computed(()=>cart.value.map(o=>({...o,p:products.value.find(p=>p.id==o.id)})).filter(o=>o.p&&o.p.colors[o.ci]&&!o.p.price_contact))
const total=computed(()=>lines.value.reduce((s,o)=>s+o.p.price_vnd*o.q,0))
const count=computed(()=>lines.value.reduce((s,o)=>s+o.q,0))
const pic=(p,ci=0,meet)=>{const u=p.colors[ci]?.image_url||p.image_url   // màu không có ảnh riêng thì dùng ảnh chính
  if(u)return `<img src="${u}" alt="${p.name}" loading="lazy" decoding="async">`
  const kind=String(p.slug||'').replace(/-[a-z0-9]{4}$/,'')   // sản phẩm mẫu có hình minh họa riêng; sản phẩm mới chưa có ảnh thì hiện hình chờ
  if(KINDS.includes(kind))return art(kind,p.colors[ci]?.hex||'#00bcd4',BG,meet)
  return noImg(meet)}
const KINDS=['pot','fish','stand','dragon','lamp','chess']
const noImg=meet=>`<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid ${meet?'meet':'slice'}" xmlns="http://www.w3.org/2000/svg" style="background:linear-gradient(135deg,#d6fbf4,#8fe6f2)"><g fill="none" stroke="#2b8a9b" stroke-width="6" stroke-linejoin="round" opacity=".55"><path d="M200 88l64 36v72l-64 36-64-36v-72z"/><path d="M136 124l64 36 64-36M200 160v72"/></g><text x="200" y="278" text-anchor="middle" font-family="Outfit,sans-serif" font-size="20" fill="#2b8a9b" opacity=".75">Chưa có ảnh</text></svg>`
function toast(m,ms=1800){toastMsg.value=m;toastOn.value=true;clearTimeout(tt);tt=setTimeout(()=>toastOn.value=false,ms)}
const oos=p=>p.in_stock===false
const OOS_MSG='Sản phẩm này đã hết hàng, vui lòng chọn sản phẩm khác'
function addTo(p,ci,q,msg){   // hết hàng thì không thêm được, chỉ hiện thông báo
  if(oos(p)){toast(OOS_MSG,3200);return false}
  if(p.price_contact){toast('Sản phẩm này cần liên hệ để được báo giá');return false}
  add(p,ci,q);if(msg!=='')toast(msg||'Đã thêm '+p.name);return true
}
const save=()=>{try{localStorage.setItem('cc-cart',JSON.stringify(cart.value))}catch{}}
function add(p,ci,q){const f=cart.value.find(o=>o.id==p.id&&o.ci==ci);f?f.q=Math.min(99,f.q+q):cart.value.push({id:p.id,ci,q});save()}
function setColor(o,j){   // đổi màu ngay trong giỏ; trùng với dòng cùng màu thì gộp số lượng
  if(j===o.ci)return
  const cur=cart.value.find(x=>x.id==o.id&&x.ci==o.ci);if(!cur)return
  const dup=cart.value.find(x=>x.id==o.id&&x.ci==j)
  if(dup){dup.q=Math.min(99,dup.q+cur.q);cart.value=cart.value.filter(x=>x!==cur)}else cur.ci=j
  save()
}
function chq(o,d){const r=cart.value.find(x=>x.id==o.id&&x.ci==o.ci);r.q=Math.max(1,Math.min(99,r.q+d));save()}
function rm(o){cart.value=cart.value.filter(x=>!(x.id==o.id&&x.ci==o.ci));save()}
// ---- Đánh giá sản phẩm ----
const rf=ref(null),rl=ref(null),iv=ref(null)
const rForm=reactive({name:'',content:'',rating:0,images:[],hp:''}),rHover=ref(0),rBusy=ref(false),rUp=ref(0),rErr=ref('')
const shownR=computed(()=>{const v=rHover.value||rForm.rating;return v?Math.max(1,v):0})   // sao chọn theo bước 0,5, tối thiểu 1
const rList=reactive({rows:[],total:0,avg:0,count:0,page:1,loading:false});let rBust=0
const dmy=d=>new Date(d).toLocaleDateString('vi-VN')
function openRForm(){rErr.value='';Object.assign(rForm,{rating:0,content:'',images:[],hp:''});rf.value.showModal()}   // giữ lại tên khách đã nhập lần trước
async function toJpeg(file,max){   // thu nhỏ ảnh ngay trên máy khách trước khi tải lên cho nhanh
  const img=await createImageBitmap(file),k=Math.min(1,max/Math.max(img.width,img.height))
  const c=document.createElement('canvas');c.width=Math.round(img.width*k);c.height=Math.round(img.height*k);c.getContext('2d').drawImage(img,0,0,c.width,c.height)
  return new Promise((ok,no)=>c.toBlob(b=>b?ok(b):no(new Error('Không đọc được ảnh này')),'image/jpeg',.82))
}
async function rPick(e){
  const files=[...e.target.files];e.target.value='';rErr.value=''
  for(const f of files){
    if(rForm.images.length+rUp.value>=5){rErr.value='Tối đa 5 ảnh cho mỗi đánh giá';break}
    rUp.value++
    try{const blob=await toJpeg(f,1000),g=await post('/api/review',{action:'upload'});await putFile(g.url,blob);rForm.images.push(g.publicUrl)}
    catch(err){rErr.value=(err&&err.message&&err.message!=='upload')?err.message:'Không tải được ảnh, vui lòng thử lại'}
    rUp.value--
  }
}
async function loadReviews(page=1){
  const p=cur.value.p;rList.loading=true
  try{
    const r=await fetch('/api/review?product_id='+encodeURIComponent(p.id)+'&page='+page+(rBust?'&t='+rBust:'')),j=await r.json()
    if(!r.ok)throw new Error(j.error||'Không tải được đánh giá')
    rList.rows=page===1?j.rows:[...rList.rows,...j.rows];rList.total=j.total;rList.avg=j.avg;rList.count=j.count;rList.page=page
  }catch(err){toast(err.message)}
  rList.loading=false
}
function openRList(){const p=cur.value.p;Object.assign(rList,{rows:[],total:0,avg:Number(p.rating_avg)||0,count:p.rating_count||0,page:1});rl.value.showModal();loadReviews(1)}
async function rSubmit(){
  rErr.value=''
  if(!rForm.rating){rErr.value='Vui lòng chọn số sao';return}
  rBusy.value=true
  try{
    const j=await post('/api/review',{action:'submit',product_id:cur.value.p.id,name:rForm.name.trim(),content:rForm.content,rating:rForm.rating,images:rForm.images,hp:rForm.hp})
    if(j.avg!=null){cur.value.p.rating_avg=j.avg;cur.value.p.rating_count=j.count}   // cập nhật ngay điểm sao đang hiển thị
    rBust=Date.now();rf.value.close();toast('Cảm ơn bạn đã đánh giá sản phẩm!');openRList()
  }catch(err){rErr.value=err.message}
  rBusy.value=false
}
const ivList=ref([]),ivI=ref(0)   // xem từng ảnh đánh giá
function openIv(list,i){ivList.value=list;ivI.value=i;iv.value.showModal()}
const ivGo=d=>{const n=ivList.value.length;if(n)ivI.value=(ivI.value+d+n)%n}
let ivx=0;const ivts=e=>{ivx=e.touches[0].clientX},ivte=e=>{const dx=e.changedTouches[0].clientX-ivx;if(Math.abs(dx)>50)ivGo(dx<0?1:-1)}
// GAL-BEGIN
const imgsOf=o=>Array.isArray(o&&o.images)&&o.images.length?o.images:(o&&o.image_url?[o.image_url]:[])   // dữ liệu cũ chỉ có 1 ảnh thì coi là ảnh đầu tiên
const galOf=(p,ci)=>{const c=imgsOf(p.colors[ci]);return c.length?c:imgsOf(p)}   // màu phụ chưa có ảnh riêng thì dùng ảnh của sản phẩm
const wrapIdx=(i,n)=>((i%n)+n)%n
// GAL-END
const thumbsEl=ref(null)
const gal=computed(()=>cur.value?galOf(cur.value.p,cur.value.ci):[])
const gIdx=computed(()=>cur.value&&gal.value.length?Math.min(cur.value.gi||0,gal.value.length-1):0)
const mainHtml=computed(()=>{const c=cur.value;if(!c)return '';return gal.value.length?`<img src="${gal.value[gIdx.value]}" alt="${c.p.name}" decoding="async">`:pic(c.p,c.ci,true)})
function gGo(i){   // chuyển ảnh (vòng tròn), đồng thời cuộn dải ảnh nhỏ tới ảnh đang chọn
  const c=cur.value,n=gal.value.length;if(!c||!n)return
  c.gi=wrapIdx(i,n)
  nextTick(()=>{const s=thumbsEl.value,b=s&&s.children[c.gi];if(b)s.scrollTo({left:b.offsetLeft-(s.clientWidth-b.clientWidth)/2,behavior:'smooth'})})
}
let gx=0   // vuốt ngang trên ảnh lớn để xem ảnh trước/sau
const gts=e=>{gx=e.touches[0].clientX}
const gte=e=>{const dx=e.changedTouches[0].clientX-gx;if(Math.abs(dx)>50)gGo(gIdx.value+(dx<0?1:-1))}
function track(id){   // ghi nhận 1 lượt xem; mỗi sản phẩm chỉ tính 1 lần trong một phiên truy cập, máy đang đăng nhập admin thì không tính
  try{
    if(localStorage.getItem('cc-at'))return
    const seen=JSON.parse(sessionStorage.getItem('cc-seen')||'[]');if(seen.includes(id))return
    seen.push(id);sessionStorage.setItem('cc-seen',JSON.stringify(seen))
    fetch('/api/product',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({id}),keepalive:true}).catch(()=>{})
  }catch{}
}
const openP=p=>{cur.value={p,ci:0,q:1,gi:0};pd.value.showModal();track(p.id)}
DOMPurify.addHook('afterSanitizeAttributes',n=>{if(n.tagName==='A'){n.setAttribute('target','_blank');n.setAttribute('rel','noopener noreferrer')}})
const fixLists=h=>h.replace(/<ol>((?:(?!<\/ol>)[\s\S])*?)<\/ol>/g,(m,i)=>/data-list="bullet"/.test(i)?'<ul>'+i+'</ul>':m)   // Quill 2 dùng <ol> cho cả danh sách chấm
const descCache={},dd=ref(null),descHtml=ref(''),descTitle=ref('')
const cleanHtml=h=>DOMPurify.sanitize(fixLists(h).replace(/&nbsp;/g,' '))   // Quill đổi dấu cách thành &nbsp; làm chữ không xuống dòng được
async function openDesc(){   // mô tả chi tiết mở ra popup riêng, cửa sổ sản phẩm phía sau giữ nguyên; chỉ tải khi khách bấm xem
  const p=cur.value.p;descTitle.value=p.name
  descHtml.value=descCache[p.id]||'<p>Đang tải…</p>'
  dd.value.showModal()
  if(descCache[p.id])return
  try{
    const r=await fetch('/api/product?id='+encodeURIComponent(p.id));const j=await r.json()
    const h=cleanHtml(j.content_html||'');descCache[p.id]=h;descHtml.value=h||'<p>Chưa có mô tả chi tiết.</p>'
  }catch{descHtml.value='<p>Không tải được mô tả, vui lòng thử lại.</p>'}
}
const openCart=()=>{if(!cd.value.open)cd.value.showModal()}
const goShop=()=>{location.hash='#shop'}
function toggleTheme(){
  const r=document.documentElement,a=r.getAttribute('data-theme'),dark=a?a=='dark':matchMedia('(prefers-color-scheme:dark)').matches,n=dark?'light':'dark'
  r.setAttribute('data-theme',n);try{localStorage.setItem('cc-theme',n)}catch{};toast(n=='dark'?'Chế độ tối':'Chế độ sáng')
}
async function post(url,data){
  const r=await fetch(url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)})
  const j=await r.json().catch(()=>({}));if(!r.ok)throw new Error(j.error||'Có lỗi xảy ra, vui lòng thử lại');return j
}
// ---- phí vận chuyển: tự tính khi khách nhập xong địa chỉ (máy chủ tính lại lần nữa lúc đặt hàng) ----
const shipInfo=ref(null),shipBusy=ref(false),shipErr=ref('');let shipT=null,shipSeq=0
const shipPayload=()=>({region:fm.region,province:fm.province.trim(),ward:fm.ward.trim(),street:fm.street.trim()})
const addrReady=()=>fm.region==='danang'?(fm.street.trim().length>=3&&fm.ward.trim().length>=2):(fm.province.trim().length>=2&&fm.street.trim().length>=3)
const addrText=()=>fm.region==='danang'?`${fm.street.trim()}, ${fm.ward.trim()}, Đà Nẵng`:`${fm.street.trim()}, ${fm.province.trim()}`
const resetFm=()=>{fm.n=fm.p=fm.g=fm.province=fm.ward=fm.street='';fm.region='danang';shipInfo.value=null;shipErr.value=''}
function calcShip(){
  clearTimeout(shipT);shipInfo.value=null;shipErr.value='';++shipSeq
  if(!addrReady()){shipBusy.value=false;return}
  shipBusy.value=true;const my=shipSeq
  shipT=setTimeout(async()=>{   // đợi khách ngừng gõ rồi mới hỏi máy chủ
    try{const r=await post('/api/ship',shipPayload());if(my===shipSeq)shipInfo.value=r}
    catch(e){if(my===shipSeq)shipErr.value=e.message||'Không tính được phí vận chuyển, vui lòng thử lại.'}
    if(my===shipSeq)shipBusy.value=false
  },700)
}
watch(()=>[fm.region,fm.province,fm.ward,fm.street],calcShip)
const shipLabel=computed(()=>shipBusy.value?'Đang tính…':shipInfo.value?(shipInfo.value.fee?vnd(shipInfo.value.fee):'Miễn phí'):'—')
const shipNote=computed(()=>shipErr.value||(shipInfo.value?shipInfo.value.note:'Nhập địa chỉ để tính phí vận chuyển'))
const grand=computed(()=>total.value+(shipInfo.value?shipInfo.value.fee:0))
const orderItems=()=>lines.value.map(o=>({product_id:o.id,color:o.p.colors[o.ci].name,quantity:o.q}))
async function submitOrder(e){   // bước 1: hiện QR, chưa lưu đơn
  const hh=lines.value.find(o=>oos(o.p))
  if(hh){orderErr.value=`Sản phẩm "${hh.p.name}" đã hết hàng, vui lòng xóa khỏi giỏ hàng hoặc chọn sản phẩm khác.`;return}
  const d=Object.fromEntries(new FormData(e.target));busy.value=true;orderErr.value=''
  lastText='ĐƠN HÀNG CON CÁ LAB\n'+lines.value.map(o=>`- ${o.p.name} (${o.p.colors[o.ci].name}) x${o.q}: ${vnd(o.p.price_vnd*o.q)}`).join('\n')+`\nTiền hàng: ${vnd(total.value)}\nPhí ship: ${shipLabel.value}\nTổng: ${shipInfo.value?vnd(grand.value):vnd(total.value)}\n\nNgười nhận: ${d.n}\nSĐT: ${d.p}\nĐịa chỉ: ${addrText()}`+(d.g?`\nGhi chú: ${d.g}`:'')
  try{pay.value=await post('/api/orders',{name:fm.n,phone:fm.p,ship:shipPayload(),note:fm.g,hp:d.website,items:orderItems(),step:'prepare'})}
  catch(err){orderErr.value=err.message+'. Bạn có thể sao chép đơn và gửi qua Zalo '+ZALO+'.'}
  busy.value=false
}
async function confirmOrder(){   // khách báo đã chuyển khoản: ghi nhận đơn "chờ shop xác nhận", chưa tính là đã thanh toán
  busy.value=true;orderErr.value=''
  try{
    await post('/api/orders',{step:'confirm',code:pay.value.code,token:pay.value.token})
    pay.value.waiting=true;cart.value=[];save();resetFm();startPoll()
  }catch(err){orderErr.value=err.message}
  busy.value=false
}
watch(cart,()=>{if(!(pay.value&&pay.value.waiting))pay.value=null},{deep:true})   // đang chờ shop xác nhận thì giữ nguyên trang chờ
let pt=null
const stopPoll=()=>{clearInterval(pt);pt=null}
function startPoll(){   // hỏi máy chủ mỗi 3 giây xem tiền đã về chưa, tối đa 45 phút
  stopPoll();const t0=Date.now()
  pt=setInterval(async()=>{
    const p=pay.value
    if(!p||!(p.auto||p.waiting)||Date.now()-t0>45*60*1000){stopPoll();return}
    try{
      const r=await post('/api/orders',{step:'status',code:p.code,token:p.token})
      if(r.paid){
        stopPoll();done.value={code:r.code,total_vnd:r.total_vnd,auto:true};pay.value=null;cart.value=[];save();resetFm()
        if(cd.value&&!cd.value.open)cd.value.showModal()   // khách đã đóng giỏ hàng thì mở lại để báo thành công
      }else if(r.cancelled&&!p.cancelled){p.cancelled=true;stopPoll()}
      else if(r.underpaid&&!p.underpaid)p.underpaid=true
    }catch{}
  },3000)
}
watch(pay,v=>{if(v&&(v.auto||v.waiting))startPoll();else stopPoll()})   // đổi giỏ hàng thì QR cũ không còn đúng số tiền
const copyOrder=()=>navigator.clipboard.writeText(lastText).then(()=>toast('Đã sao chép đơn'),()=>{orderErr.value=lastText})
async function putFile(url,file){
  const fd=new FormData();fd.append('cacheControl','3600');fd.append('',file)
  const r=await fetch(url,{method:'PUT',body:fd});if(!r.ok)throw new Error('upload')
}
// QC-BEGIN
// phương thức liên hệ của form báo giá: Facebook/Instagram chỉ nhận link, Email chỉ nhận email, Zalo/Gọi trực tiếp chỉ nhận số điện thoại
const CM={
  facebook:{label:'Facebook',field:'Link Facebook của bạn',type:'text',mode:'url',ph:'https://facebook.com/ten-cua-ban',max:300,kind:'link',hosts:['facebook.com','fb.com','fb.me','m.me','messenger.com']},
  instagram:{label:'Instagram',field:'Link Instagram của bạn',type:'text',mode:'url',ph:'https://instagram.com/ten-cua-ban',max:300,kind:'link',hosts:['instagram.com','instagr.am']},
  email:{label:'Email',field:'Email của bạn',type:'email',mode:'email',ph:'ban@example.com',max:120,kind:'email'},
  zalo:{label:'Zalo',field:'Số điện thoại Zalo',type:'tel',mode:'tel',ph:'0912345678',max:13,kind:'phone'},
  phone:{label:'Gọi trực tiếp',field:'Số điện thoại liên hệ',type:'tel',mode:'tel',ph:'0912345678',max:13,kind:'phone'}
}
const PHONE_RE=/^(0|\+84)(3|5|7|8|9)\d{8}$/
function checkContact(method,raw){   // trả {ok:true,value} hoặc {ok:false,msg}
  const m=CM[method],v=String(raw==null?'':raw).trim()
  if(!m)return {ok:false,msg:'Vui lòng chọn phương thức liên hệ.'}
  if(!v)return {ok:false,msg:'Vui lòng điền thông tin liên hệ.'}
  if(m.kind==='phone'){const p=v.replace(/[\s.\-]/g,'');return PHONE_RE.test(p)?{ok:true,value:p}:{ok:false,msg:'Số điện thoại không hợp lệ (ví dụ 0912345678).'}}
  if(m.kind==='email')return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)?{ok:true,value:v}:{ok:false,msg:'Email không hợp lệ.'}
  try{   // link: tự thêm https:// nếu khách quên, và phải đúng mạng xã hội đã chọn
    const u=new URL(/^[a-z][a-z0-9+.-]*:\/\//i.test(v)?v:'https://'+v),h=u.hostname.toLowerCase().replace(/^www\./,'')
    if(!/^https?:$/.test(u.protocol)||!m.hosts.some(d=>h===d||h.endsWith('.'+d)))throw 0
    return {ok:true,value:u.href}
  }catch{return {ok:false,msg:'Link '+m.label+' không hợp lệ (ví dụ '+m.ph+').'}}
}
// QC-END
const qc=reactive({method:'',value:''})
watch(()=>qc.method,()=>{qc.value=''})   // đổi phương thức thì xóa ô đã nhập
const qcInput=()=>{if(CM[qc.method]&&CM[qc.method].kind==='phone')qc.value=qc.value.replace(/[^\d+]/g,'').replace(/(?!^)\+/g,'')}   // số điện thoại chỉ nhận chữ số (và dấu + ở đầu)
async function submitQuote(e){
  const cc=checkContact(qc.method,qc.value)
  if(!cc.ok){quoteMsg.value=cc.msg;return}
  const d=Object.fromEntries(new FormData(e.target));busy.value=true;quoteMsg.value=''
  const file=d.f&&d.f.size?d.f:null
  const ext=file?file.name.split('.').pop().toLowerCase():''
  if(file&&(!['stl','obj','3mf','jpg','jpeg','png'].includes(ext)||file.size>50*1024*1024)){
    quoteMsg.value='Chỉ nhận file .stl, .obj, .3mf, .jpg, .png và tối đa 50 MB.';busy.value=false;return
  }
  let sent=false
  try{
    const j=await post('/api/quote',{name:d.n,contact_method:qc.method,contact_value:cc.value,has_file:!!file,file_name:file?file.name:'',file_size:file?file.size:0,material:d.m,quantity:+d.q,description:d.d,hp:d.website})
    sent=true
    if(j.upload){quoteMsg.value='Đang tải file lên…';await putFile(j.upload.url,file)}
    quoteMsg.value='Đã gửi yêu cầu! Shop sẽ báo giá trong ngày.';e.target.reset();qc.method=''
  }catch(err){
    if(sent){quoteMsg.value='Đã nhận yêu cầu nhưng tải file thất bại. Bạn gửi file qua Zalo '+ZALO+' giúp shop nhé.';e.target.reset();qc.method=''}
    else{
      const t=`Yêu cầu in 3D:\nTên: ${d.n}\nLiên hệ (${CM[qc.method].label}): ${cc.value}\nFile: ${file?file.name+' (gửi kèm qua Zalo)':d.h}\nVật liệu: ${d.m}\nSố lượng: ${d.q}\nMô tả: ${d.d}`
      try{await navigator.clipboard.writeText(t)}catch{}
      quoteMsg.value=err.message+'. Nội dung đã được sao chép, bạn dán vào Zalo '+ZALO+' để nhận báo giá.'
    }
  }
  busy.value=false
}
onMounted(async()=>{
  window.addEventListener('resize',chipThumb);nextTick(chipThumb)
  try{cart.value=JSON.parse(localStorage.getItem('cc-cart')||'[]')}catch{}
  let had=false
  try{const c=JSON.parse(localStorage.getItem('cc-products')||'null');if(c&&Array.isArray(c.d)&&c.d.length&&Date.now()-c.t<864e5){products.value=c.d;loading.value=false;had=true}}catch{}   // lần sau vào trang hiện ngay
  try{const r=await fetch('/api/products'+(bust?'?t='+bust:''));if(!r.ok)throw 0;const d=await r.json();products.value=d;try{localStorage.setItem('cc-products',JSON.stringify({t:Date.now(),d}))}catch{}}
  catch{if(!had)loadErr.value='Không tải được sản phẩm, vui lòng tải lại trang.'}
  loading.value=false
})
</script>

<style>
.pc.oos .pimg,.pc.oos .pb{opacity:.5;filter:grayscale(.7)}
.pc.oos .btn{cursor:not-allowed}
.buy.dim .mact .btn{opacity:.5;cursor:not-allowed}
#shop{scroll-margin-top:90px}
.pgn{display:flex;justify-content:center;flex-wrap:wrap;gap:8px;margin:26px 0 4px}
.pgn button{min-width:42px;height:42px;padding:0 14px;border-radius:999px;border:1px solid var(--bd);background:transparent;color:var(--ink);font:600 15px Outfit,system-ui,sans-serif;cursor:pointer}
.pgd{min-width:30px;height:42px;display:inline-grid;place-items:center;color:var(--mut);font-weight:700;letter-spacing:.05em;user-select:none}
.pgn button.on{background:var(--ink);color:var(--stage);border-color:var(--ink)}
.pgn button:disabled{opacity:.4;cursor:default}
.ctrack{position:relative;height:4px;border-radius:99px;background:var(--bd)}
.cthumb{position:absolute;top:0;bottom:0;border-radius:99px;background:var(--lc);transition:left .45s cubic-bezier(.4,0,.2,1),width .3s}
.cnav{flex:none;width:38px;height:38px;border-radius:50%;border:1px solid var(--bd);background:transparent;color:var(--ink);font:600 20px/1 Outfit,system-ui,sans-serif;cursor:pointer;display:grid;place-items:center;padding:0 0 3px}
.cnav:disabled{opacity:.3;cursor:default}
.cswatch{display:flex;gap:8px;flex-wrap:wrap;margin-top:8px}
.cswatch button{width:22px;height:22px;border-radius:50%;border:1px solid var(--bd);padding:0;cursor:pointer;transition:transform .15s}
.cswatch button:hover{transform:scale(1.15)}
.cswatch button.on{box-shadow:0 0 0 2px var(--stage),0 0 0 4px var(--lc)}
.wait{display:flex;gap:10px;align-items:center;justify-content:center;text-align:center;color:var(--mut);font-size:14px;margin:0}
.spin{width:16px;height:16px;border-radius:50%;border:2px solid var(--bd);border-top-color:var(--lc);animation:ccspin 1s linear infinite;flex:none}
@keyframes ccspin{to{transform:rotate(360deg)}}
.descbtn{margin-top:12px;align-self:flex-start}
.rich{margin-top:10px;padding:14px 16px;border-radius:16px;background:var(--row);max-height:280px;overflow:auto;font-size:15px;line-height:1.6;text-align:left;overflow-wrap:break-word}
.rich img{max-width:100%;height:auto;border-radius:10px;display:block;margin:8px 0}
.rich p{margin:0 0 .6em}.rich ul,.rich ol{padding-left:22px;margin:0 0 .6em}
.rich a{color:var(--lc);text-decoration:underline}
.shipbox{display:grid;gap:6px;padding:12px 14px;border-radius:16px;background:var(--row)}
.shipbox .srow{display:flex;justify-content:space-between;gap:10px;font-size:15px}
.shipbox .big{font-size:17px;font-weight:700;border-top:1px dashed var(--bd);padding-top:8px;margin-top:2px}
.shipnote{color:var(--mut);font-size:13px;line-height:1.4}
/* ---- màn hình cảm ứng: bỏ hiệu ứng hover (trên điện thoại hover bị "dính" sau khi chạm) ---- */
@media (hover:none){
 html .pc:hover{transform:none;box-shadow:none}
 html .pc:hover .pimg svg,html .pc:hover .pimg img{transform:none}
 html .pc:hover .view{opacity:0}
 html .btn:hover{transform:none;box-shadow:none}
 html .step:hover{transform:none}
 html #tg:hover{transform:none}
 html #pill a:hover,html #pill .i:hover,html .top nav a:hover{background:none}
 html dialog .x:focus,html dialog .x:focus-visible{outline:none}
}
/* iPhone tự phóng to trang khi chạm vào ô nhập có chữ nhỏ hơn 16px, làm lệch giao diện */
@media (pointer:coarse){html body input,html body select,html body textarea{font-size:16px!important}}
/* ---- điện thoại: các lỗi còn sót ---- */
html{-webkit-tap-highlight-color:transparent}
@media (hover:none){
 html .pimg:focus-visible .view{opacity:0}              /* đóng cửa sổ xong, trình duyệt trả tiêu điểm về thẻ làm nhãn "Xem chi tiết" hiện lại */
 html body button:focus-visible,html body a:focus-visible{outline:none}
}
@media (max-width:860px){
 .md .buy{position:sticky;bottom:0;z-index:3;background:var(--stage);padding:12px 0 calc(12px + env(safe-area-inset-bottom,0px));margin-top:8px;border-top:1px solid var(--bd)}   /* giá và nút Thêm giỏ luôn nằm sát đáy, khỏi phải cuộn */
 .cd{padding:22px 16px}
}
/* ---- biểu tượng ✕ → ‹ › vẽ bằng SVG: nằm đúng giữa nút, giống nhau trên mọi thiết bị ---- */
.x{display:grid;place-items:center;padding:0;line-height:0}
.x svg{width:18px;height:18px}
#pill .go{display:grid;place-items:center;padding:0;line-height:0}
#pill .go svg{width:30px;height:30px}
.cnav{padding:0}
.cnav svg,.pgn button svg{width:18px;height:18px;display:block}
.pgn button{display:inline-grid;place-items:center}
@media(max-width:420px){#pill .go svg{width:26px;height:26px}}
/* ---- ô chọn (select) cao và đều bằng các ô nhập khác trong form, kể cả trên iPhone ---- */
html body select{-webkit-appearance:none;appearance:none;padding-right:42px;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%238aa0aa' stroke-width='2.6' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E");background-repeat:no-repeat;background-position:right 14px center;background-size:16px;cursor:pointer}
html body input:not([type=file]):not([type=checkbox]):not([type=radio]):not([type=color]),html body select{line-height:22px}   /* cùng chiều cao chữ => cùng chiều cao ô */
/* ---- nút − và + chọn số lượng: biểu tượng vẽ sẵn, nằm giữa nút, to và dễ bấm ở cửa sổ chi tiết ---- */
.qty button{display:grid;place-items:center;padding:0;line-height:0;transition:transform .15s,background .2s,color .2s}
.qty button svg{width:18px;height:18px}
.qty button:active{transform:scale(.9)}
.qty button:disabled{opacity:.35;cursor:default}
.md .qty{padding:5px;gap:8px}
.md .qty button{width:46px;height:46px}
.md .qty button svg{width:20px;height:20px}
.md .qty span{min-width:52px;font-size:19px}
@media (hover:hover){.qty button:not(:disabled):hover{background:var(--ink);color:var(--stage)}}
dialog.descd{width:min(720px,calc(100% - 24px))}
.rich.full{max-height:none;overflow:visible;background:none;padding:0;margin:0}
.mact a.btn{display:inline-flex;align-items:center;justify-content:center;text-decoration:none;white-space:nowrap}
/* ---- thư viện nhiều ảnh trong cửa sổ chi tiết ---- */
.mleft{display:flex;flex-direction:column;min-width:0}
.mleft .mimg{position:relative;overflow:hidden;flex:1 1 auto}
.mleft .mimg .mmain{position:absolute;inset:0;display:block}
.gnav{position:absolute;top:50%;transform:translateY(-50%);width:40px;height:40px;border-radius:50%;border:0;background:rgba(255,255,255,.92);color:#14222a;display:grid;place-items:center;cursor:pointer;z-index:2;padding:0;box-shadow:0 4px 14px rgba(0,0,0,.25)}
.gprev{left:10px}.gnext{right:10px}
.gcount{position:absolute;right:12px;bottom:12px;z-index:2;padding:3px 10px;border-radius:99px;background:rgba(0,0,0,.55);color:#fff;font-size:12px;font-weight:600}
.mthumbs{display:flex;gap:8px;padding:10px 12px;overflow-x:auto;scrollbar-width:none;background:var(--stage)}
.mthumbs::-webkit-scrollbar{display:none}
.mthumbs button{flex:none;width:76px;height:56px;padding:0;border:2px solid transparent;border-radius:10px;overflow:hidden;background:none;cursor:pointer;opacity:.65;transition:opacity .2s,border-color .2s}
.mthumbs button.on{border-color:var(--lc);opacity:1}
.mthumbs img{width:100%;height:100%;object-fit:cover;display:block}
@media (hover:hover){.mthumbs button:hover{opacity:1}}
@media (max-width:860px){.mleft .mimg .mmain{position:absolute}.mthumbs{padding:8px 10px}}
/* ---- thanh danh mục: bấm mũi tên hoặc kéo/vuốt ngang đều được ----
   Vị trí cố định: độ rộng thanh không còn phụ thuộc số danh mục nên không bị nhảy xuống dòng khi thêm danh mục */
.shophead>div:first-child{flex:1 1 280px;min-width:0}
.chipbar{display:flex;align-items:flex-start;gap:8px;flex:0 1 520px;min-width:0;max-width:100%}
.chipcol{flex:1 1 0;min-width:0;display:grid;grid-template-columns:minmax(0,1fr);gap:7px}
.chipwin{container-type:inline-size;min-width:0;overflow-x:auto;overflow-y:hidden;padding:3px 0;margin:-3px 0;scrollbar-width:none;-webkit-overflow-scrolling:touch;scroll-snap-type:x mandatory;cursor:grab}
.chipwin::-webkit-scrollbar{display:none}
.chipwin.drag{scroll-snap-type:none;cursor:grabbing;user-select:none}
.chipbar .chips{display:flex;gap:8px;width:max-content;min-width:100%}
.chipbar .chips button{flex:0 0 auto;min-width:92px;padding-left:14px;padding-right:14px;white-space:nowrap;scroll-snap-align:start;user-select:none;-webkit-user-drag:none}
@supports (width:1cqw){.chipbar .chips button{flex:0 0 calc((100cqw - 24px)/4);min-width:0;overflow:hidden;text-overflow:ellipsis;padding-left:6px;padding-right:6px}}
.cthumb{transition:width .2s}
@media (max-width:600px){   /* điện thoại: dải vuốt ngang, hiện đủ tên danh mục, không cắt chữ */
 .chipbar{flex:1 1 100%}
 .chipbar .cnav{display:none}
 .chipwin{scroll-snap-type:none;cursor:auto}
 .chipbar .chips button{flex:0 0 auto;min-width:0;overflow:visible;text-overflow:clip;padding-left:14px;padding-right:14px}
}
/* ---- đánh giá sản phẩm ---- */
.stars{display:inline-block;width:90px;height:18px;vertical-align:middle;background:linear-gradient(90deg,#f59e0b var(--p,0%),rgba(150,165,175,.35) var(--p,0%));-webkit-mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z'/%3E%3C/svg%3E") 0 0/18px 18px repeat-x;mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z'/%3E%3C/svg%3E") 0 0/18px 18px repeat-x}
.stars.sm{width:75px;height:15px;-webkit-mask-size:15px 15px;mask-size:15px 15px}
.stars.big{width:200px;height:40px;-webkit-mask-size:40px 40px;mask-size:40px 40px}
.crate{display:flex;align-items:center;gap:6px;font-size:13px}.crate small{color:var(--mut)}
.mrate{display:inline-flex;align-items:center;gap:8px;background:none;border:0;padding:0;color:var(--ink);font:500 14px Outfit,system-ui,sans-serif;cursor:pointer;margin:2px 0 4px}
.mrate span:last-child{color:var(--mut);text-decoration:underline}
.mrev{display:flex;gap:10px;flex-wrap:wrap;margin-top:12px}
.mrev .btn{display:inline-flex;align-items:center;gap:6px;justify-content:center}.mrev .btn svg{color:#f59e0b}
dialog.rfd,dialog.rld{width:min(560px,calc(100% - 24px))}
.pickrow{display:flex;align-items:center;gap:14px;flex-wrap:wrap}
.pickwrap{position:relative;width:200px;height:40px}
.pickwrap .stars{position:absolute;inset:0}
.pickzones{position:absolute;inset:0;display:grid;grid-template-columns:repeat(10,1fr)}
.pickzones button{border:0;background:none;padding:0;cursor:pointer}
.rnum{font-size:15px}
.rimgbar{display:flex;align-items:center;gap:10px}.rimgbar small{color:var(--mut)}
.rthumbs{display:flex;gap:8px;flex-wrap:wrap;align-items:center}
.rth{position:relative;width:64px;height:64px;padding:0;border:0;background:none;border-radius:12px;cursor:default}
.rthumbs button.rth{cursor:zoom-in}
.rth img{width:100%;height:100%;object-fit:cover;border-radius:12px;display:block}
.rth>button{position:absolute;top:-6px;right:-6px;width:22px;height:22px;border-radius:50%;border:0;background:#d93b3b;color:#fff;font-size:15px;line-height:1;cursor:pointer;padding:0}
.rsum{display:flex;align-items:center;gap:14px;padding:12px 14px;border-radius:16px;background:var(--row)}
.rsum div{display:grid;gap:2px}.rsum small{color:var(--mut)}
.rbig{font-size:38px;font-weight:800;letter-spacing:-.02em}
.ritem{display:grid;gap:6px;padding:14px 0;border-top:1px dashed var(--bd)}
.rhead{display:flex;justify-content:space-between;gap:10px;align-items:baseline}.rhead small{color:var(--mut)}
.rrow{display:flex;align-items:center;gap:8px}
.rtxt{margin:0;white-space:pre-wrap;overflow-wrap:break-word;line-height:1.55}
dialog.ivd{width:min(920px,calc(100% - 24px));padding:14px}
.ivbox{position:relative;display:grid;place-items:center;min-height:200px}
.ivimg{display:block;max-width:100%;max-height:78vh;border-radius:14px}
.ivnav{position:absolute;top:50%;transform:translateY(-50%);width:44px;height:44px;border-radius:50%;border:0;background:rgba(255,255,255,.92);color:#14222a;display:grid;place-items:center;cursor:pointer;padding:0;box-shadow:0 4px 14px rgba(0,0,0,.3)}
.ivp{left:6px}.ivn{right:6px}
.ivc{position:absolute;bottom:10px;left:50%;transform:translateX(-50%);padding:3px 12px;border-radius:99px;background:rgba(0,0,0,.6);color:#fff;font-size:13px;font-weight:600}
/* ---- cửa sổ chi tiết sản phẩm: ảnh (tỉ lệ 4:3) nằm trên, thông tin nằm dưới, ở mọi kích thước màn hình ---- */
dialog.pdd{width:min(620px,calc(100% - 24px))}
dialog.pdd .md{grid-template-columns:1fr}
dialog.pdd .md .mleft{display:block}
dialog.pdd .md .mleft .mimg{aspect-ratio:4/3;height:auto;min-height:0;flex:none}
dialog.pdd .md .minfo{padding:22px 26px 26px}
dialog.pdd .md .buy{position:sticky;bottom:0;z-index:3;background:var(--stage);padding:12px 0 calc(12px + env(safe-area-inset-bottom,0px));margin-top:8px;border-top:1px solid var(--bd)}   /* nội dung dài thì giá và nút mua vẫn dính ở đáy */
@media (max-width:560px){dialog.pdd .md .minfo{padding:18px 18px 22px}dialog.pdd .md .minfo h3{font-size:26px}}
</style>