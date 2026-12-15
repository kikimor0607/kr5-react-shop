import Button from '@mui/material/Button';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import Select from '@mui/material/Select';
import TextField from '@mui/material/TextField';
import { CATEGORY_LABELS } from '../data/categories';

export default function CatalogControls({ filters, onChange, onReset }) {
  return (
    <div className="controls">
      <TextField id="catalog-search" size="small" label="Поиск по названию" type="search" value={filters.search} onChange={event => onChange('search', event.target.value)} />
      <FormControl size="small">
        <InputLabel htmlFor="catalog-category" shrink>Категория</InputLabel>
        <Select native id="catalog-category" label="Категория" value={filters.category} onChange={event => onChange('category', event.target.value)}>
          <option value="all">Все категории</option>
          {Object.entries(CATEGORY_LABELS).map(([id, name]) => <option key={id} value={id}>{name}</option>)}
        </Select>
      </FormControl>
      <FormControl size="small">
        <InputLabel htmlFor="catalog-sort" shrink>Сортировка</InputLabel>
        <Select native id="catalog-sort" label="Сортировка" value={filters.sort} onChange={event => onChange('sort', event.target.value)}>
          <option value="default">По умолчанию</option><option value="asc">Сначала дешевле</option>
          <option value="desc">Сначала дороже</option><option value="title">По названию</option>
        </Select>
      </FormControl>
      <Button variant="outlined" onClick={onReset}>Сбросить</Button>
    </div>
  );
}
