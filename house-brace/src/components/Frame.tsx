/** The signature 1px frame. In the hero it draws on load; elsewhere as it scrolls into view. */
export function Frame({ reveal = false }: { reveal?: boolean }) {
  return (
    <span aria-hidden className="frame" data-reveal={reveal ? 'frame' : undefined}>
      <span />
      <span />
      <span />
      <span />
    </span>
  );
}
