export enum ToolCategoryEnum {
  FORMATTERS = 'formatters',
  VALIDATORS = 'validators',
  MINIFIERS = 'minifiers',
  CONVERTERS = 'converters',
  ENCODERS = 'encoders',
  ESCAPERS = 'escapers',
  TESTERS = 'testers',
  GENERATORS = 'generators',
  UTILITIES = 'utilities',
  CRYPTOGRAPHY = 'cryptography',
}

export enum HashAlgorithm {
  MD5 = 'md5',
  SHA1 = 'sha1',
  SHA256 = 'sha256',
  SHA384 = 'sha384',
  SHA512 = 'sha512',
  RIPEMD160 = 'ripemd160',
}

export enum EncodingType {
  UTF8 = 'utf8',
  UTF16 = 'utf16',
  ISO_8859_1 = 'iso-8859-1',
  WINDOWS_1252 = 'windows-1252',
  ASCII = 'ascii',
}

export enum SQLDialect {
  MYSQL = 'mysql',
  POSTGRESQL = 'postgresql',
  SQL_SERVER = 'sqlserver',
  ORACLE = 'oracle',
  GENERIC = 'generic',
}

export enum OutputFormat {
  HEX = 'hex',
  BASE64 = 'base64',
  BINARY = 'binary',
}
