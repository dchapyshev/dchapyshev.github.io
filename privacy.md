---
layout: page
title: Privacy Policy
---

Last updated: December 16, 2026

This privacy policy applies to the Android applications **Aspia Client** (`org.aspia.client`) and
**Aspia Host** (`org.aspia.host`), developed by Dmitry Chapyshev. Aspia is free open source software. Its source
code is available on [GitHub](https://github.com/dchapyshev/aspia).

### Summary
- The developer does not receive any data from the applications. There are no user accounts of the
  developer, no advertising, no analytics and no automatic crash reports.
- The applications connect only to the devices and servers that you choose.
- The data of a remote session is encrypted between the two devices.

### Data processed during a remote session
A remote session connects two devices: the one that is controlled (Host) and the one that controls it
(Client). Depending on the type of the session, the following data is sent directly between them or
through a Relay server:
- the image of the screen and the sound played by the controlled device;
- taps, gestures and text entered by the remote user;
- the contents of the clipboard, if clipboard synchronization is used;
- files that are transferred and the names of files and folders;
- chat messages;
- the version of the application, the name or model of the device, the version of the operating system,
  the processor architecture and the number of processor cores, and the display name, if you set it.

This data is encrypted. A Relay server only forwards the encrypted data and does not have the keys to
read it. The developer does not receive this data. The user of the other device sees it, so connect only
with people you trust.

### Data sent to a Router
Connection by ID uses a Router. A Router is a server that is run by you, your organization or another
person whose server you chose to use. The developer does not run the Router and has no access to its data.
If you set up a connection to a Router, it receives:
- the IP address, the name or model of the device, the version of the operating system and the version of
  the application;
- from Aspia Host: an identifier of the device based on the Android ID, which is used to keep the same ID
  of the Host, and technical statistics: start times, the number of successful and failed logins, the time of
  the last connection, the number of connections to the Router, the number of users and whether the settings
  are protected by a password;
- from Aspia Client: the name of your user on the Router and the data needed to verify your password;
- from Aspia Client: a random code that the Router issues to your device after two-factor authentication. It
  lets the Router recognize the device and not ask for the one-time code at every sign-in;
- from Aspia Client, only if you enable synchronization: the saved data you choose to synchronize. It is
  encrypted on your device before it is sent.

The administrator of the Router decides how long this data is stored. To have it deleted, contact the
administrator of the Router.

### Accessibility service (Aspia Host)
Aspia Host uses the AccessibilityService API of Android to perform the taps, gestures, key presses and text
input sent by the remote user during a session, and to show its menu above other applications. It is not
used to collect the contents of other applications or to record your own actions. The service works only
after you turn it on in the settings of Android, and you can turn it off there at any time.

### Screen capture (Aspia Host)
The screen and the sound are captured only during a desktop session and only after you confirm it in the
dialog of Android. A notification is shown while the screen is shared. The application does not save
the captured image and sound.

### Files
Files can be transferred only in the folders that you add in the settings of the application. You can
remove access to a folder at any time.

### Data stored on your device
- Aspia Client stores the saved computers, credentials and settings in a data base. The computers and
  the credentials are encrypted with a key derived from your master password. If you enable biometric
  unlock, Android checks the biometrics. The application does not receive your fingerprint or other
  biometric data.
- Aspia Client stores the history of chats in its private storage. You can clear it in the chat.
- Aspia Host stores the settings, the list of users and the data needed to verify their passwords.
- Both applications write technical logs, which may contain addresses, names of devices and errors. Log files are
  kept for 14 days. They leave the device only if you save them and send them to someone yourself.

This data is excluded from the backup of Android. It is deleted when you uninstall the application or clear
its data in the settings of Android. Files that you received or saved outside the application remain.

### Sharing of data
The developer does not receive your data and therefore does not sell it or share it with anyone. If you send
the developer an e-mail or log files, they are used only to answer you and to fix the problem. You can
ask to delete them at any time.

If you install the applications from Google Play, Google processes data under its own
[privacy policy](https://policies.google.com/privacy).

### Children
The applications are general-purpose tools and are not designed specifically for children. The developer does
not receive any personal data from the applications, including data of children.

### Changes
If this policy changes, the new version is published on this page with a new date.

### Contacts
Dmitry Chapyshev, [dmitry@aspia.ru](mailto:dmitry@aspia.ru)
