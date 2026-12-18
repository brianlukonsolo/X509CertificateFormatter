<p align="center"><img src="docs/site/logo.svg" alt="X.509 Formatter logo" width="88"></p>

<p align="center">🌐 <strong><a href="https://brianlukonsolo.github.io/X509CertificateFormatter/">Open the project page →</a></strong></p>

<p align="center">🎬 <img src="docs/site/preview.gif" alt="X.509 Formatter: browser explorer preview, not a running backend" width="760"></p>

## 🌐 Project page

The [project page](https://brianlukonsolo.github.io/X509CertificateFormatter/) explains the implementation and includes a browser-only explorer. It does not connect to a running backend. GitHub Pages publishes the `docs/` folder from `main`, without a build step.

---

# Brian Lukonsolo's X509CertificateFormatter  
  A personal application I made to convert X509 base64 single-line strings into standard X509 certificates.

 To run the application, follow the instructions below:

 - [x] Clone this project with: `git clone https://github.com/brianlukonsolo/X590CertificateFormatter`
 - [x] Run a maven build: `mvn clean install`
 - [ ] Copy the Jar file to a convinient location (optional)
 - [x] Place your single-line base64 x509 certificate string in text file
 - [x] Run the Jar, passing the path to the text file as an argument: `java -jar X590CertificateFormatter-1.0-SNAPSHOT.jar /path/to/text/file.txt`

Your formatted certificate will be printed to stdout (your terminal or CMD prompt).
I may add more features later, enjoy! :)