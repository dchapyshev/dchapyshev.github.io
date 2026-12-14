---
layout: page
title: Update mirror
---

An update mirror is a copy of the official updates on your own server. Hosts and Clients of version
3.8.0 or later, Routers and Relays of version 3.9.1 or later can receive updates from it instead of
the official server.

The files of the updates are digitally signed and must be copied without changes.

## Files
A mirror is a directory with the following structure:

```text
<channel>.json
<channel>.json.signatures
versions/
  <version>.json
  <version>.json.signatures
files/
  <version>/
    <installation packages>
```

<br/>
To prepare the files:

  1. Download `https://aspia.org/updates/<channel>.json` and `https://aspia.org/updates/<channel>.json.signatures` for each update channel used: `stable`, `beta` or `alpha`.
  2. Find the required versions in the `<channel>.json` files. `source` is the installed version, `target` is the version it is updated to. The value `@latest` means the version specified in `latest`.
  3. For each required version download `https://aspia.org/updates/versions/<version>.json` and `https://aspia.org/updates/versions/<version>.json.signatures`.
  4. For each required version download the installation packages of the applications updated from the mirror for the operating systems used from the [releases](https://github.com/dchapyshev/aspia/releases) page.

<br/>
The files of the channels and versions (steps 1 and 3) can also be obtained from the
[updates](https://github.com/dchapyshev/dchapyshev.github.io/tree/master/updates) directory of the
Git repository.

When a new version is released, first add the files of this version to the mirror and then replace
the files of the channels.

## Web server
Publish the directory on a web server over HTTP or HTTPS. If HTTPS is used, the computers must trust
the certificate of the server.

The address of the mirror is the address of this directory. For example, if the address of the mirror
is `https://example.com/aspia`, the files of the stable channel must be available at the following
addresses:

```text
https://example.com/aspia/stable.json
https://example.com/aspia/stable.json.signatures
```

<br/>

## Configuring the applications
Enter the address of the mirror in the settings of the application:

| Application                | Parameter                                                                                                     |
|----------------------------|---------------------------------------------------------------------------------------------------------------|
| Host                       | The **Update server** field on the **Updates** tab. It is not available if the Host is connected to a Router. |
| Client                     | The **Change Update Server...** button on the **Update** page.                                                |
| Host and Client on Android | The **Update server** field in the **Updates** section.                                                       |
| Router and Relay           | The `address` parameter of the `[update]` section of the configuration file.                                  |
