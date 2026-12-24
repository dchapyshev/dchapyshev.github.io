---
layout: page
title: Download
---

Current version: **...**{: .latest-version}. What's new: [Change Log](/changelog).

  * **Client** connects to remote computers.
  * **Host** is installed on the computer you want to access remotely.
  * **Router** and **Relay** are server components for connection by ID.

## Windows

| Component | 64-bit (x86_64) | ARM64 | 32-bit (x86) |
| --- | --- | --- | --- |
| Client | [Download](https://github.com/dchapyshev/aspia/releases/latest#client/windows/x86_64/msi) | [Download](https://github.com/dchapyshev/aspia/releases/latest#client/windows/arm64/msi) | |
| Host | [Download](https://github.com/dchapyshev/aspia/releases/latest#host/windows/x86_64/msi) | [Download](https://github.com/dchapyshev/aspia/releases/latest#host/windows/arm64/msi) | [Download](https://github.com/dchapyshev/aspia/releases/latest#host/windows/x86/msi) |
| Router | [Download](https://github.com/dchapyshev/aspia/releases/latest#router/windows/x86_64/msi) | [Download](https://github.com/dchapyshev/aspia/releases/latest#router/windows/arm64/msi) | |
| Relay | [Download](https://github.com/dchapyshev/aspia/releases/latest#relay/windows/x86_64/msi) | [Download](https://github.com/dchapyshev/aspia/releases/latest#relay/windows/arm64/msi) | |

<br/>

## macOS

| Component | Apple Silicon and Intel |
| --- | --- |
| Client | [Download](https://github.com/dchapyshev/aspia/releases/latest#client/macosx/arm64/pkg) |
| Host | [Download](https://github.com/dchapyshev/aspia/releases/latest#host/macosx/arm64/pkg) |

<br/>

## Linux

DEB packages are for Ubuntu and Debian, RPM packages for RHEL and compatible distributions.

| Component | DEB x86_64 | RPM x86_64 | DEB ARM64 | RPM ARM64 |
| --- | --- | --- | --- | --- |
| Client | [Download](https://github.com/dchapyshev/aspia/releases/latest#client/linux/x86_64/deb) | [Download](https://github.com/dchapyshev/aspia/releases/latest#client/linux/x86_64/rpm) | [Download](https://github.com/dchapyshev/aspia/releases/latest#client/linux/arm64/deb) | [Download](https://github.com/dchapyshev/aspia/releases/latest#client/linux/arm64/rpm) |
| Host | [Download](https://github.com/dchapyshev/aspia/releases/latest#host/linux/x86_64/deb) | [Download](https://github.com/dchapyshev/aspia/releases/latest#host/linux/x86_64/rpm) | [Download](https://github.com/dchapyshev/aspia/releases/latest#host/linux/arm64/deb) | [Download](https://github.com/dchapyshev/aspia/releases/latest#host/linux/arm64/rpm) |
| Router | [Download](https://github.com/dchapyshev/aspia/releases/latest#router/linux/x86_64/deb) | [Download](https://github.com/dchapyshev/aspia/releases/latest#router/linux/x86_64/rpm) | [Download](https://github.com/dchapyshev/aspia/releases/latest#router/linux/arm64/deb) | [Download](https://github.com/dchapyshev/aspia/releases/latest#router/linux/arm64/rpm) |
| Relay | [Download](https://github.com/dchapyshev/aspia/releases/latest#relay/linux/x86_64/deb) | [Download](https://github.com/dchapyshev/aspia/releases/latest#relay/linux/x86_64/rpm) | [Download](https://github.com/dchapyshev/aspia/releases/latest#relay/linux/arm64/deb) | [Download](https://github.com/dchapyshev/aspia/releases/latest#relay/linux/arm64/rpm) |

<br/>

## Android

| Component | ARM64 |
| --- | --- |
| Client | [Download](https://github.com/dchapyshev/aspia/releases/latest#client/android/arm64/apk) |
| Host | [Download](https://github.com/dchapyshev/aspia/releases/latest#host/android/arm64/apk) |

<br/>

## Update channels

{% comment %}The versions are the "latest" targets of the update channels. Liquid cannot parse JSON, so they are cut out of the text.{% endcomment %}
{% assign channels = "stable,beta,alpha" | split: "," %}

| Channel | Current version |
| --- | --- |
{%- for channel in channels %}
{%- capture rules %}{% include_relative updates/{{ channel }}.json %}{% endcapture %}
{%- if rules contains '"latest"' %}
{%- assign latest = rules | remove: " " | split: '"latest":"' | last | split: '"' | first %}
| {{ channel | capitalize }} | [{{ latest }}](https://github.com/dchapyshev/aspia/releases/tag/v{{ latest }}) |
{%- endif %}
{%- endfor %}
