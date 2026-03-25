export type Unit = {
  label: string;
  representations: string[];
  toBase: (x: number) => number;
  fromBase: (x: number) => number;
};

export type UnitsDefinition = Record<
  string,
  { base: string; units: Record<string, Unit> }
>;
