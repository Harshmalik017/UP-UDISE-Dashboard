import fs from "node:fs";
import Ajv from "ajv";

const schemaUrl = new URL("../data/schemas/observation.schema.json", import.meta.url);
const schema = JSON.parse(fs.readFileSync(schemaUrl, "utf8"));
const samples = JSON.parse(fs.readFileSync(0, "utf8"));

if (!Array.isArray(samples)) {
  throw new TypeError("Schema validation input must be an array of observations.");
}

const validate = new Ajv({ allErrors: true }).compile(schema);
const failures = [];

samples.forEach((sample, index) => {
  if (!validate(sample)) {
    failures.push({ index, errors: validate.errors });
  }
});

if (failures.length > 0) {
  console.error(JSON.stringify(failures.slice(0, 20), null, 2));
  process.exitCode = 1;
} else {
  process.stdout.write(JSON.stringify({ valid: true, validated: samples.length }));
}
