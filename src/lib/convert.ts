import {
  findUnitByRepresentation,
  findUnitFromUserPreferences,
} from '@/data-access/units';
import { Preferences } from '@/types/preferences';
import { Unit } from '@/types/unit';

const convert = ({
  value,
  from,
  userPreferences,
}: {
  value: number;
  from: string;
  userPreferences: Preferences;
}): string => {
  const { unit: fromUnit, category: fromCategory } = findUnitByRepresentation(
    from.toLowerCase(),
  );

  if (!fromUnit || !fromCategory) throw new Error('Unknown unit');

  const toUnit = findUnitFromUserPreferences({
    userPreferences,
    category: fromCategory,
  });

  if (!toUnit)
    throw new Error('No preferred unit for category');
  if (fromUnit === toUnit) throw new Error('Same unit');

  // TODO: switch case to different conversion functions based on category (e.g. time, currency)
  return convertUnits({
    value,
    fromUnit,
    toUnit,
  });
};

const convertUnits = ({
  value,
  fromUnit,
  toUnit,
}: {
  value: number;
  fromUnit: Unit;
  toUnit: Unit;
}): string => {
  const valueInBase = fromUnit.toBase(value);
  const convertedValue = (
    Math.round(toUnit.fromBase(valueInBase) * 100) / 100
  ).toLocaleString();
  return `${convertedValue} ${toUnit.representations[0]}`;
};

export default convert;

// TODO:: convert time and currencies
