---
layout: page
title: Aspia Relay
---

## Table of contents
1. [Purpose](#purpose)
2. [Installing](#installing)
3. [Creating a configuration](#create-config)
4. [Service](#service)
5. [Configuration file](#config-file)
6. [Router public key](#router-public-key)
7. [Logs](#logs)
8. [Command line](#command-line)
9. [Notes](#notes)

## 1. Purpose <a name="purpose"></a>
Passes traffic between peers (Hosts and Clients) through itself. The Relay server must have a public IP address.
There can be a lot of Relay and they can be placed on separate machines from Router. The number of Relay servers can be from one or more.
You must install at least one Relay server. Router and Relay can only work together.

## 2. Installing <a name="installing"></a>

```bash
Windows x86_64
  Run aspia-relay-<version>-x86_64.msi and follow the instructions on the screen.

Ubuntu
  sudo apt install ./aspia-relay-<version>-x86_64.deb

RHEL and compatible
  sudo dnf install ./aspia-relay-<version>-x86_64.rpm
```

<br/>
The package installs the files of the Relay. To make the Relay ready for work, create the
configuration and register the service as described below.

<br/>

## 3. Creating a configuration <a name="create-config"></a>
**WARNING!** There must be no existing configuration file in the destination directory. The Relay
never overwrites the current configuration and creating a new configuration is possible only if the
previous one does not exist.

**WARNING!** Administrator rights are required to create a configuration.

```bash
Windows x86
  cd /d "C:\Program Files (x86)\Aspia\Relay"
  aspia_relay --create-config

Windows x64
  cd /d "C:\Program Files\Aspia\Relay"
  aspia_relay --create-config

Linux
  sudo aspia_relay --create-config
```

<br/>
The created configuration contains the default values only. Before starting the service you have to
specify the address of the Router and the address of the Relay for peers, and copy the
[public key of the Router](#router-public-key).

<br/>

## 4. Service <a name="service"></a>
The service is registered after the configuration has been created. Administrator rights are
required to execute the commands below.

```bash
Windows
  aspia_relay --install

Linux
  sudo aspia_relay --install
```

<br/>
The service is registered and enabled at the system startup. On an upgrade the package refreshes the
already registered service itself.

<br/>
To start and stop the service, use the following commands:

```bash
Windows
  aspia_relay --start
  aspia_relay --stop

Linux
  sudo aspia_relay --start
  sudo aspia_relay --stop
```

<br/>
The service runs under a low-privilege account that is created during the installation. It has
access only to the directories of the Relay.

<br/>

## 5. Configuration file <a name="config-file"></a>
**Important!** Perform regular configuration file backups to avoid the risk of data loss.

The Relay configuration file is located in the following paths:

```text
Windows
  C:\ProgramData\aspia\relay.conf

Linux
  /etc/aspia/relay.conf
```

<br/>
The path can be changed by the environment variable ASPIA_RELAY_CONFIG_FILE.

<br/>
The file has the ini format: the parameters are grouped into sections. The description of the
sections and their parameters is given below.

**Section [router]**

| Parameter | Values                                        | Description                                                                                                                                                                                      |
|-----------|-----------------------------------------------|--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| `address` | Host name or IP address, 127.0.0.1 by default | The address at which the Relay connects to the Router. It can be equal to localhost (or 127.0.0.1) if the Router is installed on the same computer. The Relay does not work with an empty value. |
| `port`    | Number from 1 to 65535, default 8063          | The port of the Router for Relays. If you did not change the port in the Router configuration file, then the parameter must be left with the default value.                                      |

The `public_key` parameter of this section is not used since version 3.7.0. The public key of the
Router is read from a file, see [Router public key](#router-public-key).

<br/>

**Section [peer]**

| Parameter          | Values                                    | Description                                                                                                                                                                                                                                        |
|--------------------|-------------------------------------------|----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| `listen_interface` | IPv4 or IPv6 address, empty by default    | Interface address on which the server will listen for incoming connections. Specify an empty value if you want to listen for connections on all interfaces. If the value is not a valid address, the Relay does not accept connections from peers. |
| `public_address`   | Host name or IP address, required         | The address that peers will receive to connect to the Relay. See the warning below.                                                                                                                                                                |
| `port`             | Number from 1 to 65535, default 8070      | The port through which peers will connect to the Relay.                                                                                                                                                                                            |
| `idle_timeout`     | Number of minutes from 1 to 60, default 5 | If during this time no data comes from the peers, the connection is terminated. A value outside of this range stops the Relay from serving peers.                                                                                                  |
| `max_count`        | Number from 1 to 1000, default 100        | The maximum number of simultaneous connections established between peers. A greater value is reduced to 1000.                                                                                                                                      |

<br/>

**WARNING!** The address specified in `public_address` must be accessible to all participants in the
connection (Client and Host). You should keep in mind that both peers must be able to connect to this
address. Consider this when setting up your network hardware if you are setting up port forwarding on
your network router. If your network router is behind NAT, then you must provide access to this address
for external and internal connections. See the documentation for your network equipment for more
information on how to do this.

<br/>

**Section [update]**

| Parameter | Values                                        | Description                                                                                                                                                               |
|-----------|-----------------------------------------------|---------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| `address` | URL, empty by default                         | The address of the server from which the Relay downloads updates, for example an [update mirror](/docs/update-mirror). Specify an empty value to use the official server. |
| `channel` | `stable`, `beta` or `alpha`, default `stable` | The update channel used by the `--check-update` and `--install-update` commands. An unknown value is replaced by `stable`.                                                |

<br/>

## 6. Router public key <a name="router-public-key"></a>
The Relay connects to the Router with the public key from the file `relay_mlkem.pub`, which is
created by the Router (see [Public keys](/docs/router#public-key)). Copy this file next to the
configuration file of the Relay:

```text
Windows
  C:\ProgramData\aspia\relay_mlkem.pub

Linux
  /etc/aspia/relay_mlkem.pub
```

<br/>
If the Relay is installed on the same computer as the Router, the file is already in place.

The Relay reads the file at startup. If the file is missing or contains an invalid key, the Relay
does not connect to the Router. After copying the file, restart the Relay service.

<br/>

## 7. Logs <a name="logs"></a>
By default the Relay writes the log to files. To configure the Relay logging parameters, use the
following recommendations:
  - To set the log level, declare an environment variable ASPIA_LOG_LEVEL with a value from 0 to 4 (0 - trace, 1 - info, 2 - warning, 3 - error, 4 - fatal). Decreasing the value increases the number of messages in the log.
  - To enable logging to a file (if it is not enabled by default for platform), declare environment variable ASPIA_LOG_TO_FILE with a value other than 0. If the environment variable is declared with a value of 0, then logging to file will be disabled.
  - To enable logging to stdout (if it is not enabled by default for platform), declare environment variable ASPIA_LOG_TO_STDOUT with a value other than 0. If the environment variable is declared with a value of 0, then logging to stdout will be disabled.
  - By default, log files older than 14 days are automatically deleted. If you want to change this value, then declare environment variable ASPIA_MAX_LOG_FILE_AGE with a numeric value in days. The variable can take a value from 0 to 366. If the variable is set to 0, then the log files will not be automatically deleted.

The log files are located in the following paths:

```text
Windows
  C:\ProgramData\aspia\logs\aspia_relay-*.log

Linux
  /var/log/aspia/relay/aspia_relay-*.log
```

<br/>
If logging to stdout is enabled on Linux, the log can be viewed with the command:

```bash
sudo journalctl -u aspia-relay
```

<br/>

## 8. Command line <a name="command-line"></a>
The Relay supports the following command line arguments:

| Argument                     | Description                                                                                                                                                                                  |
|------------------------------|----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| `--install`                  | Installs the Relay service and enables its start at the system startup. If the configuration does not exist yet, the service is not installed. Administrator rights are required to execute. |
| `--remove`                   | Removes the Relay service. A running service is stopped before the removal. Administrator rights are required to execute.                                                                    |
| `--start`                    | Starts the Relay service. Administrator rights are required to execute.                                                                                                                      |
| `--stop`                     | Stops the Relay service. Administrator rights are required to execute.                                                                                                                       |
| `--create-config`            | Creates an initial configuration. Administrator rights are required to execute.                                                                                                              |
| `--check-update`             | Checks for an update and displays the available version.                                                                                                                                     |
| `--install-update`           | Downloads and installs the available update. Administrator rights are required to execute.                                                                                                   |
| `--update-channel <channel>` | The channel for `--check-update` and `--install-update` instead of the `channel` parameter of the `[update]` section: `stable`, `beta` or `alpha`.                                           |
| `--version`                  | Displays the version of the application.                                                                                                                                                     |
| `--help`                     | Displays help about command line arguments.                                                                                                                                                  |

<br/>

## 9. Notes <a name="notes"></a>
  - Don't forget to add rules in your firewall to access the Relay. The Relay does not add rules automatically.
  - When uninstalling, the Relay does not delete its configuration files.
  - After changing the configuration files, you must restart the Relay service. The Relay reads the configuration at startup!
