import { useState } from 'react';
import FormField from '../components/FormField';
import useLocalStorage from '../hooks/useLocalStorage';
import { initialForm, isOrderDraft, validateOrder } from '../utils/formValidation';

export default function OrderPage() {
  const [formData, setFormData] = useLocalStorage('zerno-kr5-order', initialForm, isOrderDraft);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');

  function changeField(event) {
    const { name, value } = event.target;
    setFormData(current => ({ ...current, [name]: value }));
    setErrors(current => ({ ...current, [name]: undefined }));
    setStatus('idle');
  }

  function submit(event) {
    event.preventDefault();
    const nextErrors = validateOrder(formData);
    setErrors(nextErrors);
    const firstError = Object.keys(nextErrors)[0];
    if (firstError) {
      event.currentTarget.elements.namedItem(firstError)?.focus();
      return;
    }
    setFormData(initialForm);
    setStatus('success');
  }

  return <section className="panel order-panel" aria-labelledby="order-title">
    <h2 id="order-title">Заявка на заказ</h2>
    <p className="muted">Укажите контакты. В учебной версии заявка обрабатывается в браузере.</p>
    <form className="order-form" noValidate onSubmit={submit}>
      <FormField name="name" label="Имя" autoComplete="name" required value={formData.name} onChange={changeField} error={errors.name} />
      <FormField name="email" label="Email" type="email" autoComplete="email" required value={formData.email} onChange={changeField} error={errors.email} />
      <FormField name="phone" label="Телефон" type="tel" autoComplete="tel" required value={formData.phone} onChange={changeField} error={errors.phone} />
      <FormField name="comment" label="Комментарий (необязательно)" multiline rows={3} maxLength={500} value={formData.comment} onChange={changeField} error={errors.comment} />
      <button className="button" type="submit">Отправить заявку</button>
    </form>
    {status === 'success' && <p className="notice" role="status">Заявка принята в демонстрационном режиме.</p>}
  </section>;
}
