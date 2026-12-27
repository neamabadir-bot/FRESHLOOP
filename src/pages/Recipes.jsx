// Recipe suggestions based on the user's own inventory (spec section 8). Products close to their date come first.
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, ChefHat, Info, Loader2 } from 'lucide-react';
import { api } from '../api.js';
import { useI18n } from '../i18n.jsx';
import RecipeCard from '../components/RecipeCard.jsx';
import { TopBar } from '../components/ui.jsx';

const PAGE = 5;

export default function Recipes() {
  const { t } = useI18n();
  const [data, setData] = useState(null);
  const [error, setError] = useState(false);
  const [shown, setShown] = useState(PAGE);

  useEffect(() => {
    api('/recipes').then(setData).catch(() => setError(true));
  }, []);

  return (
    <main className="screen">
      <TopBar title={t('recipesTitle')} back />
      {error && <div className="error">{t('err_generic')}</div>}
      {!data && !error && <div className="loading"><Loader2 className="spin" /></div>}
      {data && (
        <div className="stack">
          {data.past_use_by.length > 0 && (
            <div className="info alert">
              <AlertTriangle size={18} />
              <span>{t('recipesPastUseBy', { items: data.past_use_by.map((i) => i.name).join(', ') })}</span>
            </div>
          )}
          {data.recipes.length ? (
            <>
              <div className="info">
                <Info size={18} />
                <span>{t('recipesIntro')}</span>
              </div>
              <div className="list">
                {data.recipes.slice(0, shown).map((r) => <RecipeCard key={r.id} recipe={r} />)}
              </div>
              {shown < data.recipes.length && (
                <button className="btn secondary" type="button" onClick={() => setShown(shown + PAGE)}>
                  {t('moreRecipes')}
                </button>
              )}
            </>
          ) : (
            <div className="empty">
              <ChefHat size={30} />
              <p>{t('noRecipes')}</p>
              <Link to="/items/new">{t('addProduct')}</Link>
            </div>
          )}
        </div>
      )}
    </main>
  );
}
