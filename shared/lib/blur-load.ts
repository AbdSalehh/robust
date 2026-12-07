const IMAGE_SELECTOR = 'img[data-blur]'

/** Marks an image as settled; a fresh load plays the blur-in, an already cached one just appears. */
function settle(image: HTMLImageElement, shouldAnimate: boolean): void {
  image.dataset.blur = 'done'

  if (!shouldAnimate || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  image.classList.add('image-blur-in')
  image.addEventListener('animationend', () => image.classList.remove('image-blur-in'), {
    once: true,
  })
}

function watch(image: HTMLImageElement): void {
  if (image.dataset.blur === 'done') return

  if (image.complete && image.naturalWidth > 0) {
    settle(image, false)

    return
  }

  image.addEventListener('load', () => settle(image, true), { once: true })
  image.addEventListener('error', () => settle(image, false), { once: true })
}

export function setupBlurLoad(): void {
  document.querySelectorAll<HTMLImageElement>(IMAGE_SELECTOR).forEach(watch)
}
