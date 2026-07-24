import * as migration_20260724_010755 from './20260724_010755';
import * as migration_20260724_040709 from './20260724_040709';

export const migrations = [
  {
    up: migration_20260724_010755.up,
    down: migration_20260724_010755.down,
    name: '20260724_010755',
  },
  {
    up: migration_20260724_040709.up,
    down: migration_20260724_040709.down,
    name: '20260724_040709'
  },
];
