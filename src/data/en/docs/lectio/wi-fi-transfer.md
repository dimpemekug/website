---
title: "Wi-Fi transfer"
description: "Send, download, and delete the Kindle's books from a browser: choosing the network, the password on the on-screen keyboard, the PIN, security, and limits."
project: "lectio"
order: 6
section: "Features"
---

From Home, **Wi-Fi transfer** connects the Kindle to your network and opens a small web page: from a phone or computer on the same network you send books to the Kindle, download them, or delete them, with no cable. It arrived with Lectio 1.1.

Wi-Fi is on **only while this screen is open**: when you leave, Lectio switches it off and unloads the driver. Lectio connects to no service on the internet; you open the page yourself, on your own network.

## Choosing the network

The first time, or if `.lectio/wifi.txt` names no network, Lectio looks for the networks in range ("Looking for networks", a few seconds) and shows **Choose a network**:

- the networks by signal, with four bars and, under the name, the kind of login: **Password**, **Open network**, **WEP: not supported**, or **Company login: not supported**; the saved network also says **Saved**;
- **Other network...** for a hidden network: type its name first, then the password (empty if the network is open);
- **Search again**.

Up and down choose, centre picks the network, **Menu** searches again, **Back** or **Home** go back to Home. The Kindle 4 sees only **2.4 GHz** networks: 5 GHz ones do not show up. If the search fails, "Could not look for networks" appears: centre tries again.

After that, Lectio connects straight to the saved network. To change it, press **Menu** ("Networks") while it connects or on the transfer screen.

### The password

The password is typed on an on-screen keyboard: four rows of keys and, below them, **ABC** (capitals), **#+=** (symbols), **space**, **Erase**, and **OK**.

- The arrows move the cursor, centre types the chosen key.
- **Page back** deletes the last character; **page forward** goes from lower case to capitals to symbols.
- **Menu** hides or shows what you type.
- **Back** cancels and returns to the list of networks.
- **OK** on the keyboard confirms. The password must have 8 to 63 characters, as written on the router, made of letters, digits, and symbols.

The network and the password are saved in `.lectio/wifi.txt`.

### The wifi.txt file

You can also write `.lectio/wifi.txt` on a computer, with the Kindle connected over USB: two lines, `ssid=` followed by the network's name and `password=` followed by the password, with no spaces around the equals sign. With no password, the network is taken as open. If the file is missing, Lectio creates an empty one with these instructions.

The password stays **in plain text** in that file. It is never written to the Wi-Fi logs (`.lectio/wifi-log.txt`).

## Connecting

Lectio shows "Connecting to …": it takes up to a minute. **Back** cancels, **Menu** chooses another network.

If it fails, the "Could not connect to …" screen says where it stopped: the network was not found or the password is wrong, the network gave the Kindle no address, the Kindle's Wi-Fi did not start, or `.lectio/wifi.txt` has a mistake in it. The details are in `.lectio/wifi-log.txt`. Centre or **Menu** go back to the list of networks, **Back** to Home.

## The web page

Once connected, the Kindle shows "Connected to …", an address such as `http://192.168.1.23`, and a **5-digit PIN**. On a phone or computer on the same network:

1. open the address in the browser;
2. type the PIN on the page ("Type the PIN shown on the Kindle") and press **Open**.

From there the page lets you:

- **send books**: **Choose files** or drop them on the area from a computer, several at once if you like, then **Send to the Kindle**; the percentage shows while sending. Books go into the `books` folder. Only EPUB, PDF, MOBI, FB2, and TXT get through: other files are skipped. A book with the same name as one already there gets a number, such as `name (2).epub`. Lectio always keeps some free space on the drive: if there is not enough, the page says "Not enough space on the Kindle";
- **see the books** in the `books` folder, with their size (those in subfolders are not listed), and the free space;
- **download** a book, with a click or a tap on its name;
- **delete** a book with **Delete**, after confirming. Lectio also deletes that book's cover, reading position, and bookmarks.

Meanwhile the Kindle shows the last thing that happened ("Receiving: …", "Received: …", "Deleted: …"), how many books arrived and how many were deleted, and the free space. The page uses the same language as the Kindle.

When the page opens, the browser also sends its time and time zone: Lectio sets the Kindle's clock from them (see [Clock](/en/projects/lectio/docs/settings-usb-and-games/#clock)).

When you leave, if books arrived or went, Lectio updates the library and prepares the new covers.

## PIN and security

- The PIN is **new each time** the transfer starts. A browser that typed it stays in until the PIN changes.
- **Centre** (OK) on the Kindle makes a new PIN: every browser, including those already in, must type it again. Use it if someone saw the PIN.
- After **five wrong PINs** the page closes ("Too many wrong PINs") until you press OK on the Kindle for a new PIN.
- The page is **plain HTTP**, not encrypted. The PIN keeps out the others on the network, but not someone who can read the traffic: on an open or shared network they could see the PIN and the books on their way. **Use it only on your own network** and leave the screen when you are done.
- The network password is in plain text in `.lectio/wifi.txt`: anyone holding the Kindle's drive can read it.

## When Wi-Fi goes off

Wi-Fi goes off, and the driver is unloaded, when:

- you press **Back** ("Stop") or **Home**: you go back to Home;
- you press **power**: the Kindle switches off;
- you plug in the **USB cable**: the USB screen opens;
- **10 minutes** go by with no requests from the browser and no keys pressed.

**Menu** ("Networks") also switches Wi-Fi off before looking for networks again.

## Limits

- Open networks and networks with a **WPA or WPA2** password work. **WEP**, **company** (802.1x), and WPA3-only networks do not.
- The Kindle 4 sees only 2.4 GHz networks.
- Wi-Fi transfer has been tested on the Kindle 4, the only one Lectio has been installed on.
- Besides exchanging books, the network saved here is used only for the [time from the network](/en/projects/lectio/docs/settings-usb-and-games/#clock) at start, which you can turn off in Settings › System. Lectio updates are installed from the USB drive, as in [Installation and going back to Amazon's software](/en/projects/lectio/docs/installation/).

The keys of these screens are summed up in [Keys](/en/projects/lectio/docs/keys/).
