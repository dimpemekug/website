---
title: "Handwritten and digital signatures"
description: "How to create and place your handwritten signature with Nabu, sign a PDF with a certificate in PAdES, long-term too, and check the signatures you receive."
project: "nabu"
order: 8
section: "Forms and Signatures"
---

Nabu has two kinds of signature: a **handwritten** one, an image of your signature placed on the page, and a **digital** one, made with a certificate, which proves who signed and that the file hasn't changed since.

## Handwritten signature

On the Mac choose **Tools › Sign…**; on iPhone and iPad tap **Sign** in the bottom bar (if you touch and hold it, choose **Handwritten Signature…**). With **New Signature…** you create one in three ways:

- **Draw**: with the trackpad or mouse on the Mac, with your finger or Apple Pencil on iPhone and iPad;
- **Type**: type your name and Nabu shows it in a script font installed on the system;
- **From Image**: a photo or scan of a signature on white paper, from which Nabu removes the background; on iPhone and iPad you take it from Photos or with **Choose File…**.

You can keep several signatures. Pick one and place it on the page, then move and resize it like other annotations.

With **Sync with iCloud** on (it is at first) your signatures are the same on Mac, iPhone, and iPad. They go through the iCloud key-value store, which has little room: a very large signature (over 200 KB) stays on the device where you made it, and the settings say so.

## Digital signature

Choose **Sign Digitally…** (in the **File** menu on the Mac; on iPhone and iPad touch and hold **Sign** in the bottom bar, or use **Protection** in the title menu).

1. **Certificate**: on the Mac pick an identity from the keychain, or a **Certificate File (.p12)** with its **Certificate Password**. On iPhone and iPad you use the .p12 file. The file is read only for the signature and isn't saved.
2. **Reason** and **Location**, both optional.
3. **Show the signature on the page** (on at first) puts a box at the bottom right of the page with “Digitally signed by…”, the date, and the reason. With it off, the signature is there but not visible.

The signature follows the PAdES standard (level B-B) and Nabu saves a separate **signed copy**, including changes not yet saved. The copy doesn't carry the original document's password. It opens as soon as it's saved: in a new window on iPad, in place of the document on iPhone.

### Long-term signature

A normal signature can be verified as long as the certificate is valid. To make it last longer, turn on **Add a timestamp** in the **Long-Term Signature** section and choose the **Timestamp Server**: DigiCert (the default), Sectigo, GlobalSign, FreeTSA, or **Other Server**, with an address of your own.

With the option on, Nabu adds a timestamp of the signature, the certificates' status (from OCSP responses or the revocation lists named in the certificates), and a timestamp of the whole document: this is PAdES level B-LTA. It's the only time Nabu connects to the Internet: the server gets only the signature's fingerprint, not the document. The option is off at first and Nabu remembers the server you chose. If the responses show that your certificate was revoked, Nabu doesn't sign and tells you since when, so you can choose another one.

### Checking signatures you receive

When you open a signed PDF, a capsule on the page and the **Signatures in This Document** panel show for each signature who signed, when and why, whether the content is intact, whether the signature covers the whole file or the file changed afterwards, the timestamp, whether the certificate comes from a trusted authority, and whether the file holds the data to verify it offline.

Two warnings point out signatures you shouldn't rely on:

- **certificate revoked**, with the date, if the verification data inside the file says the certificate was revoked and no trusted timestamp proves the signature was already there. For this check Nabu uses only what's in the file and doesn't connect to the Internet: without that data it can't tell whether the certificate was revoked;
- **weak digest (SHA-1)**, because a signature made with that old algorithm could be forged.

A signed file opens in **Read Only**, so you don't break the signature by mistake.

## Encrypting for certificates

**Password and Permissions…** also has **Encrypt for Certificates…**: instead of a password, the document opens only with the private key of the people you choose, by picking their certificates (.cer, .crt, or .pem files). Nabu opens PDFs encrypted this way with keys from the keychain or a .p12 file. See [Redacting and protecting](/en/projects/nabu/docs/redacting-and-protecting).
