/** Stop the page scrolling behind an overlay without the layout jumping: hiding the
 * scrollbar would widen the page, so its width is added back as padding. Returns a
 * function that restores the previous state. */
export function lockScroll() {
  const { body } = document
  const prevOverflow = body.style.overflow
  const prevPadding = body.style.paddingRight
  const scrollbar = window.innerWidth - document.documentElement.clientWidth
  body.style.overflow = "hidden"
  if (scrollbar > 0) body.style.paddingRight = `${scrollbar}px`
  return () => {
    body.style.overflow = prevOverflow
    body.style.paddingRight = prevPadding
  }
}
