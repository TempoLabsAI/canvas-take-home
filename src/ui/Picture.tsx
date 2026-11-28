import { STORYBOARD_HEIGHT, STORYBOARD_WIDTH, type Rendering } from '../sim/renderer';

export function Picture({ rendering, width }: { rendering: Rendering; width: number }) {
  const scale = width / STORYBOARD_WIDTH;
  return (
    <div className="picture" style={{ width, height: STORYBOARD_HEIGHT * scale, background: rendering.background }}>
      <div className="picture-inner" style={{ width: STORYBOARD_WIDTH, height: STORYBOARD_HEIGHT, transform: `scale(${scale})` }}>
        {rendering.shapes.map((shape, index) => (
          <div
            key={index}
            className={`shape shape-${shape.kind}`}
            style={{
              left: shape.x,
              top: shape.y,
              width: shape.width,
              height: shape.height,
              background: shape.kind === 'text' ? undefined : shape.fill,
              color: shape.kind === 'text' ? shape.fill : undefined,
            }}
          >
            {shape.kind === 'text' ? shape.label : null}
          </div>
        ))}
      </div>
    </div>
  );
}
