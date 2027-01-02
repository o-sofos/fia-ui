/** What a component's page is made of. */

export interface Section {
  readonly id: string;
  readonly title: string;
  readonly text: string;
  /** Its file in demos/, without `.ts` */
  readonly file: string;
  readonly demo: () => HTMLElement;
}

export interface PropDoc {
  readonly type: string;
  /** What it is when left out; without one, the prop is required or has nothing to fall back on */
  readonly initial?: string;
  readonly required?: true;
  readonly text: string;
}

export interface ComponentPage {
  readonly slug: string;
  readonly name: string;
  readonly intro: string;
  readonly sections: readonly Section[];
  readonly props: Readonly<Record<string, PropDoc>>;
  /** What to import, when that isn't the component and what is in `also` */
  readonly imports?: readonly string[];
  /** What comes with it, such as the items of a list */
  readonly also?: readonly { readonly name: string; readonly props: Readonly<Record<string, PropDoc>> }[];
}

/** Every prop, or it doesn't compile: a table can't miss one or keep one that is gone. */
export type PropsOf<P> = Readonly<Record<keyof P & string, PropDoc>>;

