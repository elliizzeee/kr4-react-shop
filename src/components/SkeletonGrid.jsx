export default function SkeletonGrid() {
  return (
    <div className="products-skeleton">
      {Array.from({ length: 6 }).map((_, i) => (
        <div className="skeleton-card" key={i}>
          <div className="skeleton skeleton--image" />
          <div className="skeleton skeleton--title" />
          <div className="skeleton skeleton--text" />
          <div className="skeleton skeleton--text short" />
          <div className="skeleton skeleton--price" />
          <div className="skeleton skeleton--button" />
        </div>
      ))}
    </div>
  );
}