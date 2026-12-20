import type { Question } from "../catalog";

// Keep the source index attached to each choice when its position changes.
export function shuffleOptions(q: Question, random = Math.random) {
  const order = q.options.map((_, index) => index);
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [order[i], order[j]] = [at(order, j), at(order, i)];
  }
  return order;
}

export function at<T>(items: readonly T[], index: number): T {
  const item = items[index];
  if (item === undefined)
    throw new RangeError("Missing quiz item at index " + index);
  return item;
}
