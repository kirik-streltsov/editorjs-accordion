interface ElementConfig<
  T extends keyof HTMLElementTagNameMap,
  E extends keyof GlobalEventHandlersEventMap
> {
  tag: T;
  attributes?: { [name: string]: string };
  classes?: string[];
  styles?: { [name in keyof CSSStyleDeclaration]?: string };
  listeners?: { [name in E]: (e: Event) => void };
}

const dom = {
  createElement<
    T extends keyof HTMLElementTagNameMap,
    E extends keyof GlobalEventHandlersEventMap
  >(config: ElementConfig<T, E>): HTMLElementTagNameMap[T] {
    const element = document.createElement(config.tag);

    config.classes?.forEach(c => element.classList.add(c));

    if (config.attributes) {
      Object.entries(config.attributes).forEach((attribute: [string, string]) =>
        element.setAttribute(attribute[0], attribute[1])
      );
    }

    if (config.styles) Object.assign(element.style, config.styles);

    if (config.listeners) {
      Object.entries(config.listeners).forEach(listener =>
        element.addEventListener(listener[0], listener[1] as EventListener)
      );
    }
    return element;
  },
};

export default dom;
