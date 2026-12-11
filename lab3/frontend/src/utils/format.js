export const formatPrice = (value) => `${Number(value || 0).toLocaleString("vi-VN")} ₫`;

export const formatDate = (value) => (value ? new Date(value).toLocaleString("vi-VN") : "");

export const ORDER_STATUSES = ["NEW", "CONFIRMED", "SHIPPING", "DELIVERED", "CANCELLED"];
