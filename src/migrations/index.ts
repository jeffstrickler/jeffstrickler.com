import * as migration_20260724_010755 from './20260724_010755';
import * as migration_20260724_040709 from './20260724_040709';
import * as migration_20260724_042459 from './20260724_042459';
import * as migration_20260724_051323 from './20260724_051323';

export const migrations = [
  {
    up: migration_20260724_010755.up,
    down: migration_20260724_010755.down,
    name: '20260724_010755',
  },
  {
    up: migration_20260724_040709.up,
    down: migration_20260724_040709.down,
    name: '20260724_040709',
  },
  {
    up: migration_20260724_042459.up,
    down: migration_20260724_042459.down,
    name: '20260724_042459',
  },
  {
    up: migration_20260724_051323.up,
    down: migration_20260724_051323.down,
    name: '20260724_051323'
  },
];
