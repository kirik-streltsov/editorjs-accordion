import type {
  API,
  BlockToolConstructorOptions,
  BlockToolData,
  ToolConfig,
} from "@editorjs/editorjs";
import dom from "./dom";

export interface AccordionConfig extends ToolConfig {
  titlePlaceholder: string;
  contentPlaceholder: string;
}

export interface AccordionData extends BlockToolData {
  title: string;
  content: string;
}

export class Accordion {
  private titlePlaceholder: string;
  private contentPlaceholder: string;
  private api: API;
  private data: AccordionData;

  constructor(
    config: BlockToolConstructorOptions<AccordionData, AccordionConfig>
  ) {
    this.api = config.api;
    this.data = config.data;
    this.titlePlaceholder = config.config?.titlePlaceholder || "Title";
    this.contentPlaceholder = config.config?.contentPlaceholder || "Content";
  }

  static get toolbox() {
    return {
      title: "Accordion",
      icon: '<svg fill="#000000" viewBox="0 0 32 32" version="1.1" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <title>layout7</title> <path d="M3 4v25h25v-25h-25zM27 28h-23v-17h23v17zM27 10h-23v-5h23v5z"></path> </g></svg>',
    };
  }

  public render(): HTMLElement {
    const wrapper = dom.createElement({
      tag: "div",
    });

    const titleInput = dom.createElement({
      tag: "input",
      attributes: { id: "title-input", placeholder: this.titlePlaceholder },
      classes: [this.api.styles.input],
      listeners: {
        input: (e: Event) => {
          this.data.title = (e.target as HTMLInputElement).value;
        },
      },
    });
    wrapper.appendChild(titleInput);

    const contentInput = dom.createElement({
      tag: "textarea",
      attributes: {
        id: "content-input",
        placeholder: this.contentPlaceholder,
        rows: "10",
      },
      classes: [this.api.styles.input],
      styles: {
        marginTop: "1rem",
        resize: "none",
        fontFamily: "Arial, Helvetica, sans-serif",
      },
      listeners: {
        input: (e: Event) => {
          this.data.content = (e.target as HTMLTextAreaElement).value;
        },
      },
    });
    wrapper.appendChild(contentInput);

    return wrapper;
  }

  public save() {
    return this.data;
  }
}
