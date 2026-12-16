---
layout: page
title: Update the Router and the Relay
---

This page tells you how to update the Router and the Relay. Always use the latest version. New versions
correct problems, which include security problems.

The installation packages do not contain the configuration of the Router and the Relay. An update or an
uninstallation does not replace or delete the configuration files.

**CAUTION!** Make a [backup](/docs/backup-router-and-relay) of the configuration before you update the
software. Without a backup, you can lose the configuration.

## Automatic update
The Router and the Relay can download and install an update. Administrator rights are necessary. On
Linux, use `sudo`.

To update the software, run these commands:

```bash
aspia_router --install-update
aspia_relay --install-update
```

By default, the Router and the Relay use the stable channel of the official server. To change the server
or the channel, change the `[update]` section of the configuration file. Refer to the configuration file
of the [Router](/docs/router#config-file) and of the [Relay](/docs/relay#config-file).

To use a different channel for only one command, add the `--update-channel beta` or
`--update-channel alpha` argument.

To do a check for an update without the installation, use the `--check-update` argument.

<br/>

## Manual update

### Windows
1. Download the MSI installation packages from the
   [downloads](https://github.com/dchapyshev/aspia/releases) page.

2. Install the packages.

### Linux
This example shows an update from a computer with Windows. If you use a different operating system, some
steps can be different.

[PuTTY](https://putty.software/) is necessary to connect to the server through SSH. Download PuTTY before
you start.

1. Download the installation packages from the
   [downloads](https://github.com/dchapyshev/aspia/releases) page to the ```C:\temp``` directory. If you
   use a different directory, change the path in the commands below.

2. Open a terminal in the directory that contains PuTTY.

3. To copy the installation packages to the server, run these commands:

   ```bash
   ./pscp -pw <password> C:/temp/aspia-router-<version>-x86_64.deb <user_name>@<address>:/tmp/
   ./pscp -pw <password> C:/temp/aspia-relay-<version>-x86_64.deb <user_name>@<address>:/tmp/
   ```

   On RHEL and compatible systems, copy the RPM packages.

4. Use PuTTY to connect to the server through SSH.

5. To install the packages, run these commands:

   ```bash
   Ubuntu
     sudo apt install /tmp/aspia-router-<version>-x86_64.deb
     sudo apt install /tmp/aspia-relay-<version>-x86_64.deb

   RHEL and compatible
     sudo dnf install /tmp/aspia-router-<version>-x86_64.rpm
     sudo dnf install /tmp/aspia-relay-<version>-x86_64.rpm
   ```

   Each package stops its service before the update and starts the service again after the update.
