---
title: "Adding a download"
description: "Adding a download in OmniPeer: magnet and ed2k links, .torrent files, the clipboard, the browser and drag and drop, with name and destination."
project: "omnipeer"
order: 2
section: "Getting started"
---

OmniPeer accepts three kinds of source and detects the network on its own:

| Source | Example | Network |
|---|---|---|
| Magnet link | `magnet:?xt=urn:btih:…` | BitTorrent |
| ed2k link | `ed2k://\|file\|name\|size\|hash\|/` | eD2k and Kad |
| `.torrent` file | a file on your Mac | BitTorrent |

In magnet links the hash can be hexadecimal (40 characters) or Base32 (32 characters); v2 magnets (`urn:btmh:`) and hybrid ones are accepted too. In ed2k links the MD4 hash must be 32 hexadecimal characters; if the link also contains the AICH hash (`h=…`) or sources (`sources,IP:port`), OmniPeer uses them.

## The Add panel

Open it with **File › Add Link or Torrent…** (<kbd>⌘</kbd> <kbd>N</kbd>) or the **Add** button in the toolbar.

1. Paste the link into the **Link or URI** field, or use **Paste from Clipboard**. If there's already a magnet or ed2k link on the clipboard and macOS lets OmniPeer read it without asking, the field is filled in when the panel opens.
2. When the link is valid, **Link Recognized!** appears with the name, the size (for magnets without a size: "From swarm metadata") and the start of the hash. If the link isn't valid, the reason appears under the field.
3. In **File Name** you can change the suggested name.
4. **Save to** shows the download folder from Settings; **Choose...** picks another one for this file only. If the folder doesn't exist or can't be written to, the reason appears below.
5. **Add Download** (<kbd>↩</kbd>) starts the transfer; **Cancel** (<kbd>esc</kbd>) closes the panel.

For a `.torrent` file, use **Browse .torrent File...** in the same panel.

You can paste **several links at once**: the panel says how many it recognized and how many lines it will ignore, and the button adds them all. In this case the names can't be changed.

A link that's already in the list isn't added twice: OmniPeer selects the existing transfer.

## Other ways

- **From the browser**: OmniPeer registers for `magnet:` and `ed2k://` links. Clicking one of these links on a web page opens OmniPeer and adds the download. Links to a server (`ed2k://|server|…`) or a server list (`ed2k://|serverlist|…`) go to the [server list](/en/projects/omnipeer/docs/ed2k-servers-and-the-kad-network) instead.
- **Paste into the list**: with the transfer list active, <kbd>⌘</kbd> <kbd>V</kbd> adds the links on the clipboard, or `.torrent` files copied in the Finder, without opening the panel, to the default download folder.
- **Drag**: drop one or more `.torrent` files on the transfer list.
- **From the Finder and the Dock**: double-click a `.torrent` file in the Finder, or drop it on the OmniPeer icon in the Dock. The download appears in the window that's already open; if OmniPeer is closed, it opens and adds it. If another app opens `.torrent` files on double-click, choose OmniPeer with **File › Get Info › Open with › Change All**.
- **Empty list**: while there are no transfers, the window shows the **Paste link** and **Choose .torrent file…** buttons; if there's a link on the clipboard, a box appears with its name and an **Add** button.
- **From search**: see [Search and anti-spam filter](/en/projects/omnipeer/docs/search-and-anti-spam-filter).

## After adding

The transfer appears at the top of the list. Until peers send the metadata (which happens with magnet links), the size and pieces aren't known and the row says "Waiting for metadata…". See [Transfers and the block bar](/en/projects/omnipeer/docs/transfers-and-the-block-bar).
