import { h } from "vue";

// Decorative placeholders: no network requests or interactive controls.
export function renderKazuSkeleton(create, props = {}) {
  const variant = ["grid", "library", "history", "rows", "comment", "menu"].includes(props.variant) ? props.variant : "grid";
  const count = Math.max(1, Math.min(8, Math.trunc(Number(props.count) || 6)));
  const shape = kind => create("span", { class: "kazu-skeleton-shape kazu-skeleton-" + kind });
  const copy = () => create("div", { class: "kazu-skeleton-copy" }, [shape("line"), shape("line-mid"), shape("line-short")]);
  const items = Array.from({ length: count }, (_, index) => {
    let children;
    if (variant === "grid") children = [shape("thumb"), create("div", { class: "kazu-skeleton-details" }, [shape("avatar"), copy()])];
    else if (variant === "library") children = [shape("thumb"), create("div", { class: "kazu-skeleton-details" }, [copy()])];
    else if (variant === "comment") children = [shape("avatar"), copy()];
    else if (variant === "menu") children = [copy()];
    else children = [shape("thumb"), copy()];
    return create("div", { class: "kazu-skeleton-item", key: index }, children);
  });
  return create("div", { class: "kazu-skeleton kazu-skeleton--" + variant, role: "status", "aria-live": "polite", "aria-busy": "true" }, [
    create("span", { class: "kazu-skeleton-sr" }, props.label || "読み込み中"),
    create("div", { class: "kazu-skeleton-content", "aria-hidden": "true" }, [
      ...(props.heading ? [shape("heading")] : []),
      create("div", { class: "kazu-skeleton-items" }, items),
    ]),
  ]);
}

const KazuSkeleton = {
  name: "KazuSkeleton",
  props: {
    variant: { type: String, default: "grid" },
    count: { type: Number, default: 6 },
    label: { type: String, default: "読み込み中" },
    heading: { type: Boolean, default: false },
  },
  render() { return renderKazuSkeleton(h, this); },
};

export default KazuSkeleton;
