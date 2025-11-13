import { XMLParser, XMLBuilder } from 'fast-xml-parser';
import * as YAML from 'yaml';

export class DataConverter {
  public static xmlToJson(xml: string, prettyPrint: boolean = true): string {
    try {
      const parser = new XMLParser({
        ignoreAttributes: false,
        attributeNamePrefix: '@_',
      });

      const result = parser.parse(xml);
      return prettyPrint ? JSON.stringify(result, null, 2) : JSON.stringify(result);
    } catch (error) {
      throw new Error(`XML to JSON conversion failed: ${(error as Error).message}`);
    }
  }

  public static jsonToXml(json: string, prettyPrint: boolean = true): string {
    try {
      const obj = JSON.parse(json);
      const builder = new XMLBuilder({
        ignoreAttributes: false,
        attributeNamePrefix: '@_',
        format: prettyPrint,
        indentBy: '  ',
      });

      return builder.build(obj);
    } catch (error) {
      throw new Error(`JSON to XML conversion failed: ${(error as Error).message}`);
    }
  }

  public static yamlToJson(yaml: string, prettyPrint: boolean = true): string {
    try {
      const obj = YAML.parse(yaml);
      return prettyPrint ? JSON.stringify(obj, null, 2) : JSON.stringify(obj);
    } catch (error) {
      throw new Error(`YAML to JSON conversion failed: ${(error as Error).message}`);
    }
  }

  public static jsonToYaml(json: string): string {
    try {
      const obj = JSON.parse(json);
      return YAML.stringify(obj);
    } catch (error) {
      throw new Error(`JSON to YAML conversion failed: ${(error as Error).message}`);
    }
  }
}
