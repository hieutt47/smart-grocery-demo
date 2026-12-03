import {useState} from 'react';
import {Beef, ChefHat, Drumstick, Egg, Fish, Flame, Leaf, Salad, Soup, UtensilsCrossed} from 'lucide-react';
import {RECIPE_PHOTOS} from './recipe-photos';

function renderDishIcon(id: string) {
  const k = id.toLowerCase();
  const props = {size: 32, strokeWidth: 1.6, 'aria-hidden': true as const};
  if (k.includes('salad')) return <Salad {...props} />;
  if (k.includes('canh') || k.includes('sup') || k.includes('chao')) return <Soup {...props} />;
  if (k.includes('mi-') || k.includes('mien-') || k.includes('bun-') || k.includes('pho')) return <UtensilsCrossed {...props} />;
  if (k.includes('ca-')) return <Fish {...props} />;
  if (k.includes('ga')) return <Drumstick {...props} />;
  if (k.includes('bo')) return <Beef {...props} />;
  if (k.includes('trung') || k.includes('yen-mach')) return <Egg {...props} />;
  if (k.includes('dau-hu') || k.includes('nuong') || k.includes('xao') || k.includes('rang')) return <Flame {...props} />;
  if (k.includes('rau') || k.includes('cai') || k.includes('nam') || k.includes('bi-do')) return <Leaf {...props} />;
  return <ChefHat {...props} />;
}

function inferPlateTheme(id: string, color?: string): string {
  if (color && ['green', 'yellow', 'peach', 'rose', 'blue'].includes(color)) return color;
  const k = id.toLowerCase();
  if (k.includes('salad') || k.includes('rau') || k.includes('cai')) return 'green';
  if (k.includes('trung') || k.includes('mi-') || k.includes('ga')) return 'yellow';
  if (k.includes('bo') || k.includes('tom') || k.includes('sot-ca')) return 'rose';
  if (k.includes('ca-') || k.includes('canh')) return 'blue';
  return 'peach';
}

export function RecipeVisual({
  recipe,
  className = 'recipe-photo-cover',
  decorative = false,
  eager = false
}: {
  recipe: {id: string; name: string; emoji?: string; color?: string};
  className?: string;
  decorative?: boolean;
  eager?: boolean;
}) {
  const photo = Object.hasOwn(RECIPE_PHOTOS, recipe.id) ? RECIPE_PHOTOS[recipe.id] : undefined;
  const [failedSource, setFailedSource] = useState<string | null>(null);
  const available = photo && failedSource !== photo.large;
  const theme = inferPlateTheme(recipe.id, recipe.color);

  return (
    <div
      className={`recipe-art-wrap ${available ? 'recipe-photo-frame' : 'recipe-photo-fallback'} ${className}`}
      data-recipe-id={recipe.id}
      data-photo-status={available ? 'available' : 'missing'}
      role={decorative ? undefined : 'img'}
      aria-label={decorative ? undefined : available ? `Ảnh món ${recipe.name}` : `Món ${recipe.name}`}
      aria-hidden={decorative ? true : undefined}
    >
      {available ? (
        <img
          src={photo.large}
          srcSet={`${photo.small} ${photo.smallWidth}w, ${photo.large} ${photo.width}w`}
          sizes="(max-width: 680px) calc(50vw - 24px), (max-width: 1100px) 50vw, 420px"
          width={photo.width}
          height={photo.height}
          alt=""
          loading={eager ? 'eager' : 'lazy'}
          fetchPriority={eager ? 'high' : 'auto'}
          decoding="async"
          style={{objectPosition: photo.position || 'center'}}
          onError={() => setFailedSource(photo.large)}
        />
      ) : (
        <div className={`recipe-plate-art plate-theme-${theme}`} aria-hidden="true">
          <span className="recipe-plate-outer">
            <span className="recipe-plate-inner">{renderDishIcon(recipe.id)}</span>
          </span>
        </div>
      )}
    </div>
  );
}
