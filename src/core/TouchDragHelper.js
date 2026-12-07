/**
 * TouchDragHelper.js — Supporto unificato di trascinamento con dito/stilo
 * (Pointer Events: pointerdown / pointermove / pointerup / pointercancel)
 * per tutti i giochi drag & drop su smartphone, tablet e LIM touch.
 *
 * Mantiene intatto il drag & drop HTML5 su desktop mouse e i normali tap/clic!
 */

export function enableTouchDrag({
  sourceEl,
  getTargets,
  canDrag = () => true,
  onDragStart = null,
  onDropTarget = null,
  highlightClasses = ["ring-4", "ring-yellow-300"],
}) {
  if (!sourceEl) return () => {};

  let activePointerId = null;
  let startX = 0;
  let startY = 0;
  let dragging = false;
  let ghostEl = null;
  let hoveredTarget = null;
  let suppressClickUntil = 0;

  const clearHighlight = () => {
    if (hoveredTarget) {
      hoveredTarget.classList.remove(...highlightClasses);
      hoveredTarget = null;
    }
  };

  const removeGhost = () => {
    if (ghostEl) {
      ghostEl.remove();
      ghostEl = null;
    }
    sourceEl.classList.remove("opacity-40");
    clearHighlight();
  };

  const findTargetAt = (clientX, clientY) => {
    const targets = typeof getTargets === "function" ? Array.from(getTargets()) : [];
    if (targets.length === 0) return null;
    const hitEls = document.elementsFromPoint
      ? document.elementsFromPoint(clientX, clientY)
      : [document.elementFromPoint(clientX, clientY)].filter(Boolean);

    for (const el of hitEls) {
      for (const target of targets) {
        if (el === target || target.contains(el)) {
          return target;
        }
      }
    }
    return null;
  };

  const onPointerDown = (e) => {
    // Su mouse usa il drag & drop HTML5 nativo; su touch/pen attiva il drag con pointer events
    if (e.pointerType === "mouse") return;
    if (!canDrag()) return;

    activePointerId = e.pointerId;
    startX = e.clientX;
    startY = e.clientY;
    dragging = false;

    try {
      sourceEl.setPointerCapture(e.pointerId);
    } catch {
      // ignore
    }
  };

  const onPointerMove = (e) => {
    if (activePointerId === null || e.pointerId !== activePointerId) return;

    const dx = e.clientX - startX;
    const dy = e.clientY - startY;

    if (!dragging) {
      if (Math.hypot(dx, dy) < 8) return;
      dragging = true;
      if (typeof onDragStart === "function") onDragStart();

      const rect = sourceEl.getBoundingClientRect();
      ghostEl = sourceEl.cloneNode(true);
      ghostEl.removeAttribute("draggable");
      ghostEl.classList.add("touch-drag-ghost");
      ghostEl.style.width = `${rect.width}px`;
      ghostEl.style.height = `${rect.height}px`;
      ghostEl.style.left = `${e.clientX}px`;
      ghostEl.style.top = `${e.clientY}px`;
      document.body.appendChild(ghostEl);
      sourceEl.classList.add("opacity-40");
    }

    e.preventDefault();
    if (ghostEl) {
      ghostEl.style.left = `${e.clientX}px`;
      ghostEl.style.top = `${e.clientY}px`;
    }

    const hit = findTargetAt(e.clientX, e.clientY);
    if (hit !== hoveredTarget) {
      clearHighlight();
      if (hit) {
        hoveredTarget = hit;
        hoveredTarget.classList.add(...highlightClasses);
      }
    }
  };

  const finishPointer = (e, cancelled = false) => {
    if (activePointerId === null || e.pointerId !== activePointerId) return;
    const wasDragging = dragging;
    const dropTarget = !cancelled && wasDragging ? findTargetAt(e.clientX, e.clientY) : null;

    activePointerId = null;
    dragging = false;
    removeGhost();

    try {
      sourceEl.releasePointerCapture(e.pointerId);
    } catch {
      // ignore
    }

    if (wasDragging) {
      suppressClickUntil = Date.now() + 260;
      if (dropTarget && typeof onDropTarget === "function") {
        onDropTarget(dropTarget);
      }
    }
  };

  const onPointerUp = (e) => finishPointer(e, false);
  const onPointerCancel = (e) => finishPointer(e, true);

  const onClickCapture = (e) => {
    if (Date.now() < suppressClickUntil) {
      e.stopPropagation();
      e.preventDefault();
    }
  };

  sourceEl.addEventListener("pointerdown", onPointerDown);
  sourceEl.addEventListener("pointermove", onPointerMove);
  sourceEl.addEventListener("pointerup", onPointerUp);
  sourceEl.addEventListener("pointercancel", onPointerCancel);
  sourceEl.addEventListener("click", onClickCapture, true);

  return () => {
    activePointerId = null;
    dragging = false;
    removeGhost();
    sourceEl.removeEventListener("pointerdown", onPointerDown);
    sourceEl.removeEventListener("pointermove", onPointerMove);
    sourceEl.removeEventListener("pointerup", onPointerUp);
    sourceEl.removeEventListener("pointercancel", onPointerCancel);
    sourceEl.removeEventListener("click", onClickCapture, true);
  };
}
