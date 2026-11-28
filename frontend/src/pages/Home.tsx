import {useEffect, useRef, useState} from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ChefHat,
  Clock3,
  Dices,
  Leaf,
  Share2,
  SlidersHorizontal,
  Sparkles,
  Users,
  UtensilsCrossed
} from 'lucide-react';
import {Link} from 'react-router-dom';
import {money, trackEvent} from '../api';
import {LoadState, RecipeCard} from '../components';
import {useResource, useStore} from '../context';
import {getRecipeNutrition, OFFICE_LUNCH_OPTIONS, type OfficeLunchOption} from '../nutrition';
import {RecipePhotoCredit, RecipeVisual} from '../recipe-art';
import './home.css';
import {
  getTasteProfile,
  openTasteOnboarding,
  PERSONA_DEFINITIONS,
  rankRecipesForYou,
  recordTasteSignal,
  subscribeTaste,
  type TasteProfile
} from '../taste';
import type {Recipe} from '../types';

const HERO_SPOTLIGHT_DISHES = [
  {id: 'thit-kho-trung', shortTitle: 'Thịt kho trứng'},
  {id: 'dau-hu-nhoi-thit-sot-ca', shortTitle: 'Đậu hũ dồn thịt'},
  {id: 'rau-muong-xao', shortTitle: 'Rau muống xào tỏi'}
];

const QUICK_MOODS = [
  {icon: UtensilsCrossed, title: 'Ăn trưa ngoài', sub: 'Ý tưởng món và tầm giá', to: '/assistant?mode=lunch'},
  {icon: Clock3, title: 'Nấu trong 20 phút', sub: 'Xem công thức nấu nhanh', to: '/recipes?filter=nhanh'},
  {icon: Leaf, title: 'Món ít dầu', sub: 'Xem nhóm món tham khảo', to: '/recipes?filter=eat-clean'},
  {
    icon: SlidersHorizontal,
    title: 'Ngân sách dưới 60k',
    sub: 'Nhờ trợ lý chọn theo nhu cầu',
    to: `/assistant?q=${encodeURIComponent('Gợi ý món ngon tiết kiệm dưới 60k cho 1 người')}`
  }
];

export function Home() {
  const recipes = useResource<Recipe[]>('/recipes');
  const {shareItem} = useStore();
  const [taste, setTaste] = useState<TasteProfile>(getTasteProfile);
  const [spotlightIdx, setSpotlightIdx] = useState(0);
  const [pickerMode, setPickerMode] = useState<'lunch' | 'cook'>('lunch');
  const [groupMode, setGroupMode] = useState(false);
  const [randomRecipe, setRandomRecipe] = useState<Recipe | null>(null);
  const [randomLunch, setRandomLunch] = useState<OfficeLunchOption>(OFFICE_LUNCH_OPTIONS[0]);

  useEffect(() => subscribeTaste(setTaste), []);

  const activeSpotlight = HERO_SPOTLIGHT_DISHES[spotlightIdx] || HERO_SPOTLIGHT_DISHES[0];
  const spotlightRecipe = (recipes.data || []).find(r => r.id === activeSpotlight.id);

  const featured = ['rau-muong-xao', 'thit-kho-trung', 'dau-hu-nhoi-thit-sot-ca'];
  const allRecipes = recipes.data || [];
  const hasPersonalization =
    Boolean(taste.persona) ||
    (taste.health_notes && taste.health_notes.length > 0) ||
    taste.liked_tags.length > 0 ||
    taste.disliked_ingredients.length > 0;
  const rankedForYou = rankRecipesForYou(allRecipes, taste);
  const personalizedTop = rankedForYou.slice(0, 6);
  const activePersona = PERSONA_DEFINITIONS.find(p => p.id === taste.persona);
  const displayedRecipe = randomRecipe || (hasPersonalization ? personalizedTop[0]?.recipe : allRecipes[0]) || null;
  const swipeStart = useRef<{x: number; y: number} | null>(null);
  const swipeHandled = useRef(false);

  function moveSpotlight(direction: number) {
    setSpotlightIdx(index => (index + direction + HERO_SPOTLIGHT_DISHES.length) % HERO_SPOTLIGHT_DISHES.length);
  }

  function pickRandom() {
    trackEvent(groupMode ? 'group_pick' : 'random_pick', pickerMode);
    if (pickerMode === 'lunch') {
      const pool = OFFICE_LUNCH_OPTIONS.filter(x => x.id !== randomLunch.id);
      setRandomLunch(pool[Math.floor(Math.random() * pool.length)]);
      return;
    }
    const candidateRecipes = hasPersonalization ? rankedForYou.map(x => x.recipe) : allRecipes;
    if (!candidateRecipes.length) return;
    if (displayedRecipe) {
      recordTasteSignal(displayedRecipe.tags || [], 'skip', displayedRecipe.id);
    }
    if (candidateRecipes.length === 1) {
      setRandomRecipe(candidateRecipes[0]);
      return;
    }
    const pool = displayedRecipe ? candidateRecipes.filter(r => r.id !== displayedRecipe.id) : candidateRecipes;
    setRandomRecipe(pool[Math.floor(Math.random() * pool.length)]);
  }

  return (
    <div className="home-page home-clarity supper-home">
      <section className="home-intro table-hero" aria-labelledby="hero-title">
        <div className="supper-copy">
          <button
            type="button"
            className="supper-taste"
            onClick={openTasteOnboarding}
            title="Tùy chỉnh hồ sơ khẩu vị & sức khỏe"
          >
            <Sparkles size={14} aria-hidden="true" />
            <span>
              {activePersona ? `${activePersona.title} · Đổi khẩu vị` : 'Chọn khẩu vị của bạn'}
            </span>
          </button>

          <h1 id="hero-title">Hôm nay ăn gì?</h1>
          <p className="supper-intro">Một món quen. Một bữa ngon. Một chút thảnh thơi khi về nhà.</p>
          <p className="supper-instruction">Chọn món bạn thích, xem cách nấu và ghi lại nguyên liệu cần mua.</p>

          <div className="home-intro-actions">
            <Link className="button primary" to="/recipes">
              <span>Xem công thức</span>
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <Link className="supper-secondary" to="/assistant">
              <Sparkles size={16} aria-hidden="true" />
              <span>Nhờ gợi ý theo nhu cầu</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="table-experience">
          <div
            className="table-stage"
            role="group"
            aria-label="Bàn ăn chọn món"
            onTouchStart={event => {
              swipeHandled.current = false;
              swipeStart.current = {x: event.touches[0].clientX, y: event.touches[0].clientY};
            }}
            onTouchEnd={event => {
              if (!swipeStart.current) return;
              const dx = event.changedTouches[0].clientX - swipeStart.current.x;
              const dy = event.changedTouches[0].clientY - swipeStart.current.y;
              if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) {
                swipeHandled.current = true;
                moveSpotlight(dx < 0 ? 1 : -1);
              }
              swipeStart.current = null;
            }}
            onTouchCancel={() => { swipeStart.current = null; }}
          >
            <span className="table-setting" aria-hidden="true" />
            {HERO_SPOTLIGHT_DISHES.map((dish, index) => {
              const offset = (index - spotlightIdx + HERO_SPOTLIGHT_DISHES.length) % HERO_SPOTLIGHT_DISHES.length;
              const position = offset === 0 ? 'center' : offset === 1 ? 'next' : 'previous';
              return (
                <button
                  type="button"
                  key={dish.id}
                  className={`table-dish table-dish-${position}`}
                  aria-label={`Chọn món nổi bật ${dish.shortTitle}`}
                  aria-pressed={position === 'center'}
                  onPointerDown={() => { swipeHandled.current = false; }}
                  onClick={event => {
                    if (swipeHandled.current && event.detail !== 0) {
                      swipeHandled.current = false;
                      return;
                    }
                    setSpotlightIdx(index);
                  }}
                >
                  <RecipeVisual recipe={{id: dish.id, name: dish.shortTitle}} decorative eager />
                </button>
              );
            })}
          </div>
          <div className="table-navigation">
            <button type="button" className="table-arrow" onClick={() => moveSpotlight(-1)} aria-label="Món trước"><ArrowLeft size={20} aria-hidden="true" /></button>
            <span>Chạm để đổi vị</span>
            <button type="button" className="table-arrow" onClick={() => moveSpotlight(1)} aria-label="Món tiếp theo"><ArrowRight size={20} aria-hidden="true" /></button>
          </div>
          <div className="supper-dish-note" aria-live="polite" aria-atomic="true">
            <div className="table-dish-copy" key={activeSpotlight.id}>
              <h2>{spotlightRecipe?.name || activeSpotlight.shortTitle}</h2>
              {spotlightRecipe && <p><Clock3 size={15} aria-hidden="true" /> {spotlightRecipe.minutes} phút <span>cho {spotlightRecipe.servings} người</span></p>}
            </div>
            <Link to={`/cook?ids=${activeSpotlight.id}`}>Nấu món này <ArrowRight size={17} aria-hidden="true" /></Link>
          </div>
        </div>
        <div className="supper-switcher" role="group" aria-label="Đổi món tiêu điểm">
          {HERO_SPOTLIGHT_DISHES.map((dish, idx) => (
            <button key={dish.id} type="button" aria-pressed={idx === spotlightIdx} onClick={() => setSpotlightIdx(idx)}>{dish.shortTitle}</button>
          ))}
        </div>
        <div className="supper-credits">{HERO_SPOTLIGHT_DISHES.map(dish => <RecipePhotoCredit key={dish.id} recipeId={dish.id} />)}</div>
      </section>

      <section className="section home-featured" aria-labelledby="recipes-title">
        <div className="section-heading">
          <h2 id="recipes-title">
            {hasPersonalization
              ? activePersona
                ? `Đề xuất chuẩn gu ${activePersona.title}`
                : 'Đề xuất chuẩn gu của bạn'
              : 'Món quen dễ bắt đầu'}
          </h2>
          <Link className="text-link" to={hasPersonalization ? '/recipes?filter=for-you' : '/recipes'}>
            Xem tất cả <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
        <LoadState {...recipes} />
        <div className="recipe-grid">
          {hasPersonalization
            ? personalizedTop.map(({recipe, matchReason}) => (
                <RecipeCard key={recipe.id} recipe={recipe} matchReason={matchReason} />
              ))
            : featured
                .map(id => allRecipes.find(r => r.id === id))
                .filter((r): r is Recipe => !!r)
                .map(r => <RecipeCard key={r.id} recipe={r} />)}
        </div>
      </section>

      <section className="quick-moods-section" aria-labelledby="moods-title">
        <div className="section-heading"><h2 id="moods-title">Chọn theo bữa của bạn</h2></div>
        <div className="quick-moods-grid">
          {QUICK_MOODS.map(({icon: Icon, title, sub, to}) => (
            <Link key={title} to={to} className="mood-card">
              <span className="mood-icon" aria-hidden="true"><Icon size={22} /></span>
              <div className="mood-copy"><strong>{title}</strong><small>{sub}</small></div>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          ))}
        </div>
      </section>

      <details className="home-picker-disclosure">
        <summary><Dices size={20} aria-hidden="true" /><span>Chọn ngẫu nhiên hoặc rủ đồng nghiệp</span></summary>
        <section className="random-picker-card" aria-labelledby="random-title">
          <div className="random-picker-copy">
            <h2 id="random-title">Thử một lựa chọn khác</h2>
            <p className="muted small">Chọn ngẫu nhiên từ danh sách tham khảo, rồi gửi món bạn thích cho nhóm.</p>
            <div className="picker-toggles">
              <div className="segmented-control" role="group" aria-label="Chế độ chọn món">
                <button type="button" aria-pressed={pickerMode === 'lunch'} className={pickerMode === 'lunch' ? 'active' : ''} onClick={() => setPickerMode('lunch')}>Trưa ăn ngoài</button>
                <button type="button" aria-pressed={pickerMode === 'cook'} className={pickerMode === 'cook' ? 'active' : ''} onClick={() => setPickerMode('cook')}>Tự nấu</button>
              </div>
              <button type="button" className={`icon-chip-btn ${groupMode ? 'active-group' : ''}`} aria-pressed={groupMode} onClick={() => setGroupMode(v => !v)}>
                <Users size={16} aria-hidden="true" /><span>{groupMode ? 'Đang chọn cho nhóm' : 'Chọn cho nhóm'}</span>
              </button>
            </div>
            <button type="button" className="button secondary picker-random-button" disabled={pickerMode === 'cook' && !allRecipes.length} onClick={pickRandom}>
              <Dices size={17} aria-hidden="true" /><span>{groupMode ? 'Chọn ngẫu nhiên cho nhóm' : 'Chọn ngẫu nhiên'}</span>
            </button>
          </div>

          {pickerMode === 'lunch' ? (
            <div className="random-picker-result">
              <div className="random-picker-thumb" aria-hidden="true"><UtensilsCrossed size={30} /></div>
              <div className="random-picker-info">
                <strong>{randomLunch.name}</strong>
                <p className="small muted">Khoảng {money(randomLunch.price)} · ~{randomLunch.kcal} kcal</p>
                <p className="small muted">Ý tưởng ăn trưa ngoài; giá và năng lượng chỉ tham khảo, không phải danh sách quán.</p>
                <div className="random-picker-actions">
                  <button type="button" className="button secondary small-button" onClick={() => void shareItem(
                    groupMode ? `Trưa nay nhóm mình thử ${randomLunch.name} nhé!` : `Trưa nay thử ${randomLunch.name} nhé!`,
                    `Giá tham khảo ~${money(randomLunch.price)} · ~${randomLunch.kcal} kcal.`,
                    '/assistant?mode=lunch'
                  )}>
                    <Share2 size={16} aria-hidden="true" /><span>{groupMode ? 'Gửi gợi ý cho nhóm' : 'Rủ đồng nghiệp'}</span>
                  </button>
                  <Link className="text-link" to="/assistant?mode=lunch">Xem gợi ý ăn trưa <ArrowRight size={15} aria-hidden="true" /></Link>
                </div>
              </div>
            </div>
          ) : displayedRecipe ? (
            <div className="random-picker-result">
              <div className="random-picker-thumb"><RecipeVisual recipe={displayedRecipe} className="recipe-photo-cover" decorative={true} /></div>
              <div className="random-picker-info">
                <strong>{displayedRecipe.name}</strong>
                <RecipePhotoCredit recipeId={displayedRecipe.id} />
                <p className="small muted">{displayedRecipe.minutes} phút · ~{getRecipeNutrition(displayedRecipe.id).kcal} kcal tham khảo</p>
                <div className="random-picker-actions">
                  <Link className="button secondary small-button" to={`/cook?ids=${displayedRecipe.id}`}><ChefHat size={16} aria-hidden="true" /><span>Xem cách nấu</span></Link>
                  <button type="button" className="icon-chip-btn" aria-label={`Chia sẻ món ${displayedRecipe.name}`} onClick={() => void shareItem(
                    groupMode ? `Nhóm mình thử ${displayedRecipe.name} nhé!` : `Hôm nay thử ${displayedRecipe.name} nhé!`,
                    `Công thức khoảng ${displayedRecipe.minutes} phút cho bữa tới.`,
                    `/cook?ids=${displayedRecipe.id}`
                  )}><Share2 size={16} aria-hidden="true" /><span>{groupMode ? 'Gửi gợi ý cho nhóm' : 'Chia sẻ'}</span></button>
                </div>
              </div>
            </div>
          ) : <p className="small muted">Chưa có công thức để chọn. Hãy thử tải lại danh sách ở phía trên.</p>}
        </section>
      </details>
      <p className="home-reference-note"><Sparkles size={16} aria-hidden="true" /> Gợi ý và chi phí tham khảo. Bạn tự chọn món và nguyên liệu phù hợp.</p>
    </div>
  );
}
