import assert from 'node:assert/strict';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { runnerImport } from 'vite';
import { AssignmentCode } from '../src/definition/assignment';
import { PersonType } from '../src/definition/person';

// the module chain reads import.meta.env, which only exists under Vite
const load = async <T>(path: string) => {
  const { module } = await runnerImport<T>(
    fileURLToPath(new URL(path, import.meta.url)),
    { configFile: false, resolve: { tsconfigPaths: true } }
  );
  return module;
};

const { SISTER_ASSIGNMENT } = await load<
  typeof import('../src/constants/index')
>('../src/constants/index.ts');
const { personRemoveBrotherAssignments } = await load<
  typeof import('../src/utils/person')
>('../src/utils/person.ts');

const ALL_CODES = Object.values(AssignmentCode).filter(
  (code): code is AssignmentCode => typeof code === 'number'
);

const createPerson = (female: boolean, values: AssignmentCode[]) =>
  ({
    person_data: {
      male: { value: !female, updatedAt: '' },
      female: { value: female, updatedAt: '' },
      assignments: ['main', 'group'].map((type) => ({
        type,
        updatedAt: 'old',
        values: [...values],
        classroom_qualifications: [
          { code: AssignmentCode.MM_BibleReading, classrooms: ['1'] },
          { code: AssignmentCode.MM_FollowingUp, classrooms: ['2'] },
        ],
      })),
    },
  }) as unknown as PersonType;

test('a sister keeps only the assignments sisters can have, in every view', () => {
  const person = createPerson(true, ALL_CODES);
  const result = personRemoveBrotherAssignments(person, 'new');

  for (const record of result.person_data.assignments) {
    assert.deepEqual(record.values.toSorted(), SISTER_ASSIGNMENT.toSorted());
    assert.equal(record.updatedAt, 'new');
    assert.deepEqual(record.classroom_qualifications, [
      { code: AssignmentCode.MM_FollowingUp, classrooms: ['2'] },
    ]);
  }

  assert.deepEqual(person, createPerson(true, ALL_CODES));
});

test('the timestamp is kept when none is given', () => {
  const result = personRemoveBrotherAssignments(createPerson(true, ALL_CODES));
  assert.equal(result.person_data.assignments[0].updatedAt, 'old');
});

test('brothers and valid sisters are returned untouched', () => {
  const brother = createPerson(false, ALL_CODES);
  const sister = createPerson(true, SISTER_ASSIGNMENT);

  assert.equal(personRemoveBrotherAssignments(brother, 'new'), brother);
  assert.equal(personRemoveBrotherAssignments(sister, 'new'), sister);
});
