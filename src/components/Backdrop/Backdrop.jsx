// Fixed ambient decoration behind every section — faint grid, a soft
// accent glow near the top, and a subtle grain layer. Pure CSS/SVG,
// mounted once in App so it never re-renders with route/section
// changes. Classnames are global (index.css), not a CSS Module, since
// this is cross-cutting chrome rather than one component's own layout.
function Backdrop() {
  return (
    <div className="backdrop" aria-hidden="true">
      <div className="backdrop__grid" />
      <div className="backdrop__glow" />
      <div className="backdrop__grain" />
    </div>
  );
}

export default Backdrop;
