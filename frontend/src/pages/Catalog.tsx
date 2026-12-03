import {useEffect, useState} from 'react';
import {Link, useSearchParams} from 'react-router-dom';
import {ArrowRight, Sparkles} from 'lucide-react';
import {Empty, LoadState, PageTitle, RecipeCard} from '../components';
import {useResource} from '../context';
import {getRecipeNutrition} from '../nutrition';
import {RECIPE_PHOTOS} from '../recipe-photos';
import {getTasteProfile, rankRecipesForYou, subscribeTaste} from '../taste';
import type {Recipe} from '../types';

const PAGE_SIZE = 12;

const RECIPE_CATEGORIES = [
  {id: 'all', label: 'Tất cả món'},
  {id: 'cuoi-tuan', label: 'Món ngon cuối tuần'},
  {id: 'for-you', label: 'Hợp gu của bạn', icon: true},
  {id: 'nhanh', label: 'Nhanh gọn (≤ 20 phút)'},
  {id: 'eat-clean', label: 'Eat clean · Ít dầu'},
  {id: 'man', label: 'Món mặn'},
  {id: 'canh', label: 'Món canh'},
  {id: 'rau', label: 'Món rau & xào'}
];

function foldVietnamese(value: string) {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase();
}

export function Recipes() {
  const [params, setParams] = useSearchParams();
  const resource = useResource<Recipe[]>('/recipes');
  const filterParam = params.get('filter') || 'all';
  const queryParam = foldVietnamese((params.get('q') || '').trim());
  const resultKey = `${filterParam}|${queryParam}`;
  const [pageState, setPageState] = useState({key: resultKey, count: PAGE_SIZE});
  if (pageState.key !== resultKey) {
    setPageState({key: resultKey, count: PAGE_SIZE});
  }
  const visibleCount = pageState.key === resultKey ? pageState.count : PAGE_SIZE;

  const [taste, setTaste] = useState(getTasteProfile);
  useEffect(() => subscribeTaste(setTaste), []);

  const allRecipes = resource.data || [];
  const rankedMap = new Map(rankRecipesForYou(allRecipes, taste).map((item, idx) => [item.recipe.id, {...item, rank: idx}]));
  const filteredRecipes = allRecipes
    .filter(r => {
      const matchesQuery =
        !queryParam ||
        foldVietnamese(r.name).includes(queryParam) ||
        foldVietnamese(r.description).includes(queryParam) ||
        r.tags?.some(t => foldVietnamese(t).includes(queryParam));
      if (!matchesQuery) return false;
      if (filterParam === 'for-you') return rankedMap.has(r.id);
      if (filterParam === 'all') return true;
      if (filterParam === 'cuoi-tuan') return r.tags?.includes('cuối tuần');
      if (filterParam === 'eat-clean') return !!getRecipeNutrition(r.id).eatClean;
      if (filterParam === 'man') return r.tags?.some(t => ['món mặn', 'gà', 'bò', 'heo', 'thịt', 'cá', 'vịt', 'ếch'].includes(t));
      if (filterParam === 'canh') return r.tags?.includes('canh');
      if (filterParam === 'rau') return r.tags?.includes('rau') || r.name.toLowerCase().includes('rau') || r.name.toLowerCase().includes('salad');
      if (filterParam === 'nhanh') return r.minutes <= 20;
      return true;
    })
    .sort((a, b) => {
      if (filterParam === 'for-you') {
        return (rankedMap.get(a.id)?.rank ?? 999) - (rankedMap.get(b.id)?.rank ?? 999);
      }
      return (Object.hasOwn(RECIPE_PHOTOS, b.id) ? 1 : 0) - (Object.hasOwn(RECIPE_PHOTOS, a.id) ? 1 : 0);
    });

  function setFilter(next: string) {
    const nextParams = new URLSearchParams(params);
    if (next === 'all') nextParams.delete('filter');
    else nextParams.set('filter', next);
    setParams(nextParams);
  }

  return (
    <div className="recipes-page">
      <PageTitle
        eyebrow="Góc bếp văn phòng"
        title="Hôm nay nấu món gì?"
        description={queryParam ? `Kết quả tìm kiếm cho “${params.get('q')}”` : 'Chọn nhanh món phù hợp với thời gian và khẩu vị của bạn.'}
      />

      <div className="recipes-assistant-banner">
        <div className="recipes-assistant-text">
          <Sparkles size={18} className="text-emerald" aria-hidden="true" />
          <span>Bạn cần gợi ý theo ngân sách hoặc số người?</span>
        </div>
        <Link className="text-link" to="/assistant">
          <span>Hỏi trợ lý AI</span>
          <ArrowRight size={14} aria-hidden="true" />
        </Link>
      </div>

      <div className="filter-row" role="group" aria-label="Lọc theo loại món">
        {RECIPE_CATEGORIES.map(c => (
          <button
            key={c.id}
            type="button"
            aria-pressed={filterParam === c.id}
            className={`chip ${filterParam === c.id ? 'active' : ''}`}
            onClick={() => setFilter(c.id)}
          >
            {c.icon && <Sparkles size={13} aria-hidden="true" />}
            <span>{c.label}</span>
          </button>
        ))}
        {queryParam && (
          <button
            type="button"
            className="chip"
            onClick={() => {
              const nextParams = new URLSearchParams(params);
              nextParams.delete('q');
              setParams(nextParams);
            }}
          >
            Xóa tìm kiếm “{params.get('q')}” ✕
          </button>
        )}
      </div>

      <LoadState {...resource} />

      {resource.data && !resource.loading && (
        <>
          <div className="list-meta">
            <span className="list-count" aria-live="polite">
              Đang xem <strong>{Math.min(visibleCount, filteredRecipes.length)}</strong> / {filteredRecipes.length} công thức
            </span>
            <span className="list-subtext">Định lượng tự tính theo khẩu phần</span>
          </div>

          {filteredRecipes.length > 0 ? (
            <>
              <div className="recipe-grid">
                {filteredRecipes.slice(0, visibleCount).map((r, index) => (
                  <RecipeCard
                    key={r.id}
                    recipe={r}
                    matchReason={filterParam === 'for-you' ? rankedMap.get(r.id)?.matchReason : undefined}
                    eager={index < 4}
                  />
                ))}
              </div>
              {visibleCount < filteredRecipes.length && (
                <div className="load-more-row">
                  <button
                    type="button"
                    className="load-more-button"
                    onClick={() => setPageState({key: resultKey, count: visibleCount + PAGE_SIZE})}
                  >
                    Xem thêm {Math.min(PAGE_SIZE, filteredRecipes.length - visibleCount)} công thức
                  </button>
                </div>
              )}
            </>
          ) : (
            <Empty
              title="Chưa thấy công thức phù hợp"
              text="Hãy thử chọn nhóm món khác hoặc nhờ trợ lý AI gợi ý theo nhu cầu của bạn nhé."
              to="/assistant"
              label="Hỏi trợ lý món ăn"
            />
          )}
        </>
      )}
    </div>
  );
}
