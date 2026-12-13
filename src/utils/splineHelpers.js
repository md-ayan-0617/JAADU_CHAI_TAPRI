/**
 * Removes any Spline watermark links/logos from both light DOM and shadowRoot.
 */
export function removeSplineWatermark(containerEl) {
  if (!containerEl) return;
  try {
    containerEl
      .querySelectorAll('a[href*="spline.design"], #logo')
      .forEach((el) => el.remove());

    const canvas = containerEl.querySelector('canvas');
    const sr = canvas?.parentElement?.shadowRoot;
    if (sr) {
      sr.querySelectorAll('a[href*="spline.design"], #logo').forEach((el) => el.remove());
    }

    const viewer = containerEl.querySelector('spline-viewer');
    if (viewer?.shadowRoot) {
      viewer.shadowRoot
        .querySelectorAll('a[href*="spline.design"], #logo')
        .forEach((el) => el.remove());
    }
  } catch {
    // ignore cross-origin or missing nodes
  }
}

/**
 * Hides baked 3D text objects inside a Spline scene when replaced by crisp HTML typography.
 */
export function hideSplineBakedText(splineApp) {
  try {
    const objects = splineApp?.getAllObjects ? splineApp.getAllObjects() : [];
    objects.forEach((obj) => {
      const name = (obj?.name || '').toLowerCase();
      if (
        name.includes('text') ||
        name.includes('dharti') ||
        name.includes('title') ||
        name.includes('chai') ||
        name.includes('headline')
      ) {
        obj.visible = false;
      }
    });
  } catch {
    // ignore if scene API differs
  }
}
