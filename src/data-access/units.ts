import { Preferences } from '@/types/preferences';
import { Unit, UnitsDefinition } from '@/types/unit';

const units = {
  length: {
    base: 'm',
    units: {
      m: {
        label: 'Meter (m)',
        representations: ['m', 'meter', 'meters'],
        toBase: (x: number) => x,
        fromBase: (x: number) => x,
      },
      km: {
        label: 'Kilometer (km)',
        representations: ['km', 'kms', 'kilometer', 'kilometers'],
        toBase: (x: number) => x * 1000,
        fromBase: (x: number) => x / 1000,
      },
      cm: {
        label: 'Centimeter (cm)',
        representations: ['cm', 'centimeter', 'centimeters'],
        toBase: (x: number) => x * 0.01,
        fromBase: (x: number) => x * 100,
      },
      mm: {
        label: 'Millimeter (mm)',
        representations: ['mm', 'millimeter', 'millimeters'],
        toBase: (x: number) => x * 0.001,
        fromBase: (x: number) => x * 1000,
      },
      µm: {
        label: 'Micrometer (µm)',
        representations: [
          'µm',
          'um',
          'micrometer',
          'micrometers',
          'micron',
          'microns',
        ],
        toBase: (x: number) => x * 1e-6,
        fromBase: (x: number) => x * 1e6,
      },
      nm: {
        label: 'Nanometer (nm)',
        representations: ['nm', 'nanometer', 'nanometers'],
        toBase: (x: number) => x * 1e-9,
        fromBase: (x: number) => x * 1e9,
      },
      in: {
        label: 'Inch (in)',
        representations: ['in', 'inch', 'inches', '"'],
        toBase: (x: number) => x * 0.0254,
        fromBase: (x: number) => x / 0.0254,
      },
      ft: {
        label: 'Foot (ft)',
        representations: ['ft', 'foot', 'feet', "'"],
        toBase: (x: number) => x * 0.3048,
        fromBase: (x: number) => x / 0.3048,
      },
      yd: {
        label: 'Yard (yd)',
        representations: ['yd', 'yard', 'yards'],
        toBase: (x: number) => x * 0.9144,
        fromBase: (x: number) => x / 0.9144,
      },
      mi: {
        label: 'Mile (mi)',
        representations: ['mi', 'mile', 'miles'],
        toBase: (x: number) => x * 1609.344,
        fromBase: (x: number) => x / 1609.344,
      },
      nmi: {
        label: 'Nautical Mile (nmi)',
        representations: ['nmi', 'nautical mile', 'nautical miles'],
        toBase: (x: number) => x * 1852,
        fromBase: (x: number) => x / 1852,
      },
    },
  },

  mass: {
    base: 'kg',
    units: {
      kg: {
        label: 'Kilogram (kg)',
        representations: ['kg', 'kilogram', 'kilograms'],
        toBase: (x: number) => x,
        fromBase: (x: number) => x,
      },
      g: {
        label: 'Gram (g)',
        representations: ['g', 'gram', 'grams'],
        toBase: (x: number) => x * 0.001,
        fromBase: (x: number) => x * 1000,
      },
      mg: {
        label: 'Milligram (mg)',
        representations: ['mg', 'milligram', 'milligrams'],
        toBase: (x: number) => x * 1e-6,
        fromBase: (x: number) => x * 1e6,
      },
      µg: {
        label: 'Microgram (µg)',
        representations: ['µg', 'ug', 'microgram', 'micrograms'],
        toBase: (x: number) => x * 1e-9,
        fromBase: (x: number) => x * 1e9,
      },
      t: {
        label: 'Metric Ton (t)',
        representations: ['t', 'tonne', 'tonnes', 'metric ton', 'metric tons'],
        toBase: (x: number) => x * 1000,
        fromBase: (x: number) => x / 1000,
      },
      lb: {
        label: 'Pound (lb)',
        representations: ['lb', 'lbs', 'pound', 'pounds'],
        toBase: (x: number) => x * 0.45359237,
        fromBase: (x: number) => x / 0.45359237,
      },
      oz: {
        label: 'Ounce (oz)',
        representations: ['oz', 'ounce', 'ounces'],
        toBase: (x: number) => x * 0.028349523125,
        fromBase: (x: number) => x / 0.028349523125,
      },
      st: {
        label: 'Stone (st)',
        representations: ['st', 'stone', 'stones'],
        toBase: (x: number) => x * 6.35029318,
        fromBase: (x: number) => x / 6.35029318,
      },
    },
  },

  temperature: {
    base: 'c',
    units: {
      c: {
        label: 'Celsius (°C)',
        representations: ['°C', 'C', 'c', 'celsius', 'centigrade'],
        toBase: (x: number) => x,
        fromBase: (x: number) => x,
      },
      f: {
        label: 'Fahrenheit (°F)',
        representations: ['°F', 'F', 'f', '°f', 'fahrenheit'],
        toBase: (x: number) => (x - 32) * (5 / 9),
        fromBase: (x: number) => x * (9 / 5) + 32,
      },

    },
  },

  area: {
    base: 'm2',
    units: {
      m2: {
        label: 'Square Meter (m²)',
        representations: ['m²', 'm2', 'square meter', 'square meters'],
        toBase: (x: number) => x,
        fromBase: (x: number) => x,
      },
      km2: {
        label: 'Square Kilometer (km²)',
        representations: [
          'km²',
          'km2',
          'square kilometer',
          'square kilometers',
        ],
        toBase: (x: number) => x * 1e6,
        fromBase: (x: number) => x / 1e6,
      },
      cm2: {
        label: 'Square Centimeter (cm²)',
        representations: [
          'cm²',
          'cm2',
          'square centimeter',
          'square centimeters',
        ],
        toBase: (x: number) => x * 1e-4,
        fromBase: (x: number) => x * 1e4,
      },
      mm2: {
        label: 'Square Millimeter (mm²)',
        representations: [
          'mm²',
          'mm2',
          'square millimeter',
          'square millimeters',
        ],
        toBase: (x: number) => x * 1e-6,
        fromBase: (x: number) => x * 1e6,
      },
      ha: {
        label: 'Hectare (ha)',
        representations: ['ha', 'hectare', 'hectares'],
        toBase: (x: number) => x * 10000,
        fromBase: (x: number) => x / 10000,
      },
      ac: {
        label: 'Acre (ac)',
        representations: ['ac', 'acre', 'acres'],
        toBase: (x: number) => x * 4046.8564224,
        fromBase: (x: number) => x / 4046.8564224,
      },
      ft2: {
        label: 'Square Foot (ft²)',
        representations: ['ft²', 'ft2', 'square foot', 'square feet'],
        toBase: (x: number) => x * 0.09290304,
        fromBase: (x: number) => x / 0.09290304,
      },
      in2: {
        label: 'Square Inch (in²)',
        representations: ['in²', 'in2', 'square inch', 'square inches'],
        toBase: (x: number) => x * 0.00064516,
        fromBase: (x: number) => x / 0.00064516,
      },
      yd2: {
        label: 'Square Yard (yd²)',
        representations: ['yd²', 'yd2', 'square yard', 'square yards'],
        toBase: (x: number) => x * 0.83612736,
        fromBase: (x: number) => x / 0.83612736,
      },
      mi2: {
        label: 'Square Mile (mi²)',
        representations: ['mi²', 'mi2', 'square mile', 'square miles'],
        toBase: (x: number) => x * 2589988.110336,
        fromBase: (x: number) => x / 2589988.110336,
      },
    },
  },

  volume: {
    base: 'l',
    units: {
      l: {
        label: 'Liter (L)',
        representations: ['L', 'l', 'liter', 'liters', 'litre', 'litres'],
        toBase: (x: number) => x,
        fromBase: (x: number) => x,
      },
      ml: {
        label: 'Milliliter (mL)',
        representations: [
          'mL',
          'ml',
          'milliliter',
          'milliliters',
          'millilitre',
          'millilitres',
        ],
        toBase: (x: number) => x * 0.001,
        fromBase: (x: number) => x * 1000,
      },
      m3: {
        label: 'Cubic Meter (m³)',
        representations: ['m³', 'm3', 'cubic meter', 'cubic meters'],
        toBase: (x: number) => x * 1000,
        fromBase: (x: number) => x / 1000,
      },
      cm3: {
        label: 'Cubic Centimeter (cm³)',
        representations: [
          'cm³',
          'cm3',
          'cubic centimeter',
          'cubic centimeters',
          'cc',
        ],
        toBase: (x: number) => x * 0.001,
        fromBase: (x: number) => x * 1000,
      },
      ft3: {
        label: 'Cubic Foot (ft³)',
        representations: ['ft³', 'ft3', 'cubic foot', 'cubic feet'],
        toBase: (x: number) => x * 28.316846592,
        fromBase: (x: number) => x / 28.316846592,
      },
      in3: {
        label: 'Cubic Inch (in³)',
        representations: ['in³', 'in3', 'cubic inch', 'cubic inches'],
        toBase: (x: number) => x * 0.016387064,
        fromBase: (x: number) => x / 0.016387064,
      },
      gal: {
        label: 'Gallon (gal)',
        representations: [
          'gal',
          'gallon',
          'gallons',
          'us gallon',
          'us gallons',
        ],
        toBase: (x: number) => x * 3.785411784,
        fromBase: (x: number) => x / 3.785411784,
      },
      qt: {
        label: 'Quart (qt)',
        representations: ['qt', 'quart', 'quarts'],
        toBase: (x: number) => x * 0.946352946,
        fromBase: (x: number) => x / 0.946352946,
      },
      pt: {
        label: 'Pint (pt)',
        representations: ['pt', 'pint', 'pints'],
        toBase: (x: number) => x * 0.473176473,
        fromBase: (x: number) => x / 0.473176473,
      },
      cup: {
        label: 'Cup',
        representations: ['cup', 'cups'],
        toBase: (x: number) => x * 0.2365882365,
        fromBase: (x: number) => x / 0.2365882365,
      },
      floz: {
        label: 'Fluid Ounce (fl oz)',
        representations: ['fl oz', 'floz', 'fluid ounce', 'fluid ounces'],
        toBase: (x: number) => x * 0.0295735296,
        fromBase: (x: number) => x / 0.0295735296,
      },
      tbsp: {
        label: 'Tablespoon (tbsp)',
        representations: ['tbsp', 'tablespoon', 'tablespoons'],
        toBase: (x: number) => x * 0.0147867648,
        fromBase: (x: number) => x / 0.0147867648,
      },
      tsp: {
        label: 'Teaspoon (tsp)',
        representations: ['tsp', 'teaspoon', 'teaspoons'],
        toBase: (x: number) => x * 0.00492892159,
        fromBase: (x: number) => x / 0.00492892159,
      },
    },
  },

  speed: {
    base: 'ms',
    units: {
      ms: {
        label: 'Meter/Second (m/s)',
        representations: ['m/s', 'ms', 'meters per second'],
        toBase: (x: number) => x,
        fromBase: (x: number) => x,
      },
      kmh: {
        label: 'Kilometer/Hour (km/h)',
        representations: ['km/h', 'kmh', 'kph', 'kilometers per hour'],
        toBase: (x: number) => x / 3.6,
        fromBase: (x: number) => x * 3.6,
      },
      mph: {
        label: 'Mile/Hour (mph)',
        representations: ['mph', 'miles per hour'],
        toBase: (x: number) => x * 0.44704,
        fromBase: (x: number) => x / 0.44704,
      },
      knot: {
        label: 'Knot (kn)',
        representations: ['kn', 'knot', 'knots', 'kt'],
        toBase: (x: number) => x * 0.514444,
        fromBase: (x: number) => x / 0.514444,
      },
      fts: {
        label: 'Foot/Second (ft/s)',
        representations: ['ft/s', 'fts', 'feet per second'],
        toBase: (x: number) => x * 0.3048,
        fromBase: (x: number) => x / 0.3048,
      },
    },
  },

  pressure: {
    base: 'pa',
    units: {
      pa: {
        label: 'Pascal (Pa)',
        representations: ['pa', 'pascal', 'pascals'],
        toBase: (x: number) => x,
        fromBase: (x: number) => x,
      },
      kpa: {
        label: 'Kilopascal (kPa)',
        representations: ['kpa', 'kilopascal', 'kilopascals'],
        toBase: (x: number) => x * 1000,
        fromBase: (x: number) => x / 1000,
      },
      mpa: {
        label: 'Megapascal (MPa)',
        representations: ['mpa', 'megapascal', 'megapascals'],
        toBase: (x: number) => x * 1e6,
        fromBase: (x: number) => x / 1e6,
      },
      bar: {
        label: 'Bar (bar)',
        representations: ['bar', 'bars'],
        toBase: (x: number) => x * 100000,
        fromBase: (x: number) => x / 100000,
      },
      mbar: {
        label: 'Millibar (mbar)',
        representations: ['mbar', 'millibar', 'millibars'],
        toBase: (x: number) => x * 100,
        fromBase: (x: number) => x / 100,
      },
      psi: {
        label: 'PSI (psi)',
        representations: ['psi', 'pounds per square inch'],
        toBase: (x: number) => x * 6894.757293168,
        fromBase: (x: number) => x / 6894.757293168,
      },
      atm: {
        label: 'Atmosphere (atm)',
        representations: ['atm', 'atmosphere', 'atmospheres'],
        toBase: (x: number) => x * 101325,
        fromBase: (x: number) => x / 101325,
      },
      mmhg: {
        label: 'Millimeter Mercury (mmHg)',
        representations: ['mmhg', 'torr', 'mm hg'],
        toBase: (x: number) => x * 133.322387415,
        fromBase: (x: number) => x / 133.322387415,
      },
      inhg: {
        label: 'Inch Mercury (inHg)',
        representations: ['inhg', 'in hg', 'inches of mercury'],
        toBase: (x: number) => x * 3386.389,
        fromBase: (x: number) => x / 3386.389,
      },
    },
  },

  energy: {
    base: 'j',
    units: {
      j: {
        label: 'Joule (J)',
        representations: ['J', 'j', 'joule', 'joules'],
        toBase: (x: number) => x,
        fromBase: (x: number) => x,
      },
      kj: {
        label: 'Kilojoule (kJ)',
        representations: ['kj', 'kilojoule', 'kilojoules'],
        toBase: (x: number) => x * 1000,
        fromBase: (x: number) => x / 1000,
      },
      mj: {
        label: 'Megajoule (MJ)',
        representations: ['mj', 'megajoule', 'megajoules'],
        toBase: (x: number) => x * 1e6,
        fromBase: (x: number) => x / 1e6,
      },
      cal: {
        label: 'Calorie (cal)',
        representations: ['cal', 'calorie', 'calories'],
        toBase: (x: number) => x * 4.184,
        fromBase: (x: number) => x / 4.184,
      },
      kcal: {
        label: 'Kilocalorie (kcal)',
        representations: [
          'kcal',
          'kilocalorie',
          'kilocalories',
          'food calorie',
          'food calories',
        ],
        toBase: (x: number) => x * 4184,
        fromBase: (x: number) => x / 4184,
      },
      wh: {
        label: 'Watt-Hour (Wh)',
        representations: ['Wh', 'wh', 'watt hour', 'watt hours'],
        toBase: (x: number) => x * 3600,
        fromBase: (x: number) => x / 3600,
      },
      kwh: {
        label: 'Kilowatt-Hour (kWh)',
        representations: ['kWh', 'kwh', 'kilowatt hour', 'kilowatt hours'],
        toBase: (x: number) => x * 3600000,
        fromBase: (x: number) => x / 3600000,
      },
      btu: {
        label: 'BTU (BTU)',
        representations: [
          'BTU',
          'btu',
          'british thermal unit',
          'british thermal units',
        ],
        toBase: (x: number) => x * 1055.05585262,
        fromBase: (x: number) => x / 1055.05585262,
      },
      ev: {
        label: 'Electronvolt (eV)',
        representations: ['eV', 'ev', 'electronvolt', 'electronvolts'],
        toBase: (x: number) => x * 1.602176634e-19,
        fromBase: (x: number) => x / 1.602176634e-19,
      },
    },
  },

  power: {
    base: 'w',
    units: {
      w: {
        label: 'Watt (W)',
        representations: ['W', 'w', 'watt', 'watts'],
        toBase: (x: number) => x,
        fromBase: (x: number) => x,
      },
      kw: {
        label: 'Kilowatt (kW)',
        representations: ['kW', 'kw', 'kilowatt', 'kilowatts'],
        toBase: (x: number) => x * 1000,
        fromBase: (x: number) => x / 1000,
      },
      mw: {
        label: 'Megawatt (MW)',
        representations: ['MW', 'mw', 'megawatt', 'megawatts'],
        toBase: (x: number) => x * 1e6,
        fromBase: (x: number) => x / 1e6,
      },
      gw: {
        label: 'Gigawatt (GW)',
        representations: ['GW', 'gw', 'gigawatt', 'gigawatts'],
        toBase: (x: number) => x * 1e9,
        fromBase: (x: number) => x / 1e9,
      },
      hp: {
        label: 'Horsepower (hp)',
        representations: ['hp', 'horsepower'],
        toBase: (x: number) => x * 745.69987158227,
        fromBase: (x: number) => x / 745.69987158227,
      },
    },
  },
} satisfies UnitsDefinition;

/**
 * Looks up one or more units by their representation strings (e.g. 'km', 'mi', 'ft').
 * Returns an array in the same order as the inputs — undefined for any representation not found.
 *
 * @example
 * const [km, mi] = findUnitsByRepresentation('km', 'mi');
 * km; // { unit: Unit, category: 'length' }
 */
export function findUnitsByRepresentation(
  ...representations: string[]
): { unit: Unit | undefined; category: string | undefined }[] {
  return representations.map((representation) => {
    for (const [category, data] of Object.entries(units)) {
      for (const unit of Object.values(data.units)) {
        if (unit.representations.includes(representation))
          return { unit, category };
      }
    }
    return { unit: undefined, category: undefined };
  });
}

export function findUnitByRepresentation(representation: string): {
  unit: Unit | undefined;
  category: string | undefined;
} {
  for (const [category, data] of Object.entries(units)) {
    for (const unit of Object.values(data.units)) {
      if (unit.representations.includes(representation))
        return { unit, category };
    }
  }
  return { unit: undefined, category: undefined };
}

/**
 * Finds the user's preferred unit for a given category based on their preferences.
 * Returns the preferred unit if found, or undefined if not found or if the category is not in user preferences.
 *
 */

export function findUnitFromUserPreferences({
  userPreferences,
  category,
}: {
  userPreferences: Preferences;
  category: string;
}): Unit | undefined {
  const pref =
    userPreferences.units[category as keyof typeof userPreferences.units];
  if (!pref.enabled) return undefined;
  return (units[category as keyof typeof units]?.units as Record<string, Unit>)[
    pref.unit
  ];
}

export default units;
