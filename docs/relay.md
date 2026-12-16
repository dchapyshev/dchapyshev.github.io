---
layout: page
title: Aspia Relay
---

## Table of contents
1. [Purpose](#purpose)
2. [Installation](#installing)
3. [Create a configuration](#create-config)
4. [Service](#service)
5. [Configuration file](#config-file)
6. [Public key of the Router](#router-public-key)
7. [Logs](#logs)
8. [Command line](#command-line)
9. [Additional information](#notes)

## 1. Purpose <a name="purpose"></a>
The Relay transmits data between peers. The peers are the Hosts and the Clients.

The Relay operates only together with the Router. You must install a minimum of one Relay, but you can
install more. You can install the Relays and the Router on different computers.

Each Relay server must have a public IP address.

<br/>

## 2. Installation <a name="installing"></a>

```bash
Windows x86_64
  Run aspia-relay-<version>-x86_64.msi. Obey the instructions on the screen.

Ubuntu
  sudo apt install ./aspia-relay-<version>-x86_64.deb

RHEL and compatible
  sudo dnf install ./aspia-relay-<version>-x86_64.rpm
```

<br/>
The package installs the files of the Relay. To prepare the Relay for operation, do these steps:
  1. [Create a configuration](#create-config).
  2. [Register the service](#service).

<br/>

## 3. Create a configuration <a name="create-config"></a>
Administrator rights are necessary to create a configuration.

Make sure that the destination directory does not contain a configuration file. If there is a
configuration file, the Relay does not change it and does not create a new configuration.

To create a configuration, run these commands:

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
The new configuration contains only the default values. Before you start the service, do these steps:
  1. In the `[router]` section of the [configuration file](#config-file), set the address of the Router.
  2. In the `[peer]` section, set the public address of the Relay.
  3. Copy the [public key of the Router](#router-public-key).

<br/>

## 4. Service <a name="service"></a>
Create the configuration before you register the service. Administrator rights are necessary for all
the commands in this section.

To register the service, run this command:

```bash
Windows
  aspia_relay --install

Linux
  sudo aspia_relay --install
```

<br/>
After this command, the service starts automatically at each system startup. When you update the Relay,
the package also updates the registration of the service.

To start and stop the service, use these commands:

```bash
Windows
  aspia_relay --start
  aspia_relay --stop

Linux
  sudo aspia_relay --start
  sudo aspia_relay --stop
```

<br/>
The service uses a low-privilege account. This account has access only to the directories of the
Relay.

<br/>

## 5. Configuration file <a name="config-file"></a>
**CAUTION!** Make a backup of the configuration file at regular intervals. Without a backup, you can
lose the configuration.

The configuration file has this path:

```text
Windows
  C:\ProgramData\aspia\relay.conf

Linux
  /etc/aspia/relay.conf
```

<br/>
To change the path, set the ASPIA_RELAY_CONFIG_FILE environment variable.

The file has the INI format. The parameters are in sections. These tables show the parameters of each
section.

**Section [router]**

| Parameter | Values                                                  | Description                                                                                                                                                            |
|-----------|---------------------------------------------------------|------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| `address` | IP address or host name. The default value is 127.0.0.1 | The address of the Router. If the Router is on the same computer, you can use 127.0.0.1 or localhost. If the value is empty, the Relay does not connect to the Router. |
| `port`    | Number from 1 to 65535. The default value is 8063       | The port of the Router for Relays. If you did not change this port in the configuration file of the Router, keep the default value.                                    |

From version 3.7.0, the Relay does not use the `public_key` parameter of this section. The Relay reads
the public key from a file. Refer to [Public key of the Router](#router-public-key).

<br/>

**Section [peer]**

| Parameter          | Values                                                 | Description                                                                                                                                                                                                |
|--------------------|--------------------------------------------------------|------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| `listen_interface` | IPv4 or IPv6 address. The default value is empty       | The address of the network interface on which the Relay accepts connections. To use all the interfaces, set an empty value. If the address is not valid, the Relay does not accept connections from peers. |
| `public_address`   | IP address or host name. This parameter is mandatory   | The address that the peers use to connect to the Relay. Read the caution below this table.                                                                                                                 |
| `port`             | Number from 1 to 65535. The default value is 8070      | The port that the peers use to connect to the Relay.                                                                                                                                                       |
| `idle_timeout`     | Number of minutes from 1 to 60. The default value is 5 | The maximum time without data from the peers. After this time, the Relay closes the connection. If the value is out of range, the Relay does not accept connections from peers.                            |
| `max_count`        | Number from 1 to 1000. The default value is 100        | The maximum number of connections between peers at the same time. If the value is more than 1000, the Relay uses 1000.                                                                                     |

<br/>

**CAUTION!** Make sure that the Client and the Host can connect to the address in `public_address`. If
one of them cannot connect to this address, the connection through the Relay is not possible.

If you use port forwarding, make sure that this address is available for external and internal
connections. For the instructions, refer to the documentation of your network equipment.

<br/>

**Section [update]**

| Parameter | Values                                                     | Description                                                                                                                                                             |
|-----------|------------------------------------------------------------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| `address` | URL. The default value is empty                            | The address of the server from which the Relay downloads updates, for example, an [update mirror](/docs/update-mirror). To use the official server, set an empty value. |
| `channel` | `stable`, `beta` or `alpha`. The default value is `stable` | The update channel for the `--check-update` and `--install-update` commands. If the value is unknown, the Relay uses `stable`.                                          |

<br/>

## 6. Public key of the Router <a name="router-public-key"></a>
The Relay uses the public key of the Router to connect to the Router. The Router creates this key in the
`relay_mlkem.pub` file. Refer to [Public keys](/docs/router#public-key).

If the Router is on the same computer, the file is already in the correct directory. If the Router is on
a different computer, do these steps:
  1. Copy the `relay_mlkem.pub` file to the directory of the Relay configuration file.
  2. Restart the Relay service.

The file must have this path:

```text
Windows
  C:\ProgramData\aspia\relay_mlkem.pub

Linux
  /etc/aspia/relay_mlkem.pub
```

<br/>
The Relay reads the file only at startup. If there is no file or the key is not valid, the Relay does not
connect to the Router.

<br/>

## 7. Logs <a name="logs"></a>
By default, the Relay writes the log to files and does not write the log to stdout. To change the
parameters of the log, set these environment variables:

| Variable               | Values                                                                           | Description                                                                                                                                |
|------------------------|----------------------------------------------------------------------------------|--------------------------------------------------------------------------------------------------------------------------------------------|
| ASPIA_LOG_LEVEL        | 0 (trace), 1 (info), 2 (warning), 3 (error) or 4 (fatal). The default value is 1 | The log level. A smaller value gives more messages in the log.                                                                             |
| ASPIA_LOG_TO_FILE      | Number. The default value is 1                                                   | If the value is 0, the Relay does not write the log to files. With all other values, the Relay writes the log to files.                    |
| ASPIA_LOG_TO_STDOUT    | Number. The default value is 0                                                   | If the value is 0, the Relay does not write the log to stdout. With all other values, the Relay writes the log to stdout.                  |
| ASPIA_MAX_LOG_FILE_AGE | Number of days from 0 to 366. The default value is 14                            | The maximum age of the log files. The Relay automatically deletes older files. If the value is 0, the Relay does not delete the log files. |

<br/>
The log files have these paths:

```text
Windows
  C:\ProgramData\aspia\logs\aspia_relay-*.log

Linux
  /var/log/aspia/relay/aspia_relay-*.log
```

<br/>
If the Relay writes the log to stdout on Linux, use this command to read the log:

```bash
sudo journalctl -u aspia-relay
```

<br/>

## 8. Command line <a name="command-line"></a>
The Relay has these command-line arguments:

| Argument                     | Description                                                                                                                                                                                                           |
|------------------------------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| `--install`                  | Register the Relay service. After this command, the service starts automatically at each system startup. If there is no configuration, the command does not register the service. Administrator rights are necessary. |
| `--remove`                   | Remove the Relay service. If the service is in operation, the command stops it first. Administrator rights are necessary.                                                                                             |
| `--start`                    | Start the Relay service. Administrator rights are necessary.                                                                                                                                                          |
| `--stop`                     | Stop the Relay service. Administrator rights are necessary.                                                                                                                                                           |
| `--create-config`            | Create a configuration with the default values. Administrator rights are necessary.                                                                                                                                   |
| `--check-update`             | Do a check for an update and show the available version.                                                                                                                                                              |
| `--install-update`           | Download and install the available update. Administrator rights are necessary.                                                                                                                                        |
| `--update-channel <channel>` | Set the channel for `--check-update` and `--install-update`: `stable`, `beta` or `alpha`. The command uses this channel as an alternative to the `channel` parameter of the `[update]` section.                       |
| `--version`                  | Show the version of the Relay.                                                                                                                                                                                        |
| `--help`                     | Show the help for the command-line arguments.                                                                                                                                                                         |

<br/>

## 9. Additional information <a name="notes"></a>
  - Add the rules for the Relay to your firewall. The Relay does not add these rules automatically.
  - After you change the configuration file, restart the Relay service. The Relay reads the configuration only at startup.
  - When you uninstall the Relay, its configuration files stay on the computer.
