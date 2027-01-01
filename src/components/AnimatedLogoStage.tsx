'use client';

import type React from 'react';

const WORDMARK = 'InviSurf';

export default function AnimatedLogoStage() {
  return (
    <div className="logo-stage-enter absolute inset-0 bg-black flex flex-col items-center justify-center gap-4 sm:gap-6 overflow-hidden select-none">
      {/* Ambient radial glow behind the assembled mark (fades out cleanly on exit) */}
      <div aria-hidden="true" className="logo-stage-aura" />

      {/* Expanding thin violet ring burst when ribbons lock in */}
      <div aria-hidden="true" className="logo-stage-ring" />

      {/* Assembles dead-center -> slides slightly up for wordmark -> exits cleanly (no infinite float) */}
      <div className="logo-stage-mover relative z-10 w-36 h-36 sm:w-48 sm:h-48 lg:w-56 lg:h-56">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="160 150 704 724"
          className="w-full h-full overflow-visible drop-shadow-[0_18px_48px_rgba(124,48,255,0.45)]"
          role="img"
          aria-label="InviSurf animated logo"
        >
          <defs>
            <linearGradient id="animDarkWallLeft" x1="235" y1="520" x2="345" y2="800" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#3c2685" />
              <stop offset="100%" stopColor="#261758" />
            </linearGradient>
            <linearGradient id="animDarkWallRight" x1="789" y1="504" x2="679" y2="224" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#3c2685" />
              <stop offset="100%" stopColor="#261758" />
            </linearGradient>

            <linearGradient id="animTopRightBarGrad" x1="715" y1="225" x2="465" y2="380" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#9d5cff" />
              <stop offset="38%" stopColor="#7e3bf0" />
              <stop offset="72%" stopColor="#663cd9" />
              <stop offset="100%" stopColor="#533ec3" />
            </linearGradient>
            <linearGradient id="animBottomLeftBarGrad" x1="355" y1="812" x2="574" y2="634" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#9148ff" />
              <stop offset="48%" stopColor="#6e38e0" />
              <stop offset="100%" stopColor="#533ec3" />
            </linearGradient>

            <linearGradient id="animUpperRibbonGrad" x1="340" y1="310" x2="750" y2="545" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#4c1cc2" stopOpacity="1" />
              <stop offset="10%" stopColor="#622ce0" stopOpacity="1" />
              <stop offset="28%" stopColor="#7e72ff" stopOpacity="0.92" />
              <stop offset="56%" stopColor="#8fa2ff" stopOpacity="0.86" />
              <stop offset="82%" stopColor="#9cb2ff" stopOpacity="0.86" />
              <stop offset="92%" stopColor="#7c38ea" stopOpacity="1" />
              <stop offset="100%" stopColor="#7835e6" stopOpacity="1" />
            </linearGradient>
            <linearGradient id="animLowerRibbonGrad" x1="684" y1="714" x2="274" y2="479" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#4c1cc2" stopOpacity="1" />
              <stop offset="10%" stopColor="#622ce0" stopOpacity="1" />
              <stop offset="28%" stopColor="#7e72ff" stopOpacity="0.92" />
              <stop offset="56%" stopColor="#8fa2ff" stopOpacity="0.86" />
              <stop offset="82%" stopColor="#9cb2ff" stopOpacity="0.86" />
              <stop offset="92%" stopColor="#7c38ea" stopOpacity="1" />
              <stop offset="100%" stopColor="#7835e6" stopOpacity="1" />
            </linearGradient>

            <linearGradient id="animLeftFrontGrad" x1="245" y1="350" x2="345" y2="520" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#b070ff" stopOpacity="1" />
              <stop offset="32%" stopColor="#964bfe" stopOpacity="0.96" />
              <stop offset="72%" stopColor="#8039f2" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#7835e6" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="animRightFrontGrad" x1="779" y1="674" x2="679" y2="504" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#b070ff" stopOpacity="1" />
              <stop offset="32%" stopColor="#964bfe" stopOpacity="0.96" />
              <stop offset="72%" stopColor="#8039f2" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#7835e6" stopOpacity="0" />
            </linearGradient>

            <linearGradient id="animLeftArchGrad" x1="469" y1="424" x2="249" y2="509" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#6380ff" stopOpacity="0.9" />
              <stop offset="34%" stopColor="#6c56f5" stopOpacity="0.94" />
              <stop offset="52%" stopColor="#7234f0" stopOpacity="0.97" />
              <stop offset="86%" stopColor="#9248ff" stopOpacity="0.92" />
              <stop offset="100%" stopColor="#9d56ff" stopOpacity="0.88" />
            </linearGradient>
            <linearGradient id="animRightArchGrad" x1="555" y1="600" x2="775" y2="515" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#6380ff" stopOpacity="0.9" />
              <stop offset="34%" stopColor="#6c56f5" stopOpacity="0.94" />
              <stop offset="52%" stopColor="#7234f0" stopOpacity="0.97" />
              <stop offset="86%" stopColor="#9248ff" stopOpacity="0.92" />
              <stop offset="100%" stopColor="#9d56ff" stopOpacity="0.88" />
            </linearGradient>

            {/* Diagonal specular sheen sweep */}
            <linearGradient id="animLogoSheen" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
              <stop offset="42%" stopColor="#ffffff" stopOpacity="0" />
              <stop offset="50%" stopColor="#ffffff" stopOpacity="0.48" />
              <stop offset="58%" stopColor="#e9d5ff" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
            </linearGradient>

            <clipPath id="animLogoShapeClip">
              <path d="M 235,485 L 235,711.2 C 235,732.2 248,754.7 266,765.1 L 342,809 C 356,817.1 366,819.5 376,819.5 L 354,800 C 343,790 339,776 339,760 L 339,589.4 Z" />
              <path d="M 789,539 L 789,312.8 C 789,291.8 776,269.3 758,258.9 L 702,228 L 685,228 L 685,434.6 Z" />
              <path d="M 789,312.8 C 789,291.8 776,269.3 758,258.9 L 682,215 C 661,202.9 639,202.9 618,215 L 385,349.5 L 352,356.5 C 379,376 409,391 439,395 C 484,400 529,388 569,365 L 726,274.3 C 742,265.1 759,263 771,273 C 781,281.5 789,297 789,312.8 Z" />
              <path d="M 360,818.6 C 375,821.5 391,817.6 406,809 L 639,674.5 L 672,667.5 C 645,648 615,633 585,629 C 540,624 495,636 455,659 L 339,726 L 339,768 C 339,792 346,808 360,818.6 Z" />
              <path d="M 342,286.2 C 371,269.5 399,269.5 428,286.2 L 461.4,305.5 L 685,434.6 L 758,476.7 C 776,487.1 789,509.6 789,530.6 L 789,580 L 685,580 L 685,586 C 685,558 669,539.5 650,528.5 L 469,424 L 352,356.5 C 342,350.7 339,356 339,368 L 339,296 Z" />
              <path d="M 682,737.8 C 653,754.5 625,754.5 596,737.8 L 562.6,718.5 L 339,589.4 L 266,547.3 C 248,536.9 235,514.4 235,493.4 L 235,384 C 235,363 248,340.5 266,330.1 L 342,286.2 C 348.67,282.36 355.29,279.40 361.89,277.32 C 349,294 339,320 339,358 L 339,438 C 339,466 355,484.5 374,495.5 L 555,600 L 672,667.5 C 682,673.3 685,668 685,656 L 685,728 Z" />
              <path d="M 685,550 L 789,550 L 789,640 C 789,661 776,683.5 758,693.9 L 682,737.8 C 675.33,741.64 668.71,744.60 662.11,746.68 C 675,730 685,704 685,666 Z" />
            </clipPath>
          </defs>

          {/* 1. Back Dark Vertical Walls */}
          <path
            className="logo-piece logo-piece-wall-l"
            fill="url(#animDarkWallLeft)"
            d="M 235,485 L 235,711.2 C 235,732.2 248,754.7 266,765.1 L 342,809 C 356,817.1 366,819.5 376,819.5 L 354,800 C 343,790 339,776 339,760 L 339,589.4 Z"
          />
          <path
            className="logo-piece logo-piece-wall-r"
            fill="url(#animDarkWallRight)"
            d="M 789,539 L 789,312.8 C 789,291.8 776,269.3 758,258.9 L 702,228 L 685,228 L 685,434.6 Z"
          />

          {/* 2. Outer Diagonal Bars */}
          <path
            className="logo-piece logo-piece-bar-tr"
            fill="url(#animTopRightBarGrad)"
            d="M 789,312.8 C 789,291.8 776,269.3 758,258.9 L 682,215 C 661,202.9 639,202.9 618,215 L 385,349.5 L 352,356.5 C 379,376 409,391 439,395 C 484,400 529,388 569,365 L 726,274.3 C 742,265.1 759,263 771,273 C 781,281.5 789,297 789,312.8 Z"
          />
          <path
            className="logo-piece logo-piece-bar-bl"
            fill="url(#animBottomLeftBarGrad)"
            d="M 360,818.6 C 375,821.5 391,817.6 406,809 L 639,674.5 L 672,667.5 C 645,648 615,633 585,629 C 540,624 495,636 455,659 L 339,726 L 339,768 C 339,792 346,808 360,818.6 Z"
          />

          {/* 3. Diagonal Frosted Ribbons */}
          <path
            className="logo-piece logo-piece-rib-u"
            fill="url(#animUpperRibbonGrad)"
            d="M 342,286.2 C 371,269.5 399,269.5 428,286.2 L 461.4,305.5 L 685,434.6 L 758,476.7 C 776,487.1 789,509.6 789,530.6 L 789,580 L 685,580 L 685,586 C 685,558 669,539.5 650,528.5 L 469,424 L 352,356.5 C 342,350.7 339,356 339,368 L 339,296 Z"
          />
          <path
            className="logo-piece logo-piece-rib-l"
            fill="url(#animLowerRibbonGrad)"
            d="M 682,737.8 C 653,754.5 625,754.5 596,737.8 L 562.6,718.5 L 339,589.4 L 266,547.3 C 248,536.9 235,514.4 235,493.4 L 235,384 C 235,363 248,340.5 266,330.1 L 342,286.2 C 348.67,282.36 355.29,279.40 361.89,277.32 C 349,294 339,320 339,358 L 339,438 C 339,466 355,484.5 374,495.5 L 555,600 L 672,667.5 C 682,673.3 685,668 685,656 L 685,728 Z"
          />

          {/* 4. Front Vertical Faces */}
          <path
            className="logo-piece logo-piece-cap"
            fill="#7835e6"
            d="M 685,550 L 789,550 L 789,640 C 789,661 776,683.5 758,693.9 L 682,737.8 C 675.33,741.64 668.71,744.60 662.11,746.68 C 675,730 685,704 685,666 Z"
          />
          <path
            className="logo-piece logo-piece-cap"
            fill="url(#animLeftFrontGrad)"
            d="M 235,384 C 235,363 248,340.5 266,330.1 L 342,286.2 C 348.67,282.36 355.29,279.40 361.89,277.32 C 349,294 339,320 339,358 L 339,438 C 339,466 355,484.5 374,495.5 C 360,511 344,545 339,589.4 L 266,547.3 C 248,536.9 235,514.4 235,493.4 Z"
          />
          <path
            className="logo-piece logo-piece-cap"
            fill="url(#animRightFrontGrad)"
            d="M 789,640 C 789,661 776,683.5 758,693.9 L 682,737.8 C 675.33,741.64 668.71,744.60 662.11,746.68 C 675,730 685,704 685,666 L 685,586 C 685,558 669,539.5 650,528.5 C 664,513 680,479 685,434.6 L 758,476.7 C 776,487.1 789,509.6 789,530.6 Z"
          />

          {/* 5. Inner Translucent Curved Arches */}
          <path
            className="logo-piece logo-piece-arch"
            fill="url(#animLeftArchGrad)"
            d="M 469,424 C 432,445 398,468 374,495.5 C 360,511 344,545 339,589.4 L 266,547.3 C 252.5,539.5 241.81,524.89 237.3,509.2 C 242,490 268,472 342,456 C 376,448 425,435 469,424 Z"
          />
          <path
            className="logo-piece logo-piece-arch"
            fill="url(#animRightArchGrad)"
            d="M 555,600 C 592,579 626,556 650,528.5 C 664,513 680,479 685,434.6 L 758,476.7 C 771.5,484.5 782.19,499.11 786.7,514.8 C 782,534 756,552 682,568 C 648,576 599,589 555,600 Z"
          />

          {/* 6. Specular light sheen sweep clipped strictly to the logo silhouette */}
          <g clipPath="url(#animLogoShapeClip)">
            <rect
              x="-500"
              y="100"
              width="1400"
              height="850"
              fill="url(#animLogoSheen)"
              className="logo-stage-sheen"
              transform="rotate(-24 512 512)"
            />
          </g>
        </svg>
      </div>

      {/* Wordmark revealed & vanished with the exact same char-by-char air-blur effect */}
      <span
        className="relative z-10 font-display text-2xl sm:text-3xl lg:text-4xl font-light tracking-[0.02em] block whitespace-nowrap"
        aria-label={WORDMARK}
      >
        {Array.from(WORDMARK).map((char, index) => (
          <span
            key={`${char}-${index}`}
            className="logo-wordmark-char"
            style={{ '--char-index': index } as React.CSSProperties}
          >
            {char}
          </span>
        ))}
      </span>
    </div>
  );
}
