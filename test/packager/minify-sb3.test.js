import {test} from 'node:test';
import assert from 'node:assert';
import optimizeSb3 from '../../src/packager/minify/sb3.js';

const clone = (obj) => JSON.parse(JSON.stringify(obj));

const emptyTarget = () => ({
  name: '',
  blocks: {},
  comments: {},
  variables: {},
  lists: {},
  tables: {},
  broadcasts: {},
});

test('does not throw if project does not have monitors', () => {
  const data = {
    targets: [],
    meta: {}
  };
  optimizeSb3(clone(data));
});

test('preserves comments', () => {
  const data = {
    targets: [
      {
        ...emptyTarget(),
        comments: {
          "a": {
            "text": "wregoiujji"
          },
          "b": {
            "text": " // _gamepad_"
          }
        }
      }
    ]
  };
  const optimized = optimizeSb3(clone(data));
  assert.deepStrictEqual(Object.values(optimized.targets[0].comments), [
    {
      text: "wregoiujji"
    },
    {
      text: " // _gamepad_"
    }
  ]);
});
