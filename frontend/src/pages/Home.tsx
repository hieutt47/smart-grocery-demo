import {useEffect, useRef, useState} from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ChefHat,
  Clock3,
  Dices,
  Flame,
  Leaf,
  Share2,
  SlidersHorizontal,
  Sparkles,
  Users,
  UtensilsCrossed
} from 'lucide-react';
import {motion, useReducedMotion} from 'motion/react';
import {Link} from 'react-router-dom';
import {money, trackEvent} from '../api';
import {LoadState, RecipeCard} from '../components';
import {useResource, useStore} from '../context';
import {getRecipeNutrition, OFFICE_LUNCH_OPTIONS, type OfficeLunchOption} from '../nutrition';
import {RecipeVisual} from '../recipe-art';
import {RECIPE_PHOTOS} from '../recipe-photos';
import {ParallaxFrame, ScrollReveal} from '../reveal';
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
  {
    id: 'thit-kho-trung',
    shortTitle: 'Thịt kho trứng',
    cravingNote: 'Ba chỉ mềm tan · Trứng thấm nước dừa óng ả',
    kcal: 540,
    minutes: 40
  },
  {
    id: 'dau-hu-nhoi-thit-sot-ca',
    shortTitle: 'Đậu hũ dồn thịt',
    cravingNote: 'Đậu hũ non mềm bùi · Sốt cà chua chín đỏ sánh quyện',
    kcal: 340,
    minutes: 25
  },
  {
    id: 'rau-muong-xao',
    shortTitle: 'Rau muống xào tỏi',
    cravingNote: 'Rau muống xanh giòn · Dậy hương tỏi phi vàng thơm',
    kcal: 150,
    minutes: 10
  }
];

const CRAVE_GALLERY_DISHES = [
  {
    id: 'tom-rim-man-ngot',
    name: 'Tôm rim mặn ngọt',
    eyebrow: 'Bắt cơm',
    craving: 'Tôm săn giòn quyện sốt caramel hổ phách và tỏi phi thơm nức.',
    minutes: 15,
    kcal: 310,
    tags: ['tôm', 'món mặn', 'nhanh']
  },
  {
    id: 'bo-xao-ca-chua',
    name: 'Bò xào cà chua',
    eyebrow: 'Mềm mọng',
    craving: 'Thăn bò xào lửa lớn giữ trọn độ ngọt, thấm sốt cà chua tiêu đen.',
    minutes: 15,
    kcal: 380,
    tags: ['bò', 'eat-clean', 'nhanh']
  },
  {
    id: 'uc-ga-ap-chao-bong-cai',
    name: 'Ức gà áp chảo bông cải',
    eyebrow: 'Eat clean',
    craving: 'Ức gà áp chảo vàng nhẹ mọng nước kèm bông cải xanh giòn.',
    minutes: 15,
    kcal: 330,
    tags: ['gà', 'eat-clean', 'rau']
  },
  {
    id: 'canh-bi-tom',
    name: 'Canh bí đỏ nấu tôm',
    eyebrow: 'Ấm nóng',
    craving: 'Bát canh bí đỏ sánh bùi, tôm tươi ngọt nước ấm áp chiều về.',
    minutes: 20,
    kcal: 190,
    tags: ['canh', 'tôm', 'eat-clean']
  },
  {
    id: 'ca-basa-ap-chao-chanh',
    name: 'Cá basa áp chảo sốt chanh',
    eyebrow: 'Ít ngấy',
    craving: 'Phi lê cá áp chảo vàng ruộm rưới sốt bơ chanh thì là thơm mát.',
    minutes: 20,
    kcal: 310,
    tags: ['cá', 'eat-clean']
  },
  {
    id: 'trung-cuon-rau-cu',
    name: 'Trứng cuộn rau củ',
    eyebrow: 'Gọn 10p',
    craving: 'Lớp trứng vàng ươm cuộn cà rốt hành lá mềm mịn dễ ăn.',
    minutes: 10,
    kcal: 230,
    tags: ['trứng', 'nhanh', 'eat-clean']
  }
];

const WEEKEND_SHOWCASE_DISHES = [
  {id: 'suon-xao-chua-ngot', name: 'Sườn xào chua ngọt', meta: '35 phút · Đậm đà đưa cơm', tag: 'Món mặn'},
  {id: 'nem-ran-ha-noi', name: 'Nem rán Hà Nội', meta: '45 phút · Giòn rụm mâm cỗ', tag: 'Cuối tuần'},
  {id: 'bun-cha-nuong', name: 'Bún chả nướng', meta: '40 phút · Than hoa dậy vị', tag: 'Bún phở'},
  {id: 'vit-om-sau', name: 'Vịt om sấu', meta: '50 phút · Thanh chua khoai sọ', tag: 'Cuối tuần'},
  {id: 'bo-luc-lac-ot-chuong', name: 'Bò lúc lắc ớt chuông', meta: '25 phút · Xào lửa lớn', tag: 'Món nhanh'},
  {id: 'ga-nuong-mat-ong', name: 'Gà nướng mật ong', meta: '45 phút · Da giòn óng ả', tag: 'Tiệc nhỏ'}
] as const;

const QUICK_MOODS = [
  {icon: UtensilsCrossed, title: 'Ăn trưa ngoài', sub: 'Ý tưởng & tầm giá', to: '/assistant?mode=lunch'},
  {icon: Clock3, title: 'Nấu trong 20 phút', sub: 'Công thức nhanh', to: '/recipes?filter=nhanh'},
  {icon: Leaf, title: 'Món ít dầu', sub: 'Thanh nhẹ ít béo', to: '/recipes?filter=eat-clean'},
  {
    icon: SlidersHorizontal,
    title: 'Ngân sách dưới 60k',
    sub: 'AI chọn theo ví',
    to: `/assistant?q=${encodeURIComponent('Gợi ý món ngon tiết kiệm dưới 60k cho 1 người')}`
  }
];

const CRAVING_PROMPTS = [
  {label: 'Thèm món mặn đưa cơm', q: 'Hôm nay rất đói, gợi ý món mặn đậm đà đưa cơm cho 2 người'},
  {label: 'Nấu gọn 15 phút', q: 'Mình đang vội, gợi ý món nấu nhanh dưới 15 phút'},
  {label: 'Canh nóng thanh mát', q: 'Gợi ý món canh nóng thanh mát dễ ăn tối nay'}
];

function getMealGreeting(): string {
  const hour = new Date().getHours();
  if (hour >= 5 && hour <= 10) return 'Chào buổi sáng';
  if (hour >= 11 && hour <= 13) return 'Bữa trưa sẵn sàng';
  if (hour >= 14 && hour <= 17) return 'Gợi ý bữa chiều';
  return 'Bữa tối ấm bụng';
}

export function Home() {
  const recipes = useResource<Recipe[]>('/recipes');
  const {shareItem} = useStore();
  const reducedMotion = useReducedMotion();
  const [taste, setTaste] = useState<TasteProfile>(getTasteProfile);
  const [spotlightIdx, setSpotlightIdx] = useState(0);
  const [pickerMode, setPickerMode] = useState<'lunch' | 'cook'>('lunch');
  const [groupMode, setGroupMode] = useState(false);
  const [randomRecipe, setRandomRecipe] = useState<Recipe | null>(null);
  const [randomLunch, setRandomLunch] = useState<OfficeLunchOption>(OFFICE_LUNCH_OPTIONS[0]);

  useEffect(() => subscribeTaste(setTaste), []);

  const greeting = getMealGreeting();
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

  const featuredList = hasPersonalization
    ? personalizedTop.map(({recipe, matchReason}) => ({recipe, matchReason}))
    : featured
        .map(id => allRecipes.find(r => r.id === id))
        .filter((r): r is Recipe => !!r)
        .map(recipe => ({recipe, matchReason: undefined}));

  return (
    <div className="home-page home-clarity supper-home">
      <section className="home-intro table-hero" aria-labelledby="hero-title">
        <div className="hero-atmosphere" aria-hidden="true">
          <span className="hero-orb hero-orb-green" />
          <span className="hero-orb hero-orb-sun" />
          <svg className="hero-botanical-art" viewBox="0 0 320 320" fill="none">
            <path
              d="M278 24C214 34 158 76 132 146C108 210 120 264 146 300"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            <path
              d="M148 118C186 122 228 106 254 74C212 72 172 86 148 118Z"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            <path
              d="M132 178C178 184 226 164 256 126C208 124 164 142 132 178Z"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            <path
              d="M126 238C174 242 216 220 242 184C198 184 156 202 126 238Z"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <div className="supper-copy">
          <div className="hero-top-meta">
            <span className="hero-greeting-pill">{greeting}</span>
            <button
              type="button"
              className="supper-taste"
              onClick={openTasteOnboarding}
              title="Tùy chỉnh hồ sơ khẩu vị & sức khỏe"
            >
              <Sparkles size={13} aria-hidden="true" />
              <span>
                {activePersona ? `${activePersona.title} · Đổi khẩu vị` : 'Chọn khẩu vị của bạn'}
              </span>
            </button>
          </div>

          <h1 id="hero-title">Hôm nay ăn gì?</h1>
          <p className="supper-intro">Chọn món hợp gu, xem cách nấu từng bước và lên checklist đi chợ trong 1 chạm.</p>

          <div className="home-intro-actions">
            <Link className="button primary" to="/recipes">
              <span>Xem công thức</span>
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
            <Link className="supper-secondary" to="/assistant">
              <Sparkles size={15} aria-hidden="true" />
              <span>Nhờ gợi ý theo nhu cầu</span>
            </Link>
          </div>

          <div className="supper-switcher" role="group" aria-label="Đổi món tiêu điểm">
            {HERO_SPOTLIGHT_DISHES.map((dish, idx) => {
              const isSelected = idx === spotlightIdx;
              return (
                <button
                  key={dish.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setSpotlightIdx(idx)}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="hero-switcher-pill"
                      className="supper-switcher-bg"
                      aria-hidden="true"
                      transition={
                        reducedMotion
                          ? {duration: 0}
                          : {type: 'spring', stiffness: 420, damping: 32}
                      }
                    />
                  )}
                  {RECIPE_PHOTOS[dish.id]?.small && (
                    <img
                      src={RECIPE_PHOTOS[dish.id].small}
                      alt=""
                      aria-hidden="true"
                      className="switcher-thumb"
                      width={28}
                      height={28}
                    />
                  )}
                  <span className="supper-switcher-label">{dish.shortTitle}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="table-experience">
          <div className="spotlight-story-bars" aria-hidden="true">
            {HERO_SPOTLIGHT_DISHES.map((dish, idx) => (
              <span
                key={dish.id}
                className={
                  idx === spotlightIdx
                    ? 'story-bar is-active'
                    : idx < spotlightIdx
                      ? 'story-bar is-done'
                      : 'story-bar'
                }
              />
            ))}
          </div>
          <span className="spotlight-corner-badge" aria-hidden="true">
            <Flame size={12} /> Gợi ý hôm nay
          </span>

          <div
            className="table-stage"
            role="group"
            aria-label="Món nổi bật hôm nay"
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

          <div className="supper-dish-note" aria-live="polite" aria-atomic="true">
            <div className="table-dish-copy" key={activeSpotlight.id}>
              <h2>{spotlightRecipe?.name || activeSpotlight.shortTitle}</h2>
              <p className="supper-craving-line">{activeSpotlight.cravingNote}</p>
              {spotlightRecipe && (
                <p className="supper-dish-meta">
                  <Clock3 size={14} aria-hidden="true" /> {spotlightRecipe.minutes} phút · cho {spotlightRecipe.servings} người · ~{activeSpotlight.kcal} kcal
                </p>
              )}
            </div>

            <div className="supper-note-controls">
              <div className="table-navigation">
                <button type="button" className="table-arrow" onClick={() => moveSpotlight(-1)} aria-label="Món trước">
                  <ArrowLeft size={16} aria-hidden="true" />
                </button>
                <button type="button" className="table-arrow" onClick={() => moveSpotlight(1)} aria-label="Món tiếp theo">
                  <ArrowRight size={16} aria-hidden="true" />
                </button>
              </div>
              <Link to={`/cook?ids=${activeSpotlight.id}`}>
                <span>Nấu món này</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="quick-moods-section" aria-labelledby="moods-title">
        <div className="section-heading quick-moods-heading">
          <h2 id="moods-title">Chọn theo bữa của bạn</h2>
        </div>
        <div className="quick-moods-grid">
          {QUICK_MOODS.map(({icon: Icon, title, sub, to}, idx) => (
            <Link key={title} to={to} className={`mood-card mood-card-${idx}`}>
              <span className="mood-icon" aria-hidden="true"><Icon size={20} /></span>
              <div className="mood-copy">
                <strong>{title}</strong>
                <small>{sub}</small>
              </div>
              <ArrowRight size={15} className="mood-arrow" aria-hidden="true" />
            </Link>
          ))}
        </div>
      </section>

      <section className="section weekend-reel-section" aria-labelledby="weekend-reel-title">
        <div className="section-heading">
          <div>
            <span className="eyebrow">
              <Sparkles size={13} aria-hidden="true" />
              <span>BỘ SƯU TẬP MỚI</span>
            </span>
            <h2 id="weekend-reel-title">Món ngon cuối tuần</h2>
          </div>
          <Link className="text-link" to="/recipes">
            Xem tất cả <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
        <div className="weekend-reel-track">
          {WEEKEND_SHOWCASE_DISHES.map(dish => {
            const photo = RECIPE_PHOTOS[dish.id];
            return (
              <Link
                key={dish.id}
                to={`/cook?ids=${dish.id}`}
                className="weekend-reel-card"
              >
                <div className="weekend-reel-media">
                  {photo ? (
                    <img
                      src={photo.small}
                      alt={dish.name}
                      width={photo.smallWidth}
                      height={photo.height}
                      loading="lazy"
                    />
                  ) : (
                    <RecipeVisual recipe={{id: dish.id, name: dish.name}} decorative />
                  )}
                  <span className="weekend-reel-badge">{dish.tag}</span>
                </div>
                <div className="weekend-reel-body">
                  <strong>{dish.name}</strong>
                  <span>{dish.meta}</span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="section crave-gallery-section" aria-labelledby="crave-title">
        <div className="section-heading crave-gallery-heading">
          <div>
            <span className="eyebrow crave-eyebrow">
              <Flame size={13} aria-hidden="true" />
              <span>GỢI CƠN THÈM HÔM NAY</span>
            </span>
            <h2 id="crave-title">Món ngon nhìn là muốn vào bếp</h2>
          </div>
          <Link className="text-link crave-see-all" to="/recipes">
            Kho {allRecipes.length || 72} món <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>

        <div className="crave-bento-grid">
          {CRAVE_GALLERY_DISHES.map((dish, idx) => (
            <ScrollReveal
              key={dish.id}
              variant="photo"
              delay={idx * 65}
              className={`crave-slot crave-slot-${idx}`}
            >
              <Link
                to={`/cook?ids=${dish.id}`}
                className="crave-card"
                onClick={() => recordTasteSignal(dish.tags, 'view', dish.id)}
              >
                <div className="crave-card-media">
                  <ParallaxFrame>
                    <RecipeVisual recipe={{id: dish.id, name: dish.name}} decorative />
                  </ParallaxFrame>
                  <div className="crave-card-scrim" aria-hidden="true" />
                </div>
                <span className="crave-card-meta">
                  <Clock3 size={11} aria-hidden="true" /> {dish.minutes}p · ~{dish.kcal} kcal
                </span>
                <div className="crave-card-content">
                  <span className="crave-card-eyebrow">{dish.eyebrow}</span>
                  <h3>{dish.name}</h3>
                  <p>{dish.craving}</p>
                </div>
              </Link>
            </ScrollReveal>
          ))}
        </div>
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
            Xem tất cả <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
        <LoadState {...recipes} />
        <div className="recipe-grid">
          {featuredList.map(({recipe, matchReason}, idx) => (
            <ScrollReveal key={recipe.id} variant="soft" delay={idx * 70}>
              <RecipeCard recipe={recipe} matchReason={matchReason} eager />
            </ScrollReveal>
          ))}
        </div>
      </section>

      <section className="crave-ai-strip" aria-labelledby="crave-ai-title">
        <div className="crave-ai-copy">
          <span className="crave-ai-kicker">
            <Sparkles size={13} aria-hidden="true" />
            <span>Trợ lý AI gợi món</span>
          </span>
          <h2 id="crave-ai-title">Đang bí ý tưởng? Nói ngay cơn thèm của bạn</h2>
          <p>Gợi ý đúng khẩu vị, hợp túi tiền và tự trừ gia vị sẵn có.</p>
        </div>
        <div className="crave-ai-chips">
          {CRAVING_PROMPTS.map(item => (
            <Link
              key={item.label}
              to={`/assistant?q=${encodeURIComponent(item.q)}`}
              className="crave-ai-chip"
            >
              <span>{item.label}</span>
              <ArrowRight size={14} aria-hidden="true" />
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
      <p className="home-reference-note"><Sparkles size={15} aria-hidden="true" /> Gợi ý và chi phí tham khảo. Bạn tự chọn món và nguyên liệu phù hợp.</p>
    </div>
  );
}
