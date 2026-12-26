# 与发次① 返回的统计数字对账
psql "postgresql://localhost:5432/inventory" -c "SELECT count(*) FROM orders WHERE order_date >= date_trunc('month', current_date)"