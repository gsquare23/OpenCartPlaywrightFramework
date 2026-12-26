
import Ajv from 'ajv';

export class SchemaValidator {

  private static ajv = new Ajv({
    allErrors: true,
    strict: false
  });

  static validate(
    schema: object,
    responseBody: unknown
  ): void {

    const validateSchema = this.ajv.compile(schema);

    const isValid = validateSchema(responseBody);

    if (!isValid) {
      throw new Error(
        `Schema validation failed:\n${JSON.stringify(
          validateSchema.errors,
          null,
          2
        )}`
      );
    }
  }
}
