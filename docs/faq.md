---
layout: page
title: F.A.Q.
---

### 1. Can I install only a Aspia Router or only a Aspia Relay to bypass NAT?
No. Both of these components must be installed. The Router is designed to issue address IDs, and it also helps the Host and Client agree on which Relay server to use.
The Relay is designed to relay traffic between the Host and the Client. There can be many Relay servers, but there is always one Router.

### 2. Can I install Aspia Router and Aspia Relay on one computer?
Yes. There are no obstacles to this, however, if there is a large number of computers (more than 500-1000) or if many simultaneous connections to Hosts are planned,
then it is recommended to place the Relay and Router on different computers (in this case, more than one Relay server may be required).

### 3. When connecting to the Host, a notification panel appears. How to hide it?
It's impossible to do. When connecting to a computer, the user must be explicitly notified that his computer is under remote control.
Aspia is not an application for hidden tracking of users. Antivirus companies also require this notification in order for the application to be on the antivirus white lists.

### 4. What data transfer protocol does Aspia use?
Aspia uses its own protocol, which is not interconnected with any other protocol.

### 5. Is data transmitted over the network encrypted?
Yes. The data is always encrypted with the AES-256 GCM algorithm. The encryption keys are different for each connection.
The key exchange uses X25519 together with the post-quantum algorithm ML-KEM-1024. This protects recorded traffic from decryption by a quantum computer in the future.

The algorithms are defined in these open standards:
  * AES-256 - [FIPS 197](https://csrc.nist.gov/pubs/fips/197/final)
  * GCM - [NIST SP 800-38D](https://csrc.nist.gov/pubs/sp/800/38/d/final)
  * ML-KEM-1024 - [FIPS 203](https://csrc.nist.gov/pubs/fips/203/final)
  * X25519 - [RFC 7748](https://www.rfc-editor.org/rfc/rfc7748)

### 6. Is my connection protected from MITM attacks?
Yes. When a Client connects to a Host or to a Router, the [SRP](https://en.wikipedia.org/wiki/Secure_Remote_Password_protocol) protocol checks the user name and the password.
SRP uses a group of 8192 bits from [RFC 5054](https://www.rfc-editor.org/rfc/rfc5054). This check does not send the password over the network.
The encryption keys depend on the password. Thus, an attacker who does not know the password cannot get between the two sides of the connection.

The Client also remembers the key of each Host and each Router. If the key changes, the Client does not connect and shows a warning.
