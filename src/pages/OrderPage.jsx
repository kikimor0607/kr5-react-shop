import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getProductById } from '../api/productsApi';
import { submitOrder } from '../api/orderApi';
import useRequest from '../hooks/useRequest';
import RequestStatus from '../components/RequestStatus';
import { calculateCart, formatPrice } from '../utils/productUtils';
import FormField from '../components/FormField';
import useLocalStorage from '../hooks/useLocalStorage';
import { initialForm, isOrderDraft, validateOrder } from '../utils/formValidation';

export default function OrderPage({ items = [] }) {
  const [params] = useSearchParams();
  const productId = params.get('product');
  const selection = useRequest(getProductById, productId, productId !== null);
  const promo = productId === null ? params.get('promo') : '';
  const orderItems = productId === null ? items : selection.data?.isAvailable ? [{ product: selection.data, quantity: 1 }] : [];
  const { total } = calculateCart(orderItems, promo);
  const invalidSelection = productId !== null && !selection.isLoading && !selection.error && !selection.data?.isAvailable;
  const [formData, setFormData] = useLocalStorage('zerno-kr5-order', initialForm, isOrderDraft);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');

  function changeField(event) {
    const { name, value } = event.target;
    setFormData(current => ({ ...current, [name]: value }));
    setErrors(current => ({ ...current, [name]: undefined }));
    setStatus('idle');
  }

  async function submit(event) {
    event.preventDefault();
    if (status === 'sending' || invalidSelection || (productId !== null && !selection.data)) return;
    const nextErrors = validateOrder(formData);
    setErrors(nextErrors);
    const firstError = Object.keys(nextErrors)[0];
    if (firstError) {
      event.currentTarget.elements.namedItem(firstError)?.focus();
      return;
    }
    setStatus('sending');
    try {
      const result = await submitOrder({
        ...Object.fromEntries(Object.entries(formData).map(([key, value]) => [key, value.trim()])),
        items: orderItems.map(({ product, quantity }) => ({ id: product.id, quantity })),
        promo,
      });
      if (!result.accepted) throw new Error('Заявка не принята.');
      setFormData(initialForm);
      setStatus('success');
    } catch {
      setStatus('error');
    }
  }

  return <section className="panel order-panel" aria-labelledby="order-title">
    <h2 id="order-title">Заявка на заказ</h2>
    <p className="muted">Укажите контакты. В учебной версии заявка обрабатывается в браузере.</p>
    {productId !== null && <RequestStatus {...selection} />}
    {invalidSelection && <p className="field-error" role="alert">Выбранный товар недоступен. Вернитесь в каталог.</p>}
    {orderItems.length > 0 && <div className="order-summary">
      <ul>{orderItems.map(({ product, quantity }) => <li key={product.id}>{product.title} × {quantity}</li>)}</ul>
      <p>Товары на сумму {formatPrice(total)}</p>
    </div>}
    <form className="order-form" noValidate onSubmit={submit}>
      <fieldset disabled={status === 'sending'}>
      <FormField name="name" label="Имя" autoComplete="name" required value={formData.name} onChange={changeField} error={errors.name} />
      <FormField name="email" label="Email" type="email" autoComplete="email" required value={formData.email} onChange={changeField} error={errors.email} />
      <FormField name="phone" label="Телефон" type="tel" autoComplete="tel" required value={formData.phone} onChange={changeField} error={errors.phone} />
      <FormField name="comment" label="Комментарий (необязательно)" multiline rows={3} maxLength={500} value={formData.comment} onChange={changeField} error={errors.comment} />
      <Button variant="contained" disableElevation type="submit" disabled={invalidSelection || (productId !== null && !selection.data)}>{status === 'sending' ? 'Отправляем…' : 'Отправить заявку'}</Button>
      </fieldset>
    </form>
    {status === 'error' && <Alert severity="error" sx={{ mt: 2 }}>Не удалось отправить заявку. Попробуйте ещё раз.</Alert>}
    {status === 'success' && <Alert severity="success" role="status" sx={{ mt: 2 }}>Заявка принята в демонстрационном режиме.</Alert>}
  </section>;
}
