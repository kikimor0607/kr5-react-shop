export const initialForm = { name: '', email: '', phone: '', comment: '' };

export function isOrderDraft(value) {
  return value !== null && typeof value === 'object' &&
    Object.keys(initialForm).every(key => typeof value[key] === 'string');
}

export function validateOrder(formData) {
  const errors = {};
  if (formData.name.trim().length < 2) errors.name = 'Укажите имя, минимум два символа.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) errors.email = 'Введите корректный email.';
  if (!/^\+?[\d\s()-]+$/.test(formData.phone.trim()) || !/^\d{10,15}$/.test(formData.phone.replace(/\D/g, ''))) {
    errors.phone = 'Введите телефон с 10–15 цифрами.';
  }
  const comment = formData.comment.trim();
  if (comment && (comment.length < 3 || comment.length > 500)) errors.comment = 'От 3 до 500 символов.';
  return errors;
}
