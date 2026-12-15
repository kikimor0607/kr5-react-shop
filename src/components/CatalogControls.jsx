import { CATEGORY_LABELS } from '../data/categories';

export default function CatalogControls({ filters, onChange, onReset }) {
  return (
    <div className="controls">
      <label>Поиск по названию
        <input type="search" value={filters.search} onChange={event => onChange('search', event.target.value)} />
      </label>
      <label>Категория
        <select value={filters.category} onChange={event => onChange('category', event.target.value)}>
          <option value="all">Все категории</option>
          {Object.entries(CATEGORY_LABELS).map(([id, name]) => <option key={id} value={id}>{name}</option>)}
        </select>
      </label>
      <label>Сортировка
        <select value={filters.sort} onChange={event => onChange('sort', event.target.value)}>
          <option value="default">По умолчанию</option><option value="asc">Сначала дешевле</option>
          <option value="desc">Сначала дороже</option><option value="title">По названию</option>
        </select>
      </label>
      <button className="button secondary" onClick={onReset}>Сбросить</button>
    </div>
  );
}
