-- phương thức liên hệ của form "In theo yêu cầu": Facebook, Instagram (link), Email, Zalo, Gọi trực tiếp (số điện thoại)
alter table quote_requests add column if not exists contact_method text check (contact_method in ('facebook','instagram','email','zalo','phone'));
alter table quote_requests add column if not exists contact_value text;
alter table quote_requests alter column phone drop not null;   -- chỉ còn điền khi khách chọn Zalo hoặc Gọi trực tiếp
-- đơn cũ (chưa có phương thức) vẫn hiển thị theo cột phone như trước