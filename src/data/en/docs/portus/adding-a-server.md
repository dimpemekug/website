---
title: "Adding a server"
description: "How to add an FTP, FTPS, SFTP, WebDAV or S3 server in Portus: protocol, port, password or private key sign-in, jump servers and testing the connection."
project: "portus"
order: 2
section: "Getting Started"
---

Tap **+** (**Add Server**) in the server list; on the Mac there's also **File › New Server…** (<kbd>⌥</kbd> <kbd>⌘</kbd> <kbd>N</kbd>). The **New Server** form opens. At the top, a preview shows the icon, name, protocol and address as you type.

## Server

| Field | What to enter |
| :--- | :--- |
| **Protocol** | **FTP**, **SFTP**, **WebDAV** or **S3**. A new server starts as SFTP. |
| **Security** | FTP and WebDAV only. FTP: **None**, **Explicit TLS (FTPES)** or **Implicit TLS (FTPS)**. WebDAV: **None (HTTP)** or **HTTPS**, the initial choice. |
| **Host** | The server's address, such as `example.com`. |
| **Port** | Empty uses the protocol's default port; otherwise a number from 1 to 65535. |
| **Folder** | The folder to start from; empty means `/`. |
| **Name** | Optional: without a name the server shows as `user@host`. |

Default ports: FTP and FTPES 21, FTPS 990, SFTP 22, WebDAV 80 over HTTP and 443 over HTTPS, S3 443.

With FTP without TLS and WebDAV over HTTP, Portus warns that **the password travels unencrypted**: if the server supports them, choose TLS or HTTPS.

### Pasting an address

You can paste a full address into **Host**, such as `sftp://user@example.com/folder`: Portus fills in the protocol, port, username and folder. It accepts `ftp://`, `ftpes://`, `ftps://` (implicit TLS), `sftp://` or `ssh://`, `dav://` or `http://` for WebDAV over HTTP, `davs://` or `https://` for WebDAV over HTTPS. A password in the address goes into the **Password** field; an FTP address with no user becomes **Anonymous** sign-in. There's no address format for S3.

## Sign In

- **Method**: **Password** (all protocols), **Private Key** (SFTP only) or **Anonymous** (FTP only).
- **Username** and **Password**. For S3 the fields are called **Access Key ID** and **Secret Access Key**.

### Private key (SFTP)

Paste the key into the **Private Key (OpenSSH)** box, use **Import Key File…** or drag the file onto the box. On the Mac the file dialog opens in the `~/.ssh` folder.

- Portus reads **Ed25519** and **RSA** keys in OpenSSH format. ECDSA keys aren't supported.
- If the key is encrypted, enter its **Passphrase**.
- The file must be text and smaller than 64 KB.

Portus doesn't use the SSH agent and doesn't look for keys in `~/.ssh` on its own: you choose the key for each server.

## Jump server (SFTP)

For a server that can't be reached from the internet, choose another saved SFTP server in **Connect Through**: Portus connects to that one first and then to the final server, like `ProxyJump` in `~/.ssh/config`.

- The jump server uses its own saved credentials.
- There's a single hop: a server that itself uses a jump server isn't listed.

## Organize

- **Group**: type a name or pick an existing one. Servers in the same group appear together in the list.
- **Color**: one of 12 colors, or the protocol's color (FTP blue, SFTP green, WebDAV purple, S3 orange).
- **Require Face ID to Open** (or Touch ID, or the passcode): locks just this server. Removing the lock asks for authentication again.

## S3 servers

- **Host** is the service address, such as `s3.eu-central-1.amazonaws.com`.
- **Region**: when empty, Portus works it out from the address for AWS, Cloudflare R2 (`auto`), DigitalOcean Spaces and Backblaze B2; otherwise it uses `us-east-1`, which suits MinIO and most compatible services.
- **Folder**: the first folder is the bucket. Enter `/bucket` to open it right away; empty shows the list of buckets.
- The connection is always HTTPS, with path-style addresses (`https://host/bucket/file`).

## Test Connection

**Test Connection** connects with the details as typed, with no need to save, opens the starting folder and disconnects. If it works, the preview at the top shows **Connected**; otherwise the error in red. The first time, Portus asks you to confirm the server's fingerprint (see [Lock and trusted servers](/en/projects/portus/docs/lock-and-trusted-servers)).

**Save** stays disabled while there's an error, such as an empty host, a port out of range or a missing username.

## If it won't connect

Portus explains the most common errors:

- **The server wasn't found**: check the address in **Host**.
- **The server refused the connection**: check the port and the protocol.
- **The server didn't respond in time**: check the address and your network.
- **The server rejected the username or password**.

The **Can't Connect** screen has **Edit Server…** and **Try Again**.
