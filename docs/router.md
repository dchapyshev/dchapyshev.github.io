---
layout: page
title: Aspia Router
---

## Table of contents
1. [Purpose](#purpose)
2. [Installation](#installing)
3. [Create a configuration](#create-config)
4. [Service](#service)
5. [Configuration file](#config-file)
6. [Ports](#ports)
7. [Database](#db-file)
8. [Public keys](#public-key)
9. [Updates](#updates)
10. [Logs](#logs)
11. [Command line](#command-line)
12. [Additional information](#notes)

## 1. Purpose <a name="purpose"></a>
The Router is the central server. The Router does these tasks:
  - It gives IDs to the Hosts.
  - It keeps the list of the computers and the accounts of the users.
  - It helps the peers to find each other and to agree on a method to bypass NAT. The peers are the Hosts and the Clients.
  - It distributes [updates](#updates).

To manage the Router, use the [Client](/docs/client#router-manage).

The Router operates only together with a minimum of one [Relay](/docs/relay). The Router server must
have a public IP address.

<br/>

## 2. Installation <a name="installing"></a>

```bash
Windows x86_64
  Run aspia-router-<version>-x86_64.msi. Obey the instructions on the screen.

Ubuntu
  sudo apt install ./aspia-router-<version>-x86_64.deb

RHEL and compatible
  sudo dnf install ./aspia-router-<version>-x86_64.rpm
```

<br/>
The package installs the files of the Router. To prepare the Router for operation, do these steps:
  1. [Create a configuration](#create-config).
  2. [Register the service](#service).

<br/>

## 3. Create a configuration <a name="create-config"></a>
Administrator rights are necessary to create a configuration.

Make sure that the destination directories do not contain these files:
  - the [configuration file](#config-file)
  - the [database](#db-file)
  - the [public key files](#public-key).

If one of these files exists, the Router does not change it and does not create a new configuration.

To create a configuration, run these commands:

```bash
Windows x64
  cd /d "C:\Program Files\Aspia\Router"
  aspia_router --create-config

Linux
  sudo aspia_router --create-config
```

<br/>
The command creates these items:
  - the configuration file
  - the database
  - the keys for Hosts and Relays
  - the `admin` user with the Administrator, Manager and Operator access levels.

The command creates a random password for the `admin` user. The command shows the password only one time,
at the end of the output:

```text
==================== LOGIN CREDENTIALS ====================
User name: admin
Password: <generated password>
Save the password. It is not shown again.
===========================================================
```

<br/>
**CAUTION!** Save the password. The Router does not keep the password in clear form and cannot show it
again.

Use the `admin` user for the first connection to the Router from the
[Client](/docs/client#router-connect). During the first connection, the user configures two-factor
authentication. To manage the users, use the [Client](/docs/client#router-manage).

<br/>

## 4. Service <a name="service"></a>
Create the configuration before you register the service. Administrator rights are necessary for all
the commands in this section.

To register the service, run this command:

```bash
Windows
  aspia_router --install

Linux
  sudo aspia_router --install
```

<br/>
After this command, the service starts automatically at each system startup. When you update the Router,
the package also updates the registration of the service.

To start and stop the service, use these commands:

```bash
Windows
  aspia_router --start
  aspia_router --stop

Linux
  sudo aspia_router --start
  sudo aspia_router --stop
```

<br/>
The service uses a low-privilege account. This account has access only to the directories of the
Router.

<br/>

## 5. Configuration file <a name="config-file"></a>
The configuration file contains the parameters that do not change during operation.

**CAUTION!** Make a backup of the configuration file at regular intervals. Without a backup, you can
lose the configuration.

The configuration file has this path:

```text
Windows
  C:\ProgramData\aspia\router.conf

Linux
  /etc/aspia/router.conf
```

<br/>
To change the path, set the ASPIA_ROUTER_CONFIG_FILE environment variable.

The file has the INI format. The parameters are in sections. These tables show the parameters of each
section.

**Section [router]**

| Parameter           | Values                                        | Description                                                                                                                                                                                                                                                                                 |
|---------------------|-----------------------------------------------|---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| `seed_key`          | 128 hexadecimal characters (64 bytes)         | The `--create-config` command creates this value. Do not change this value unless it is necessary.                                                                                                                                                                                          |
| `access_log_days`   | Number from 1 to 365. The default value is 45 | The number of days for which the Router keeps the records of the access log. The Router automatically deletes older records. If the value is out of range, the Router uses the nearest permitted value.                                                                                     |
| `device_token_days` | Number from 1 to 30. The default value is 14  | The number of days for which the Router remembers a device after two-factor authentication. The count starts at the last sign-in from the device. After this time, two-factor authentication is necessary again. If the value is out of range, the Router uses the nearest permitted value. |

<br/>

**Section [host]**

| Parameter          | Values                                                                        | Description                                                                                                                                                                                                                                                                                                                                                                   |
|--------------------|-------------------------------------------------------------------------------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| `listen_interface` | IPv4 or IPv6 address. The default value is empty                              | The address of the network interface on which the Router accepts connections from Hosts. To use all the interfaces, set an empty value. If the address is not valid, the Router does not accept connections from Hosts.                                                                                                                                                       |
| `mlkem_seed`       | 128 hexadecimal characters (64 bytes)                                         | The private key for connections with Hosts. The `--create-config` command creates this value. If there is no value, the Router creates it at startup. This occurs after an update from a version before 3.7.0. If the value is not valid, the Router does not accept connections from Hosts. Do not change this value unless it is necessary.                                 |
| `port`             | Number from 1 to 65535. The default value is 8061                             | The TCP port for Hosts.                                                                                                                                                                                                                                                                                                                                                       |
| `private_key`      | Hexadecimal string. This parameter is optional                                | The private key of the Router from versions before 3.7.0. The Router uses this key only for connections with Hosts that have the key from `host.pub`. Refer to [Public keys](#public-key). A new configuration from version 3.7.0 or later does not contain this key. If the value is not valid, the Router does not accept connections from Hosts. Do not change this value. |
| `white_list`       | IP addresses and subnets with commas between them. The default value is empty | The addresses of the Hosts that can connect to the Router.                                                                                                                                                                                                                                                                                                                    |

<br/>

**Section [client]**

| Parameter          | Values                                                                        | Description                                                                                                                                                                                                                                                                                                                                                                                                                                 |
|--------------------|-------------------------------------------------------------------------------|---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| `listen_interface` | IPv4 or IPv6 address. The default value is empty                              | The address of the network interface on which the Router accepts connections from Clients. To use all the interfaces, set an empty value. If the address is not valid, the Router does not accept connections from Clients.                                                                                                                                                                                                                 |
| `mlkem_seed`       | 128 hexadecimal characters (64 bytes)                                         | The private key for connections with Clients. The `--create-config` command creates this value. If there is no value, the Router creates it at startup. This occurs after an update from a version before 3.7.0. If the value is not valid, the Router does not accept connections from Clients. If the value changes, the Clients tell the users that the key of the Router is different. Do not change this value unless it is necessary. |
| `port`             | Number from 1 to 65535. The default value is 8062                             | The TCP port for Clients.                                                                                                                                                                                                                                                                                                                                                                                                                   |
| `white_list`       | IP addresses and subnets with commas between them. The default value is empty | The addresses of the Clients that can connect to the Router.                                                                                                                                                                                                                                                                                                                                                                                |

<br/>

**Section [relay]**

| Parameter          | Values                                                                        | Description                                                                                                                                                                                                                                                                                                                                     |
|--------------------|-------------------------------------------------------------------------------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| `listen_interface` | IPv4 or IPv6 address. The default value is empty                              | The address of the network interface on which the Router accepts connections from Relays. To use all the interfaces, set an empty value. If the address is not valid, the Router does not accept connections from Relays.                                                                                                                       |
| `mlkem_seed`       | 128 hexadecimal characters (64 bytes)                                         | The private key for connections with Relays. The `--create-config` command creates this value. If there is no value, the Router creates it at startup. This occurs after an update from a version before 3.7.0. If the value is not valid, the Router does not accept connections from Relays. Do not change this value unless it is necessary. |
| `port`             | Number from 1 to 65535. The default value is 8063                             | The TCP port for Relays.                                                                                                                                                                                                                                                                                                                        |
| `white_list`       | IP addresses and subnets with commas between them. The default value is empty | The addresses of the Relays that can connect to the Router.                                                                                                                                                                                                                                                                                     |

From version 3.7.0, the Router does not use the `private_key` parameter of this section.

<br/>

**Section [stun]**

| Parameter          | Values                                                   | Description                                                                                                                                                                                          |
|--------------------|----------------------------------------------------------|------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| `listen_interface` | IPv4 or IPv6 address. The default value is empty         | The address of the network interface on which the built-in STUN server accepts requests. To use all the interfaces, set an empty value. If the address is not valid, the STUN server does not start. |
| `enabled`          | `1` or `0` (`true` or `false`). The default value is `1` | If the value is `1`, the Router starts the built-in STUN server. Clients and Hosts use this server to find their external addresses for a direct connection.                                         |
| `port`             | Number from 1 to 65535. The default value is 8065        | The UDP port of the built-in STUN server.                                                                                                                                                            |

<br/>

**Section [smtp]**

This section contains the parameters of the SMTP server. The Router uses this server to send email
notifications to the users. The Router sends notifications only to the users that have an email address.

| Parameter  | Values                                                              | Description                                                                                                                                                                                                                                                                      |
|------------|---------------------------------------------------------------------|----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| `server`   | IP address or host name. The default value is empty                 | The address of the SMTP server. If the value is empty, the Router does not send emails.                                                                                                                                                                                          |
| `port`     | Number from 1 to 65535. The default value is 587                    | The TCP port of the SMTP server.                                                                                                                                                                                                                                                 |
| `security` | `none`, `starttls` or `tls`. The default value is `starttls`        | The encryption of the connection to the SMTP server. With `starttls`, the Router uses the STARTTLS command to start TLS. With `tls`, the connection uses TLS from the start. With `none`, the connection has no encryption. If the value is unknown, the Router uses `starttls`. |
| `user`     | String. The default value is empty                                  | The user name for the SMTP server. If the value is empty, the Router does not use authentication.                                                                                                                                                                                |
| `password` | String. The default value is empty                                  | The password for the SMTP server.                                                                                                                                                                                                                                                |
| `from`     | Email address. This parameter is mandatory if `server` is not empty | The address of the sender of the emails. If the address is not valid, the Router does not send emails.                                                                                                                                                                           |

<br/>

**Section [update]**

| Parameter | Values                                                     | Description                                                                                                                                                                                                                                                                |
|-----------|------------------------------------------------------------|----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| `address` | URL. The default value is empty                            | The address of the server from which the Router downloads updates, for example, an [update mirror](/docs/update-mirror). To use the official server, set an empty value.                                                                                                   |
| `channel` | `stable`, `beta` or `alpha`. The default value is `stable` | The update channel for the `--check-update` and `--install-update` commands. This channel is only for the Router itself. For the updates that the Router distributes, set the channel in the `[update_mirror]` section. If the value is unknown, the Router uses `stable`. |

<br/>

**Section [update_mirror]**

This section contains the parameters of [updates](#updates).

| Parameter                | Values                                                     | Description                                                                                                                                                                                                               |
|--------------------------|------------------------------------------------------------|---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| `listen_interface`       | IPv4 or IPv6 address. The default value is empty           | The address of the network interface on which the Router accepts connections for updates. To use all the interfaces, set an empty value. If the address is not valid, the Router does not accept connections for updates. |
| `port`                   | Number from 1 to 65535. The default value is 8064          | The TCP port for updates.                                                                                                                                                                                                 |
| `least_stable_channel`   | `stable`, `beta` or `alpha`. The default value is `stable` | The least stable update channel that the Router uses. The Router also uses all the more stable channels. If the value is unknown, the Router uses `stable`.                                                               |
| `check_interval_hours`   | Number from 1 to 24. The default value is 24               | The number of hours between the checks for updates. If the value is out of range, the Router uses the nearest permitted value.                                                                                            |
| `max_concurrent_updates` | Number from 1 to 10. The default value is 3                | The maximum number of updates at the same time. If the value is out of range, the Router uses the nearest permitted value.                                                                                                |
| `offline`                | `1` or `0` (`true` or `false`). The default value is `0`   | If the value is `1`, the Router does not download updates. The Router gets the updates from a directory on the server. Refer to [Updates](#updates).                                                                      |

<br/>

**Parameter `white_list`**

This parameter can contain IP addresses and subnets with commas between them, for example,
`192.168.1.10,10.0.0.0/8`. If the value is empty, the Router accepts connections from all addresses. If
the value is not empty, the Router accepts connections only from the addresses in the list. The Router
ignores the entries that are not a valid address or a valid subnet.

<br/>

## 6. Ports <a name="ports"></a>
The Router uses a different port for each type of connection. These are the default ports:

| Port | Protocol | Purpose              |
|------|----------|----------------------|
| 8061 | TCP      | Hosts                |
| 8062 | TCP      | Clients              |
| 8063 | TCP      | Relays               |
| 8064 | TCP      | Updates              |
| 8065 | UDP      | Built-in STUN server |

<br/>

Add the rules for these ports to your firewall. The Router does not add these rules automatically.

<br/>

## 7. Database <a name="db-file"></a>
The database contains the data about the users, the workspaces and the IDs of the Hosts. The Router uses
an SQLite database.

**CAUTION!** Make a backup of the database at regular intervals. Without a backup, you can lose the data.

The database file has this path:

```text
Windows
  C:\ProgramData\aspia\router.db3

Linux
  /var/lib/aspia/router.db3
```

<br/>
**Auxiliary databases**

The Router also keeps auxiliary databases in the same directory:

| File                   | Contents                                                                                                                                                  |
|------------------------|-----------------------------------------------------------------------------------------------------------------------------------------------------------|
| `access_log.db3`       | The access log. The `access_log_days` parameter of the [configuration file](#config-file) sets the number of days for which the Router keeps the records. |
| `email_queue.db3`      | The queue of the email notifications.                                                                                                                     |
| `sync/<user GUID>.db3` | The synchronization data of the Clients. There is one file for each user.                                                                                 |
| `updates.db3`          | The list of the approved versions.                                                                                                                        |

<br/>

## 8. Public keys <a name="public-key"></a>
The Router has one pair of keys for Hosts and one pair of keys for Relays. The public keys are necessary
to configure the Hosts and the Relays:
  - Enter the contents of `host_mlkem.pub` in the settings of each [Host](/docs/host).
  - Copy `relay_mlkem.pub` to each [Relay](/docs/relay#router-public-key).

The public key files are in the directory of the [configuration file](#config-file):

```text
Windows
  C:\ProgramData\aspia\host_mlkem.pub
  C:\ProgramData\aspia\relay_mlkem.pub

Linux
  /etc/aspia/host_mlkem.pub
  /etc/aspia/relay_mlkem.pub
```

<br/>
**Update from a version before 3.7.0**

At the first start after the update, the Router creates new pairs of keys. The Router writes the public
keys to `host_mlkem.pub` and `relay_mlkem.pub`. If the Router cannot create or save the keys, it does not
start. The Router keeps the previous key for Hosts and does not change `host.pub`.

The update has these effects:
  - Hosts of versions before 3.7.0 continue to use the key from `host.pub`.
  - A Host of version 3.7.0 or later can have the key from `host.pub`. At the first connection, this Host gets the new key from the Router. Then the Host uses only the new key. No work is necessary on the Host.
  - Relays use only the new key. Copy `relay_mlkem.pub` to each Relay and restart the Relay service. The Router and the Relays do not use `relay.pub`.

<br/>
**CAUTION!** If the keys of the Router change, the Hosts that have the new key cannot connect to the
Router. These Hosts do not use the previous key again. You must enter the current public key on each of
these Hosts. The keys of the Router change in these conditions:
  - You create a new configuration.
  - You restore the configuration from a backup that you made before the update.
  - You install a version before 3.7.0 again.

Hosts of versions before 3.7.0 cannot connect to a Router with a new configuration from version 3.7.0 or
later. This configuration does not contain a key that these Hosts can use.

<br/>

## 9. Updates <a name="updates"></a>
The Router downloads updates and distributes the versions that an administrator approved. To configure
updates, use these sections of the [configuration file](#config-file):
  - The `[update_mirror]` section contains the parameters of the updates.
  - The `[update]` section contains the address of the server from which the Router downloads the updates.

<br/>
**Router without access to the Internet**

If the Router has no access to the Internet, do these steps:
  1. Put an [update mirror](/docs/update-mirror) in the update directory of the Router.
  2. In the `[update_mirror]` section, set the `offline` parameter to `1`.
  3. Restart the Router service.

The update directory has this path:

```text
Windows
  C:\ProgramData\aspia\updates

Linux
  /var/lib/aspia/updates
```

<br/>
The mirror must contain these files:
  - the files of the channel in `least_stable_channel` and of all the more stable channels
  - the files of all the versions in the `latest` and `target` values of these channels
  - all the installation packages of the Host for each version.

The versions that are newer than the Router are not necessary.

<br/>

## 10. Logs <a name="logs"></a>
By default, the Router writes the log to files and does not write the log to stdout. To change the
parameters of the log, set these environment variables:

| Variable               | Values                                                                           | Description                                                                                                                                  |
|------------------------|----------------------------------------------------------------------------------|----------------------------------------------------------------------------------------------------------------------------------------------|
| ASPIA_LOG_LEVEL        | 0 (trace), 1 (info), 2 (warning), 3 (error) or 4 (fatal). The default value is 1 | The log level. A smaller value gives more messages in the log.                                                                               |
| ASPIA_LOG_TO_FILE      | Number. The default value is 1                                                   | If the value is 0, the Router does not write the log to files. With all other values, the Router writes the log to files.                    |
| ASPIA_LOG_TO_STDOUT    | Number. The default value is 0                                                   | If the value is 0, the Router does not write the log to stdout. With all other values, the Router writes the log to stdout.                  |
| ASPIA_MAX_LOG_FILE_AGE | Number of days from 0 to 366. The default value is 14                            | The maximum age of the log files. The Router automatically deletes older files. If the value is 0, the Router does not delete the log files. |

<br/>
The log files have these paths:

```text
Windows
  C:\ProgramData\aspia\logs\aspia_router-*.log

Linux
  /var/log/aspia/router/aspia_router-*.log
```

<br/>
If the Router writes the log to stdout on Linux, use this command to read the log:

```bash
sudo journalctl -u aspia-router
```

<br/>

## 11. Command line <a name="command-line"></a>
The Router has these command-line arguments:

| Argument                     | Description                                                                                                                                                                                                            |
|------------------------------|------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| `--install`                  | Register the Router service. After this command, the service starts automatically at each system startup. If there is no configuration, the command does not register the service. Administrator rights are necessary. |
| `--remove`                   | Remove the Router service. If the service is in operation, the command stops it first. Administrator rights are necessary.                                                                                             |
| `--start`                    | Start the Router service. Administrator rights are necessary.                                                                                                                                                          |
| `--stop`                     | Stop the Router service. Administrator rights are necessary.                                                                                                                                                           |
| `--keygen`                   | Create a pair of keys and show the seed (the value of `mlkem_seed`) and the public key. The command does not change the configuration.                                                                                 |
| `--create-config`            | Create a configuration, the database and the keys. Administrator rights are necessary.                                                                                                                                 |
| `--reset-otp <user>`         | Reset the two-factor authentication of the user. At the next connection, the user configures two-factor authentication again. Administrator rights are necessary.                                                      |
| `--check-update`             | Do a check for an update and show the available version.                                                                                                                                                               |
| `--install-update`           | Download and install the available update. Administrator rights are necessary.                                                                                                                                         |
| `--update-channel <channel>` | Set the channel for `--check-update` and `--install-update`: `stable`, `beta` or `alpha`. The command uses this channel as an alternative to the `channel` parameter of the `[update]` section.                        |
| `--version`                  | Show the version of the Router.                                                                                                                                                                                        |
| `--help`                     | Show the help for the command-line arguments.                                                                                                                                                                          |

<br/>

## 12. Additional information <a name="notes"></a>
  - Hosts and Relays use a public key to connect to the Router. Hosts use the key from `host_mlkem.pub`. Relays use the key from `relay_mlkem.pub`.
  - Clients use a user name, a password and a two-factor authentication code to connect to the Router.
  - Make a [backup](/docs/backup-router-and-relay) of the configuration files and the database at regular intervals and before each update.
  - Let only your Relays connect to the Router. To do this, set the `white_list` parameter of the `[relay]` section.
  - After you change the configuration file, restart the Router service. The Router reads the configuration only at startup.
  - When you uninstall the Router, its configuration files and database stay on the computer.
