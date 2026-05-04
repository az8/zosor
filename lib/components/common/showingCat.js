import React from 'react';

const SittingCatSvg = ({
  $outlineColor = '#37474f',
  direction = 'right',
  pointerDirection = 'horizontal',
  size = 150,
  showBody = true,
  variant = 1,
  headPosition = 'default',
  headSize = 'default',
}) => {
  const isLeft = direction === 'left';
  const svgTransform = isLeft ? 'scale(-1, 1)' : 'none';

  const vExpressiveAngles = { up: -80, down: 10, horizontal: -30 };
  const generalAngles = { up: -20, down: 20, horizontal: 0 };

  const rotation = ([5, 7, 8, 9].includes(variant))
    ? (vExpressiveAngles[pointerDirection] || -30)
    : (generalAngles[pointerDirection] || 0);

  // Variant 10 has a unique viewBox
  let viewBox = showBody ? "0 0 100 120" : "28 0 55 50";
  if (variant === 10) {
    viewBox = "0 0 100 100";
  }

  const headTransform = headPosition === 'center' ? 'translate(-5, 0)' : 'none';

  return (
    <svg
      width={size}
      height={size}
      viewBox={viewBox}
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio={variant === 10 ? "xMidYMid" : undefined}
      style={{
        transform: svgTransform,
        transformOrigin: '50% 50%',
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
      }}
    >
      {variant === 10 ? (
        // === VARIANT 10: Animated Running Cat ===
        <>
          <g transform="rotate(90.8425 50 50)">
            <animateTransform attributeName="transform" type="rotate" values="360 50 50;0 50 50" keyTimes="0;1" dur="1s" repeatCount="indefinite" calcMode="spline" keySplines="0.5 0 0.5 1" begin="-0.1s" />
            <circle cx="50" cy="50" r="39.891" stroke="#ffd0f2" strokeWidth="14.4" fill="none" strokeDasharray="0 300">
              <animate attributeName="stroke-dasharray" values="15 300;55.1413599195142 300;15 300" keyTimes="0;0.5;1" dur="1s" repeatCount="indefinite" calcMode="linear" keySplines="0 0.4 0.6 1;0.4 0 1 0.6" begin="-0.046s" />
            </circle>
            <circle cx="50" cy="50" r="39.891" stroke="#fcf9f9" strokeWidth="7.2" fill="none" strokeDasharray="0 300">
              <animate attributeName="stroke-dasharray" values="15 300;55.1413599195142 300;15 300" keyTimes="0;0.5;1" dur="1s" repeatCount="indefinite" calcMode="linear" keySplines="0 0.4 0.6 1;0.4 0 1 0.6" begin="-0.046s" />
            </circle>
            <circle cx="50" cy="50" r="32.771" stroke={$outlineColor} strokeWidth="1" fill="none" strokeDasharray="0 300">
              <animate attributeName="stroke-dasharray" values="15 300;45.299378454348094 300;15 300" keyTimes="0;0.5;1" dur="1s" repeatCount="indefinite" calcMode="linear" keySplines="0 0.4 0.6 1;0.4 0 1 0.6" begin="-0.046s" />
            </circle>
            <circle cx="50" cy="50" r="47.171" stroke={$outlineColor} strokeWidth="1" fill="none" strokeDasharray="0 300">
              <animate attributeName="stroke-dasharray" values="15 300;66.03388996804073 300;15 300" keyTimes="0;0.5;1" dur="1s" repeatCount="indefinite" calcMode="linear" keySplines="0 0.4 0.6 1;0.4 0 1 0.6" begin="-0.046s" />
            </circle>
          </g>
          <g transform="rotate(156.116 50 50)">
            <animateTransform attributeName="transform" type="rotate" values="360 50 50;0 50 50" keyTimes="0;1" dur="1s" repeatCount="indefinite" calcMode="spline" keySplines="0.5 0 0.5 1" />
            <path fill="#ffd0f2" stroke={$outlineColor} d="M97.2,50.1c0,6.1-1.2,12.2-3.5,17.9l-13.3-5.4c1.6-3.9,2.4-8.2,2.4-12.4" />
            <path fill="#f7f7f7" d="M93.5,49.9c0,1.2,0,2.7-0.1,3.9l-0.4,3.6c-0.4,2-2.3,3.3-4.1,2.8l-0.2-0.1c-1.8-0.5-3.1-2.3-2.7-3.9l0.4-3 c0.1-1,0.1-2.3,0.1-3.3" />
            <path fill="#ffd0f2" stroke={$outlineColor} d="M85.4,62.7c-0.2,0.7-0.5,1.4-0.8,2.1c-0.3,0.7-0.6,1.4-0.9,2c-0.6,1.1-2,1.4-3.2,0.8c-1.1-0.7-1.7-2-1.2-2.9 c0.3-0.6,0.5-1.2,0.8-1.8c0.2-0.6,0.6-1.2,0.7-1.8" />
            <path fill="#ffd0f2" stroke={$outlineColor} d="M94.5,65.8c-0.3,0.9-0.7,1.7-1,2.6c-0.4,0.9-0.7,1.7-1.1,2.5c-0.7,1.4-2.3,1.9-3.4,1.3h0 c-1.1-0.7-1.5-2.2-0.9-3.4c0.4-0.8,0.7-1.5,1-2.3c0.3-0.8,0.7-1.5,0.9-2.3" />
          </g>
          <g transform="rotate(90.8425 50 50)">
            <animateTransform attributeName="transform" type="rotate" values="360 50 50;0 50 50" keyTimes="0;1" dur="1s" repeatCount="indefinite" calcMode="spline" keySplines="0.5 0 0.5 1" begin="-0.1s" />
            <path fill="#f7f7f7" stroke={$outlineColor} d="M86.9,35.3l-6,2.4c-0.4-1.2-1.1-2.4-1.7-3.5c-0.2-0.5,0.3-1.1,0.9-1C82.3,33.8,84.8,34.4,86.9,35.3z" />
            <path fill="#f7f7f7" stroke={$outlineColor} d="M87.1,35.3l6-2.4c-0.6-1.7-1.5-3.3-2.3-4.9c-0.3-0.7-1.2-0.6-1.4,0.1C88.8,30.6,88.2,33,87.1,35.3z" />
            <path fill="#ffd0f2" stroke={$outlineColor} d="M82.8,50.1c0-3.4-0.5-6.8-1.6-10c-0.2-0.8-0.4-1.5-0.3-2.3c0.1-0.8,0.4-1.6,0.7-2.4c0.7-1.5,1.9-3.1,3.7-4l0,0 c1.8-0.9,3.7-1.1,5.6-0.3c0.9,0.4,1.7,1,2.4,1.8c0.7,0.8,1.3,1.7,1.7,2.8c1.5,4.6,2.2,9.5,2.3,14.4" />
            <path fill="#f7f7f7" d="M86.3,50.2l0-0.9l-0.1-0.9l-0.1-1.9c0-0.9,0.2-1.7,0.7-2.3c0.5-0.7,1.3-1.2,2.3-1.4l0.3,0 c0.9-0.2,1.9,0,2.6,0.6c0.7,0.5,1.3,1.4,1.4,2.4l0.2,2.2l0.1,1.1l0,1.1" />
            <path fill="#ffd0f2" d="M93.2,34.6c0.1,0.4-0.3,0.8-0.9,1c-0.6,0.2-1.2,0.1-1.4-0.2c-0.1-0.3,0.3-0.8,0.9-1 C92.4,34.2,93,34.3,93.2,34.6z" />
            <path fill="#ffd0f2" d="M81.9,38.7c0.1,0.3,0.7,0.3,1.3,0.1c0.6-0.2,1-0.6,0.9-0.9c-0.1-0.3-0.7-0.3-1.3-0.1 C82.2,38,81.8,38.4,81.9,38.7z" />
            <path fill={$outlineColor} d="M88.5,36.8c0.1,0.3-0.2,0.7-0.6,0.8c-0.5,0.2-0.9,0-1.1-0.3c-0.1-0.3,0.2-0.7,0.6-0.8C87.9,36.3,88.4,36.4,88.5,36.8z" />
            <path stroke={$outlineColor} d="M85.9,38.9c0.2,0.6,0.8,0.9,1.4,0.7c0.6-0.2,0.9-0.9,0.6-2.1c0.3,1.2,1,1.7,1.6,1.5c0.6-0.2,0.9-0.8,0.8-1.4" />
            <path fill="#ffd0f2" stroke={$outlineColor} d="M86.8,42.3l0.4,2.2c0.1,0.4,0.1,0.7,0.2,1.1l0.1,1.1c0.1,1.2-0.9,2.3-2.2,2.3c-1.3,0-2.5-0.8-2.5-1.9l-0.1-1 c0-0.3-0.1-0.6-0.2-1l-0.3-1.9" />
            <path fill="#ffd0f2" stroke={$outlineColor} d="M96.2,40.3l0.5,2.7c0.1,0.5,0.2,0.9,0.2,1.4l0.1,1.4c0.1,1.5-0.9,2.8-2.2,2.9h0c-1.3,0-2.5-1.1-2.6-2.4 L92.1,45c0-0.4-0.1-0.8-0.2-1.2l-0.4-2.5" />
            <path fill={$outlineColor} d="M91.1,34.1c0.3,0.7,0,1.4-0.7,1.6c-0.6,0.2-1.3-0.1-1.6-0.7c-0.2-0.6,0-1.4,0.7-1.6C90.1,33.1,90.8,33.5,91.1,34.1z" />
            <path fill={$outlineColor} d="M85.5,36.3c0.2,0.6-0.1,1.2-0.7,1.5c-0.6,0.2-1.3,0-1.5-0.6C83,36.7,83.4,36,84,35.8C84.6,35.5,85.3,35.7,85.5,36.3z" />
          </g>
        </>
      ) : (
        // === VARIANTS 1-9: Standard Sitting Cats ===
        <g
          fill="none"
          stroke={$outlineColor}
          strokeWidth={showBody ? "2.5" : "2"}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* === BODY VARIANTS === */}
          {showBody && (variant === 1 || variant === 2) && (
            <>
              <path d="M28 75 C 28 80, 20 85, 20 90 S 32 100, 35 95 C 38 92, 40 98, 40 105 L 80 105 C 90 105, 90 95, 80 85 S 55 45, 50 45 L 45 45" />
              <path d="M65 90 C 70 90, 75 100, 65 105 H 50" />
            </>
          )}
          {showBody && variant === 3 && (
            <path d="M 45 45 C 30 55, 30 90, 30 95 C 30 110, 70 110, 70 95 L 70 65 M 70 65 L 85 65 C 90 65, 90 60, 85 60 L 55 45 M 30 95 C 15 95, 10 105, 20 105 C 25 105, 30 100, 32 95" />
          )}
          {showBody && variant === 4 && (
            <path d="M 40 45 C 30 45, 25 55, 25 70 C 25 85, 35 90, 50 90 C 65 90, 75 85, 75 70 C 75 55, 70 45, 60 45" />
          )}
          {showBody && [5, 6].includes(variant) && (
            <><path d="M 40 45 L 35 50 C 30 55, 35 60, 50 60 C 65 60, 70 55, 65 50 L 60 45" /><path d="M 50 60 L 50 54" /></>
          )}
          {showBody && [7, 8, 9].includes(variant) && (
            <><path d="M 40 45 L 35 48 C 30 52, 35 52, 50 52 C 65 52, 70 52, 65 48 L 60 45" /><path d="M 50 52 L 50 48" /></>
          )}

          {/* === ARM LOGIC === */}
          {showBody && variant === 4 && (
            <>
              <g transform={`translate(30, 60) rotate(${-rotation})`}><path d="M 0 0 L -15 0" /><circle cx="-18" cy="0" r="2" fill={$outlineColor} stroke="none" /></g>
              <g transform={`translate(70, 60) rotate(${rotation})`}><path d="M 0 0 L 15 0" /><circle cx="18" cy="0" r="2" fill={$outlineColor} stroke="none" /></g>
            </>
          )}

          {/* Variant 9: Extra Long stick arms (3x original, 1.5x previous) */}
          {showBody && variant === 9 && (
            <>
              <g transform={`translate(35, 47) rotate(${-rotation - 45})`}>
                <path d="M 0 0 L -37.5 0" />
                <circle cx="-40.5" cy="0" r="2.5" fill={$outlineColor} stroke="none" />
              </g>
              <g transform={`translate(65, 47) rotate(${rotation + 45})`}>
                <path d="M 0 0 L 37.5 0" />
                <circle cx="40.5" cy="0" r="2.5" fill={$outlineColor} stroke="none" />
              </g>
            </>
          )}

          {showBody && variant === 8 && (
            <>
              <g transform={`translate(35, 48) rotate(${rotation - 20})`}><path d="M 0 0 C -15 -5, -18 -25, -5 -35" strokeWidth="3" /><circle cx="-5" cy="-37" r="2.5" fill={$outlineColor} stroke="none" /></g>
              <g transform={`translate(65, 48) rotate(${-rotation + 20})`}><path d="M 0 0 C 15 -5, 18 -25, 5 -35" strokeWidth="3" /><circle cx="5" cy="-37" r="2.5" fill={$outlineColor} stroke="none" /></g>
            </>
          )}

          {/* === UNIVERSAL HEAD === */}
          <g transform={headTransform}>
            {headSize === 'small' ? (
              <>
                <path d="M 35 22 V 33 Q 35 45, 55 45 Q 75 45, 75 33 V 22" />
                <path d="M 35 22 V 15" /><path d="M 75 22 V 15" />
                <path d="M 35 15 L 42 20 L 50 15" /><path d="M 75 15 L 68 20 L 60 15" />
                <path d="M 50 15 H 60" />
              </>
            ) : (
              <>
                <rect x="35" y="10" width="40" height="35" rx="12" />
                <path d="M40 10 L 32 0 L 48 10" />
                <path d="M70 10 L 78 0 L 62 10" />
              </>
            )}
            <circle cx="50" cy="28" r="1.5" fill={$outlineColor} stroke="none" />
            <circle cx="65" cy="28" r="1.5" fill={$outlineColor} stroke="none" />
            <path d="M55 36 C 55 38, 60 38, 60 36" />
            <path d="M38 25 H 28" /><path d="M38 31 H 30" />
            <path d="M72 25 H 82" /><path d="M72 31 H 80" />
          </g>

          {/* === OTHER VARIANTS ARMS (1, 2, 5, 7) === */}
          {showBody && variant === 1 && (
            <><g transform={`translate(45, 50) rotate(${rotation})`}><path d="M0 0 C -5 5, -10 7, -25 7 H -35" /><circle cx="-28" cy="7" r="3" fill={$outlineColor} stroke="none" /></g>
              <g transform={`translate(48, 62) rotate(${rotation})`}><path d="M0 0 C -5 8, -10 10, -25 10 H -35" /><circle cx="-28" cy="10" r="3" fill={$outlineColor} stroke="none" /></g></>
          )}
          {showBody && variant === 2 && (
            <><g transform={`translate(15, 30) rotate(${rotation})`}><path d="M35 15 C 30 20, 25 22, 15 22 H -5" /><circle cx="10" cy="22" r="3" fill={$outlineColor} stroke="none" /></g>
              <g transform={`translate(15, 45) rotate(${rotation})`}><path d="M40 5 C 35 12, 30 15, 20 15 H 0" /><circle cx="15" cy="15" r="3" fill={$outlineColor} stroke="none" /></g></>
          )}
          {showBody && variant === 5 && (
            <g transform={`translate(35, 52) rotate(${rotation})`}><path d="M 0 0 C -10 -5, -20 -5, -30 0" strokeWidth="3" /><circle cx="-32" cy="0" r="2.5" fill={$outlineColor} stroke="none" /></g>
          )}
          {showBody && variant === 7 && (
            <g transform={`translate(35, 50) rotate(${rotation})`}><path d="M 0 0 C -10 -5, -20 -5, -30 0" strokeWidth="3" /><circle cx="-32" cy="0" r="2.5" fill={$outlineColor} stroke="none" /></g>
          )}
        </g>
      )}
    </svg>
  );
};

const PointingCat = ({
  direction = 'left',
  pointerDirection = 'horizontal',
  outlineColor = '#37474f',
  size = 150,
  showBody = true,
  variant = 1,
  headPosition = 'default',
  headSize = 'default',
  show = true,
  children
}) => {

  if (!show) {
    return <>{children}</>;
  }

  const isLeft = direction === 'left';
  
  // If variant is 10 (the circular loader), overlay children in the center instead of next to it.
  if (variant === 10) {
    return (
      <div style={{ position: 'relative', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: size, height: size }}>
        <div style={{ flexShrink: 0, position: 'absolute', top: 0, left: 0 }}>
          <SittingCatSvg $outlineColor={outlineColor} direction={direction} pointerDirection={pointerDirection} size={size} showBody={showBody} variant={variant} headPosition={headPosition} headSize={headSize} />
        </div>
        {children && (
          <div style={{ position: 'relative', zIndex: 10, textAlign: 'center' }}>
            {children}
          </div>
        )}
      </div>
    );
  }

  // Standard variants keep the side-by-side layout
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: isLeft ? 'row' : 'row-reverse' }}>
      <div style={{ flexShrink: 0 }}>
        <SittingCatSvg $outlineColor={outlineColor} direction={direction} pointerDirection={pointerDirection} size={size} showBody={showBody} variant={variant} headPosition={headPosition} headSize={headSize} />
      </div>
      {children && <div style={{ margin: '0 15px', textAlign: 'center' }}>{children}</div>}
    </div>
  );
};

export default PointingCat;