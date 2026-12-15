-- LƯỢT XEM SẢN PHẨM: mỗi lần khách bấm xem chi tiết một sản phẩm (tính 1 lần cho mỗi khách trong một phiên truy cập)
-- Sản phẩm được xem nhiều trong 30 ngày gần nhất sẽ được xếp lên đầu trang chủ, ưu tiên hơn cả sản phẩm đánh sao.
create table if not exists product_clicks(
  product_id uuid not null references products(id) on delete cascade,
  day date not null default ((now() at time zone 'Asia/Ho_Chi_Minh')::date),
  clicks integer not null default 0,
  primary key (product_id, day)
);
alter table product_clicks enable row level security;   -- không có policy: chỉ máy chủ (service_role) truy cập

-- cộng 1 lượt xem cho sản phẩm trong ngày hôm nay
create or replace function track_click(pid uuid) returns void language sql as $$
  insert into product_clicks (product_id, day, clicks)
  values (pid, (now() at time zone 'Asia/Ho_Chi_Minh')::date, 1)
  on conflict (product_id, day) do update set clicks = product_clicks.clicks + 1
$$;

-- tổng lượt xem của từng sản phẩm trong N ngày gần nhất
create or replace function hot_products(days integer default 30) returns table(product_id uuid, clicks bigint)
language sql stable as $$
  select pc.product_id, sum(pc.clicks)::bigint
  from product_clicks pc
  where pc.day >= ((now() at time zone 'Asia/Ho_Chi_Minh')::date - days)
  group by pc.product_id
$$;

revoke execute on function track_click(uuid) from public, anon, authenticated;
revoke execute on function hot_products(integer) from public, anon, authenticated;
grant execute on function track_click(uuid) to service_role;
grant execute on function hot_products(integer) to service_role;