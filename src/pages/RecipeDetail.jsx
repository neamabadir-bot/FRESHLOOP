// One recipe: ingredients (what the user has and what is missing) and preparation steps.
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Check, Clock, Info, Loader2, ShoppingBasket, Users } from 'lucide-react';
import { api } from '../api.js';
import { useI18n } from '../i18n.jsx';
import { StatusBadge, TopBar } from '../components/ui.jsx';
import { qtyText } from '../lib/format.js';

export default function RecipeDetail() {
  const { id } = useParams();
  const { t, lang } = useI18n();
  const [recipe, setRecipe] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    api(`/recipes/${id}`).then((d) => setRecipe(d.recipe)).catch((e) => setError(e.code));
  }, [id]);

  if (error) {
    return (
      <main className="screen">
        <TopBar title="" back />
        <div className="empty">{error === 'not_found' ? t('recipeNotFound') : t('err_generic')}</div>
      </main>
    );
  }
  if (!recipe) return <div className="loading"><Loader2 className="spin" /></div>;

  const have = recipe.ingredients.filter((i) => i.item);
  const missing = recipe.ingredients.filter((i) => !i.item && !i.optional && !i.staple);
  const optional = recipe.ingredients.filter((i) => !i.item && i.optional);
  const staples = recipe.ingredients.filter((i) => !i.item && i.staple);
  const pastBestBefore = have.some((i) => i.item.expiry_type === 'best_before' && i.item.days_left !== null && i.item.days_left < 0);

  const plain = (list) => (
    <ul className="ingredients">
      {list.map((i) => (
        <li key={i.key}>
          <span className="item-main">{i.name[lang]}</span>
          <span className="muted small">{i.amount[lang]}</span>
        </li>
      ))}
    </ul>
  );

  return (
    <main className="screen">
      <TopBar title={recipe.title[lang]} back />
      <div className="stack">
        <div className="row muted small">
          <span className="recipe-time"><Clock size={16} /> {t('minutes', { n: recipe.minutes })}</span>
          <span className="recipe-time"><Users size={16} /> {t('servings', { n: recipe.servings })}</span>
        </div>

        {pastBestBefore && <div className="info warn"><Info size={18} /><span>{t('infoBestBefore')}</span></div>}

        <section className="card">
          <h3 className="card-title"><Check size={18} /> {t('youHave')}</h3>
          {have.length ? (
            <ul className="ingredients">
              {have.map((i) => (
                <li key={i.key}>
                  <Link to={`/items/${i.item.id}`} className="item-main">
                    <b>{i.item.name}</b>
                    <span className="item-meta">{t('needHave', { need: i.amount[lang], have: qtyText(i.item, t) })}</span>
                  </Link>
                  <StatusBadge item={i.item} />
                </li>
              ))}
            </ul>
          ) : (
            <p className="muted small">{t('haveNone')}</p>
          )}
        </section>

        <section className="card">
          <h3 className="card-title"><ShoppingBasket size={18} /> {t('missingTitle')}</h3>
          {missing.length ? plain(missing) : <p className="muted small">{t('haveAll')}</p>}
          {optional.length > 0 && (
            <>
              <h4 className="card-sub">{t('optionalTitle')}</h4>
              {plain(optional)}
            </>
          )}
          {staples.length > 0 && (
            <>
              <h4 className="card-sub">{t('staplesTitle')}</h4>
              {plain(staples)}
            </>
          )}
        </section>

        <section className="card">
          <h3 className="card-title">{t('preparation')}</h3>
          <ol className="steps">
            {recipe.steps[lang].map((s) => <li key={s}>{s}</li>)}
          </ol>
        </section>

        <p className="muted small">{t('recipeNote')}</p>
      </div>
    </main>
  );
}
