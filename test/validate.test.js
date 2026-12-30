const { validateYaml } = require('../src/validate');

test('valid demo-init.yml passes validation', () => {
  const result = validateYaml('./examples/demo-init.yml');
  expect(result.valid).toBe(true);
});

test('invalid schema fails validation', () => {
  const badYaml = `
cli:
  name: "demo-init"
  commands:
    - name: init
      arguments:
        - name: configFile
          type: string
          default:
            value: "config.json"
            fromConfig: "files.default"
  `;
  const result = validateYaml(badYaml, { isFile: false });
  expect(result.valid).toBe(false);
});

test('invalid YAML syntax returns a readable validation error', () => {
  const result = validateYaml('cli: [unfinished', { isFile: false });
  expect(result.valid).toBe(false);
  expect(result.errors).toHaveLength(1);
  expect(result.errors[0].keyword).toBe('yaml');
  expect(result.errors[0].message).toBe(
    'The provided file is not a valid YAML document. Please check its syntax.'
  );
});

test('missing files still raise a file error', () => {
  expect(() => validateYaml('./examples/does-not-exist.yml')).toThrow(
    expect.objectContaining({ code: 'ENOENT' })
  );
});
