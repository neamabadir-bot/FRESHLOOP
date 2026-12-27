import { Link } from 'react-router-dom';
import { ChevronRight, Clock } from 'lucide-react';
import { useI18n } from '../i18n.jsx';

/** One suggested recipe: what it uses up, and what is missing. */
export default function RecipeCard({ recipe }) {
  const { t, lang } = useI18n();
  const soon = [...new Set(recipe.uses_soon.map((i) => i.name))];
  return (
    <Link to={`/recipes/${recipe.id}`} className="recipe-card">
      <div className="item-main">
        <div className="recipe-title">
          <b>{recipe.title[lang]}</b>
          <span className="muted small recipe-time"><Clock size={14} /> {t('minutes', { n: recipe.minutes })}</span>
        </div>
        <div className="chips recipe-tags">
          {soon.length > 0 && <span className="badge expiring">{t('usesSoon', { items: soon.join(', ') })}</span>}
          {recipe.missing.length === 0 && <span className="badge">{t('haveAll')}</span>}
        </div>
        {recipe.missing.length > 0 && (
          <div className="item-meta">{t('missingList', { items: recipe.missing.map((m) => m[lang]).join(', ') })}</div>
        )}
      </div>
      <ChevronRight size={18} className="flip-rtl" color="var(--ink-3)" />
    </Link>
  );
}
