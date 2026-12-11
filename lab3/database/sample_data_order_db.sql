SELECT COLUMN_NAME, DATA_TYPE
FROM INFORMATION_SCHEMA.COLUMNS
WHERE TABLE_NAME IN ('orders', 'order_items')
  AND COLUMN_NAME IN ('shipping_address', 'product_name');