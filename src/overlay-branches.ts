const branches = new Set<Element>()
export function registerMoeOverlayBranch(element: Element) { branches.add(element); return () => branches.delete(element) }
export function guardMoeOverlayBranch(event: Event) {
  const original = (event as CustomEvent<{ originalEvent?: Event }>).detail?.originalEvent ?? event
  if (typeof Node !== 'undefined' && original.target instanceof Node && [...branches].some(branch => branch.contains(original.target as Node))) event.preventDefault()
}
