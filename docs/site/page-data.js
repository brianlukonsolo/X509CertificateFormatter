window.PROJECT = {
  "repo": "X509CertificateFormatter",
  "name": "X.509 Formatter",
  "mark": "certificate",
  "accent": "#416875",
  "soft": "#e7f0f3",
  "eyebrow": "JAVA / TEXT FORMATTING / PEM ARMOUR",
  "title": "One long line.",
  "italic": "A readable envelope.",
  "intro": "A focused Java command-line utility that wraps a single-line base64 certificate string into 64-character lines and adds the certificate boundary markers.",
  "tags": [
    "64-character wrapping",
    "Command-line Java utility",
    "Text formatting only"
  ],
  "figure": [
    "SINGLE-LINE BASE64",
    "64-CHARACTER LINES",
    "CERTIFICATE BOUNDARIES"
  ],
  "heroCode": "-----BEGIN CERTIFICATE-----\n<base64 text, wrapped at 64 characters>\n-----END CERTIFICATE-----",
  "facts": [
    [
      "64",
      "CHARACTERS PER LINE"
    ],
    [
      "UTF-8",
      "INPUT FILE READING"
    ],
    [
      "stdout",
      "FORMATTED OUTPUT"
    ],
    [
      "Text",
      "NO CERTIFICATE VALIDATION"
    ]
  ],
  "features": [
    [
      "Read a file.",
      "LoadCertificateBase64String reads a UTF-8 file and trims its outer whitespace."
    ],
    [
      "Wrap the text.",
      "FormatInto64CharacterLines inserts the platform line separator after each 64 characters."
    ],
    [
      "Add the envelope.",
      "AddX509StartAndEndLines surrounds the wrapped text with BEGIN CERTIFICATE and END CERTIFICATE markers."
    ]
  ],
  "flow": [
    "Path argument → UTF-8 text",
    "Wrap 64 characters per line",
    "Add boundaries → print stdout"
  ],
  "code": "String formatted = new FormatInto64CharacterLines()\n    .format(64, singleLineBase64);\nString pem = new AddX509StartAndEndLines()\n    .encapsulateCert(formatted);",
  "codeFile": "src/main/java/com/brianlukonsolo/Application.java",
  "start": "mvn package\njava -jar target/X590CertificateFormatter-1.0-SNAPSHOT.jar \\\n  exampleInputFile/dummyX509CertificateString",
  "startNote": "The historical Maven artifact is spelled X590CertificateFormatter (with a zero), while the repository name is X509CertificateFormatter.",
  "scope": "Formatting does not establish certificate validity, signature trust, identity, or expiry. The Java utility does not parse or validate X.509/ASN.1 data. The browser’s default sample is synthetic text, not a real certificate. Never paste a private key.",
  "sources": [
    "README.md",
    "pom.xml",
    "src/main/java/com/brianlukonsolo/operations/LoadCertificateBase64String.java",
    "src/main/java/com/brianlukonsolo/operations/FormatInto64CharacterLines.java",
    "src/main/java/com/brianlukonsolo/operations/AddX509StartAndEndLines.java"
  ],
  "demo": "certificate",
  "demoTitle": "See the 64-character boundary.",
  "demoDescription": "A local text formatter mirrors the wrapping and envelope operations. It does not decode or validate a certificate. The starting text is a synthetic formatting sample.",
  "fields": [
    [
      "text",
      "Synthetic single-line sample",
      "U3ludGhldGljLWZvcm1hdHRpbmctc2FtcGxlLW5vdC1hLWNlcnRpZmljYXRlLVN5bnRoZXRpYy1mb3JtYXR0aW5nLXNhbXBsZS1ub3QtYS1jZXJ0aWZpY2F0ZQ==",
      null,
      "textarea"
    ]
  ],
  "action": "Format sample text",
  "test": "BEGIN CERTIFICATE"
};
