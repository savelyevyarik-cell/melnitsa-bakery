import { memo } from 'react';

/**
 * Логотип «Мельницы», перерисованный с фирменного баннера в чистый вектор:
 * колоколообразная башня с дверцей, расширяющееся основание и четыре
 * крыла-колоса. Никакого растра в шапке.
 *
 * Один колос описан один раз и размножается поворотами вокруг оси (50, 38).
 */

const EAR_SEEDS = [
  // [сдвиг вдоль стебля, длина зерна]
  [10, 7],
  [15, 8],
  [20, 8],
  [25, 7.5],
  [30, 6.5],
  [34.5, 5],
];

function Ear() {
  return (
    <g>
      {/* стебель */}
      <path d="M0 0 L39 0" />
      {EAR_SEEDS.map(([at, len]) => (
        <g key={at}>
          <path d={`M${at} 0 q ${len * 0.55} -${len * 0.42} ${len} -${len * 0.85}`} />
          <path d={`M${at} 0 q ${len * 0.55} ${len * 0.42} ${len} ${len * 0.85}`} />
        </g>
      ))}
      {/* остриё */}
      <path d="M39 0 l6 0" />
    </g>
  );
}

type Props = {
  /** Показывать словесную часть логотипа рядом со знаком */
  withWordmark?: boolean;
  className?: string;
};

function LogoBase({ withWordmark = true, className }: Props) {
  return (
    <span className={['inline-flex items-center gap-3', className].filter(Boolean).join(' ')}>
      <svg
        viewBox="0 0 100 100"
        width="40"
        height="40"
        role="img"
        aria-label="Знак пекарни «Мельница»: мельница с крыльями-колосьями"
        className="h-9 w-9 shrink-0 md:h-10 md:w-10"
        fill="none"
      >
        {/* крылья-колосья */}
        <g
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.9"
        >
          {[45, 135, 225, 315].map((deg) => (
            <g key={deg} transform={`translate(50 38) rotate(${deg})`}>
              <Ear />
            </g>
          ))}
        </g>

        {/* башня-колокол */}
        <path
          d="M40 40 C 38 54, 34 66, 30 76 L70 76 C 66 66, 62 54, 60 40 Z"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        {/* козырёк крыши */}
        <path
          d="M39.5 40 L60.5 40"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        {/* расширяющееся основание */}
        <path
          d="M26 76 L74 76 L71 83 L29 83 Z"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        {/* дверца — единственная залитая деталь, как на оригинале */}
        <path d="M46 58 L54 56 L54 72 L46 72 Z" fill="currentColor" />
      </svg>

      {withWordmark && (
        <span className="font-display text-[1.35rem] leading-none tracking-[-0.02em] md:text-[1.6rem]">
          Мельница
        </span>
      )}
    </span>
  );
}

export const Logo = memo(LogoBase);
