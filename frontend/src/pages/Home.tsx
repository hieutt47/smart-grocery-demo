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
import {RecipePhotoCredit, RecipeVisual} from '../recipe-art';
import {ParallaxFrame, ScrollReveal} from '../reveal';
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
    eyebrow: 'Bắt cơm tuyệt đối',
    craving: 'Tôm săn giòn quyện sốt caramel hổ phách và tỏi phi thơm nức, cực hao cơm.',
    minutes: 15,
    kcal: 310,
    tags: ['tôm', 'món mặn', 'nhanh']
  },
  {
    id: 'bo-xao-ca-chua',
    name: 'Bò xào cà chua',
    eyebrow: 'Thịt mềm mọng vị',
    craving: 'Thăn bò xào lửa lớn giữ trọn độ ngọt, thấm sốt cà chua chín đỏ và tiêu đen.',
    minutes: 15,
    kcal: 380,
    tags: ['bò', 'eat-clean', 'nhanh']
  },
  {
    id: 'uc-ga-ap-chao-bong-cai',
    name: 'Ức gà áp chảo bông cải',
    eyebrow: 'Eat clean ngon miệng',
    craving: 'Ức gà áp chảo vàng nhẹ mọng nước kèm bông cải xanh giòn, sốt tiêu đen dịu.',
    minutes: 15,
    kcal: 330,
    tags: ['gà', 'eat-clean', 'rau']
  },
  {
    id: 'canh-bi-tom',
    name: 'Canh bí đỏ nấu tôm',
    eyebrow: 'Ấm nóng thanh ngọt',
    craving: 'Bát canh bí đỏ sánh bùi, tôm tươi ngọt nước bốc khói ấm áp chiều về.',
    minutes: 20,
    kcal: 190,
    tags: ['canh', 'tôm', 'eat-clean']
  },
  {
    id: 'ca-basa-ap-chao-chanh',
    name: 'Cá basa áp chảo sốt chanh',
    eyebrow: 'Giòn da mềm thịt',
    craving: 'Phi lê cá áp chảo vàng ruộm rưới sốt bơ chanh thì là thơm mát không ngấy.',
    minutes: 20,
    kcal: 310,
    tags: ['cá', 'eat-clean']
  },
  {
    id: 'trung-cuon-rau-cu',
    name: 'Trứng cuộn rau củ',
    eyebrow: '10 phút gọn nhẹ',
    craving: 'Lớp trứng vàng ươm cuộn cà rốt hành lá rực rỡ, mềm mịn dễ ăn mọi lứa tuổi.',
    minutes: 10,
    kcal: 230,
    tags: ['trứng', 'nhanh', 'eat-clean']
  }
];

const EDITORIAL_MARQUEE_ITEMS = [
  'Cơm nhà 15 phút',
  'Ít dầu thanh đạm',
  'Tôm rim bắt cơm',
  'Canh nóng chiều về',
  'Checklist đi chợ 1 chạm',
  'Gợi ý AI theo ngân sách'
];

const QUICK_MOODS = [
  {icon: UtensilsCrossed, num: '01', title: 'Ăn trưa ngoài', sub: 'Ý tưởng món và tầm giá', to: '/assistant?mode=lunch'},
  {icon: Clock3, num: '02', title: 'Nấu trong 20 phút', sub: 'Xem công thức nấu nhanh', to: '/recipes?filter=nhanh'},
  {icon: Leaf, num: '03', title: 'Món ít dầu', sub: 'Xem nhóm món tham khảo', to: '/recipes?filter=eat-clean'},
  {
    icon: SlidersHorizontal,
    num: '04',
    title: 'Ngân sách dưới 60k',
    sub: 'Nhờ trợ lý chọn theo nhu cầu',
    to: `/assistant?q=${encodeURIComponent('Gợi ý món ngon tiết kiệm dưới 60k cho 1 người')}`
  }
];

const CRAVING_PROMPTS = [
  {label: 'Thèm món mặn đưa cơm', q: 'Hôm nay rất đói, gợi ý món mặn đậm đà đưa cơm cho 2 người'},
  {label: 'Nấu gọn 15 phút', q: 'Mình đang vội, gợi ý món nấu nhanh dưới 15 phút'},
  {label: 'Canh nóng thanh mát', q: 'Gợi ý món canh nóng thanh mát dễ ăn tối nay'}
];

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
        <div className="table-hero-grid">
          <motion.div
            className="supper-copy"
            initial={reducedMotion ? false : {opacity: 0, y: 18}}
            animate={{opacity: 1, y: 0}}
            transition={reducedMotion ? {duration: 0} : {duration: 0.6, ease: [0.22, 1, 0.36, 1]}}
          >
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

            <h1 id="hero-title">
              <span className="hero-title-main">Hôm nay ăn gì?</span>
              <span className="hero-italic-line">
                <span className="hero-editorial-italic">
                  Ngon từ điều giản dị.
                  <svg
                    className="hero-coral-underline"
                    viewBox="0 0 280 16"
                    fill="none"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M3 11.5C68 4.2 178 2.8 277 9.5"
                      stroke="currentColor"
                      strokeWidth="4.2"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </span>
            </h1>

            <p className="supper-intro">Một món quen ấm nóng. Một mâm cơm vừa ý. Một chút thảnh thơi khi về nhà.</p>
            <p className="supper-instruction">Chọn món đánh thức vị giác của bạn, xem cách nấu từng bước và lên checklist đi chợ trong 1 chạm.</p>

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

            <div className="hero-proof-row" aria-hidden="true">
              <span>60+ công thức chuẩn vị</span>
              <i className="hero-proof-dot" />
              <span>15–30 phút vào bếp</span>
              <i className="hero-proof-dot" />
              <span>Tự trừ gia vị sẵn có</span>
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
                    <span className="supper-switcher-label">{dish.shortTitle}</span>
                  </button>
                );
              })}
            </div>
          </motion.div>

          <div className="table-experience">
            <span className="hero-sage-arch" aria-hidden="true" />

            <svg className="hero-culinary-seal" viewBox="0 0 120 120" aria-hidden="true">
              <defs>
                <path
                  id="bua-nha-seal-path"
                  d="M 60, 60 m -42, 0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0"
                />
              </defs>
              <circle cx="60" cy="60" r="56" className="seal-ring-outer" />
              <text className="seal-ring-text">
                <textPath href="#bua-nha-seal-path" startOffset="0%">
                  • BỮA NHÀ • TỰ NẤU NGON TẠI NHÀ
                </textPath>
              </text>
              <path
                d="M60 44L63.5 55L74.5 58.5L63.5 62L60 73L56.5 62L45.5 58.5L56.5 55L60 44Z"
                className="seal-ring-star"
              />
            </svg>

            <div className="table-stage-wrap">
              <motion.div
                key={`sticker-${activeSpotlight.id}`}
                className="hero-dish-sticker"
                aria-hidden="true"
                initial={reducedMotion ? false : {scale: 0.88, rotate: 2, opacity: 0.7}}
                animate={{scale: 1, rotate: 5, opacity: 1}}
                transition={reducedMotion ? {duration: 0} : {type: 'spring', stiffness: 360, damping: 24}}
              >
                <Flame size={13} />
                <span>~{activeSpotlight.kcal} kcal · {spotlightRecipe?.minutes || activeSpotlight.minutes}p</span>
              </motion.div>

              <div
                className="table-stage"
                role="group"
                aria-label="Bộ sưu tập món nổi bật"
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
            </div>

            <div className="supper-dish-note" aria-live="polite" aria-atomic="true">
              <div className="table-navigation">
                <button type="button" className="table-arrow" onClick={() => moveSpotlight(-1)} aria-label="Món trước">
                  <ArrowLeft size={17} aria-hidden="true" />
                </button>
                <span>Lật thẻ đổi vị</span>
                <button type="button" className="table-arrow" onClick={() => moveSpotlight(1)} aria-label="Món tiếp theo">
                  <ArrowRight size={17} aria-hidden="true" />
                </button>
              </div>
              <div className="table-dish-copy" key={activeSpotlight.id}>
                <h2>{spotlightRecipe?.name || activeSpotlight.shortTitle}</h2>
                <p className="supper-craving-line">{activeSpotlight.cravingNote}</p>
                {spotlightRecipe && (
                  <p>
                    <Clock3 size={15} aria-hidden="true" /> {spotlightRecipe.minutes} phút{' '}
                    <span>cho {spotlightRecipe.servings} người</span>
                    <span className="supper-kcal-dot" aria-hidden="true">·</span>
                    <span>~{activeSpotlight.kcal} kcal</span>
                  </p>
                )}
              </div>
              <Link to={`/cook?ids=${activeSpotlight.id}`}>
                <span>Nấu món này</span>
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </div>

            <div className="supper-credits">
              {HERO_SPOTLIGHT_DISHES.map(dish => (
                <RecipePhotoCredit key={dish.id} recipeId={dish.id} />
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="editorial-marquee" aria-hidden="true">
        <div className="editorial-marquee-track">
          {[...EDITORIAL_MARQUEE_ITEMS, ...EDITORIAL_MARQUEE_ITEMS, ...EDITORIAL_MARQUEE_ITEMS].map((item, idx) => (
            <span key={`${item}-${idx}`} className="editorial-marquee-item">
              <span className="editorial-marquee-star">✦</span>
              <span>{item}</span>
            </span>
          ))}
        </div>
      </div>

      <div className="supper-section-inner">
        <section className="section home-featured" aria-labelledby="recipes-title">
          <ScrollReveal variant="soft">
            <div className="section-heading">
              <div>
                <span className="editorial-kicker">01 · BẮT ĐẦU NHANH</span>
                <h2 id="recipes-title">
                  {hasPersonalization
                    ? activePersona
                      ? `Đề xuất chuẩn gu ${activePersona.title}`
                      : 'Đề xuất chuẩn gu của bạn'
                    : 'Món quen dễ bắt đầu'}
                </h2>
              </div>
              <Link className="text-link editorial-pill-link" to={hasPersonalization ? '/recipes?filter=for-you' : '/recipes'}>
                Xem tất cả <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </ScrollReveal>
          <LoadState {...recipes} />
          <div className="recipe-grid">
            {featuredList.map(({recipe, matchReason}, idx) => (
              <ScrollReveal key={recipe.id} variant="photo" delay={(idx % 3) * 90}>
                <RecipeCard recipe={recipe} matchReason={matchReason} />
              </ScrollReveal>
            ))}
          </div>
        </section>
      </div>

      <div className="crave-gallery-band">
        <div className="supper-section-inner">
          <section className="section crave-gallery-section" aria-labelledby="crave-title">
            <ScrollReveal variant="up">
              <div className="section-heading crave-gallery-heading">
                <div>
                  <span className="eyebrow crave-eyebrow">
                    <Flame size={14} aria-hidden="true" />
                    <span>02 · HƯƠNG VỊ KHIẾN BỤNG CỒN CÀO</span>
                  </span>
                  <h2 id="crave-title">Chạm vào món làm bạn thèm nhất hôm nay</h2>
                  <p className="crave-sub">Ảnh món vừa ra lò từ gian bếp Bữa Nhà — chạm để xem cách nấu và danh sách đi chợ trong 1 giây.</p>
                </div>
                <Link className="text-link editorial-pill-link" to="/recipes">
                  Khám phá kho 60 món <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </ScrollReveal>

            <div className="crave-bento-grid">
              {CRAVE_GALLERY_DISHES.map((dish, idx) => (
                <ScrollReveal
                  key={dish.id}
                  variant="photo"
                  delay={idx * 90}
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
                      <Clock3 size={12} aria-hidden="true" /> {dish.minutes}p · ~{dish.kcal} kcal
                    </span>
                    <div className="crave-card-content">
                      <span className="crave-card-eyebrow">{dish.eyebrow}</span>
                      <h3>{dish.name}</h3>
                      <p>{dish.craving}</p>
                      <span className="crave-card-action">
                        Xem cách nấu <ArrowRight size={14} aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                </ScrollReveal>
              ))}
            </div>
          </section>
        </div>
      </div>

      <div className="supper-section-inner">
        <section className="quick-moods-section" aria-labelledby="moods-title">
          <ScrollReveal variant="soft">
            <div className="section-heading">
              <div>
                <span className="editorial-kicker">03 · GỢI Ý THEO NHỊP SỐNG</span>
                <h2 id="moods-title">Chọn theo bữa của bạn</h2>
              </div>
            </div>
          </ScrollReveal>
          <div className="quick-moods-grid">
            {QUICK_MOODS.map(({icon: Icon, num, title, sub, to}, idx) => (
              <ScrollReveal key={title} variant="up" delay={idx * 75}>
                <Link to={to} className={`mood-card mood-card-${idx}`}>
                  <span className="mood-num" aria-hidden="true">{num}</span>
                  <div className="mood-top-row">
                    <span className="mood-icon" aria-hidden="true"><Icon size={22} /></span>
                    <ArrowRight size={16} className="mood-arrow" aria-hidden="true" />
                  </div>
                  <div className="mood-copy">
                    <strong>{title}</strong>
                    <small>{sub}</small>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </section>

        <ScrollReveal variant="up">
          <section className="crave-ai-strip" aria-labelledby="crave-ai-title">
            <div className="crave-ai-copy">
              <span className="crave-ai-kicker">
                <Sparkles size={14} aria-hidden="true" />
                <span>Trợ lý AI hiểu đúng cơn thèm</span>
              </span>
              <h2 id="crave-ai-title">Đang đói mà chưa nghĩ ra món? Nói ngay cơn thèm của bạn</h2>
              <p>AI sẽ gợi ý món vừa túi tiền, đúng khẩu vị và tự trừ gia vị có sẵn trong bếp.</p>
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
        </ScrollReveal>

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
    </div>
  );
}
