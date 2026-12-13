---
title: Supported Robots
category: General
order: 10
---

# Supported Robots

If you're interested in hardware specifics, teardowns and more, check out Dennis Giese's [Vacuum Robot Overview](https://robotinfo.dev/).

Please note that this list is exhaustive. These are the supported robots.<br/>
Robots not on this list are not supported by Valetudo. If your robot is not on this list, it is not supported.

Unless noted otherwise, these robots were all tested by me personally to ensure that:
- They work properly with Valetudo
- The way to get them to work with Valetudo is well documented
- I have an Idea how the thing works, how rooting works and what to do when things don't work

Being _supported_ means meeting these criteria. Only by fulfilling these conditions can a robot be deemed supported.

If you have questions regarding robots that are **not part of this exhaustive list**, check out the webform at [requests.valetudo.cloud](https://requests.valetudo.cloud).

## Robots that aren't supported

While Valetudo tries its best to be generic and reuse code wherever possible, since it is not a custom firmware,
the backend is basically a few huge chunks of code that are very specific to the respective vendor firmware and cloud architecture they try to emulate.

Supporting any new vendors is thus quite a large task because not only requires it to write large parts of the backend
again from scratch but also do the reverse engineering of data formats, authentication, communication and various functionality
with no documentation from the vendor available.

It's a time-consuming process that mostly involves random chance and that can only start once security vulnerabilities
leading to system administrator level access on the hardware in question has been found. A similar reverse-engineering process
without any documentation that is also quite time-consuming and mostly involves random chance.

<br/>

Valetudo only runs on the supported robots because security researchers such as [Dennis Giese](https://dontvacuum.me) found ways
to root them.

Rooting in this context means taking these locked-down IoT devices, finding and exploiting security flaws in their design
and gaining permanent system administrator level access to them to allow for running additional custom software such as Valetudo
and modifying the system to make the unclouding possible.

These security flaws are all 0days of which we sometimes need multiple to achieve the rooting.<br/>
They're also specific to one specific vendor's implementation of something on one specific piece of hardware.

With a public root release, these get burned and usually quickly fixed by the vendors, making finding a working exploit chain
for newer models after the release harder or sometimes even impossible.

<br/>

Therefore, please refrain from asking if something that isn't on this list is supported.<br/>
Please do not ask if someone "tried" it. Please do not state that you would like it if something would be supported.

Without explicitly mentioning this, readers often expect that something not being supported just means that
no one has tried it yet, which is more akin to how e.g. running GNU+Linux on some random laptop works.

Thank you for your understanding


<!-- toc -->

## Xiaomi

Robots sold under the Xiaomi brand are actually made by varying manufacturers.<br/>
Don't assume any compatibility of consumables or other parts as well as rooting instructions.

### Xiaomi V1

<img src="../img/robots/xiaomi/xiaomi_v1.jpg" width="1300" height="397"/>

The Xiaomi V1 is made by Roborock. It is sold as:
- Xiaomi Mi Robot Vacuum

#### Comments

**Note:**<br/>
This robot never received firmware updates that enable persistent maps. This means that it creates a new one on every cleanup.<br/>
There are no virtual walls etc. Do **not** buy this new. There are **much better options**.

Rooting is pretty easy if your device was manufactured before 2020-03.<br/>
In that case, it only requires a Laptop. All warranty seals stay intact.

If your robot is newer than that, full disassembly will be required.

Depending on your OpenSSH version, it might be necessary to add `-o HostKeyAlgorithms=+ssh-rsa` when trying to ssh into the rooted robot.

#### Details

**Valetudo Binary**: `armv7`

#### Rooting instructions

- [OTA (before 2020-03)](/pages/installation/roborock/#ota)
- [Vinda (after 2020-03)](/pages/installation/roborock/#vinda)

### Xiaomi 1C

<img src="../img/robots/xiaomi/xiaomi_1c.jpg" width="1300" height="349"/>

The Xiaomi 1C is made by Dreame. It is sold as:
- Mi Robot Vacuum-Mop
- Xiaomi 1C
- STYTJ01ZHM

The serial number should start with `P1904`.

#### Comments

**Important note:** <br/>
There are multiple hardware revisions under the same name. Only the `dreame.vacuum.mc1808` is currently supported.<br/>
You can distinguish the different revisions by looking at the SSID of the Wi-Fi AP of the robot.

Rooting is pretty easy, only requiring a 3.3v USB UART Adapter, [the Dreame Breakout PCB](https://github.com/Hypfer/valetudo-dreameadapter) and almost no disassembly.
All warranty seals stay intact.

If you only see weird characters on the UART, try `500000` instead of `115200` as the baud rate.

#### Details

**Valetudo Binary**: `armv7`
**Secure Boot**: `no`

#### Rooting instructions

- [UART](/pages/installation/dreame/#uart-shell)
- [Init override (may be patched)](https://gist.github.com/stek29/5c44244ae190f3757a785f432536c22a)

### Xiaomi 1T

<img src="../img/robots/xiaomi/xiaomi_1t.jpg" width="1300" height="300"/>

The Xiaomi 1T is made by Dreame. It is sold as:
- Mi Robot Vacuum-Mop 2 Pro+
- Xiaomi Mijia 1T (CN)
- Mi Robot Vacuum-Mop 1T (CN)
- STYTJ02ZHM

The serial number should start with either `P2041` or `P2074`.

#### Comments

Rooting is pretty easy, only requiring a 3.3v USB UART Adapter, [the Dreame Breakout PCB](https://github.com/Hypfer/valetudo-dreameadapter) and almost no disassembly.
All warranty seals stay intact.

On initial root, it might be required to do a factory reset so that the device.conf gets regenerated.
Note that that factory reset will also remove Valetudo meaning that you will have to put it back after that.

#### Details

**Valetudo Binary**: `aarch64`
**Secure Boot**: `no`

#### Rooting instructions

- [UART](/pages/installation/dreame/#uart-shell)

### Xiaomi P2148

<img src="../img/robots/xiaomi/xiaomi_p2148.jpg" width="1300" height="344"/>

The Xiaomi P2148 is made by Dreame. It is sold as:
- Mijia Robot Vacuum-Mop Ultra Slim
- Mijia Robot Vacuum Mop Ultra Slim
- Xiaomi Mijia Ultra-Thin Robot Vacuum
- Xiaomi Mijia Ultra Slim

The serial number should start with `P2148`.

#### Comments

Rooting is pretty easy, only requiring a 3.3v USB UART Adapter, [the Dreame Breakout PCB](https://github.com/Hypfer/valetudo-dreameadapter) and almost no disassembly.
All warranty seals stay intact.

With its 5.5cm height and 32.3cm diameter, this robot offers a solution for some tricky homes.
As it is china exclusive, spare parts may be hard to find in the rest of the world.

On initial root, it might be required to do a factory reset so that the device.conf gets regenerated.
Note that that factory reset will also remove Valetudo meaning that you will have to put it back after that.

There is no reset button on this robot. Instead, press and hold the two buttons for
- \< 1s for the UART shell spawn
- \> 3s for Wi-Fi reset
- \> 5s for full factory reset

#### Details

**Valetudo Binary**: `aarch64`
**Secure Boot**: `no`

#### Rooting instructions

- [UART](/pages/installation/dreame/#uart-shell)

### Xiaomi Vacuum-Mop P

<img src="../img/robots/xiaomi/xiaomi_vacuummop_p.jpg" width="1200" height="400"/>

The Vacuum-Mop P is using the Viomi cloud stack but is actually made by 3irobotix.<br/>
There are three robots with different IDs under this name, and they're all 3irobotix CRL-200S inside.<br/>
It's very confusing. If unsure, please ask us first.

These are sold under the names:
- Mi Robot Vacuum-Mop P
- Mi Robot Vacuum-Mop Pro (not the ijai one!!)
- Mijia STYJ02YM

#### Comments

Rooting is pretty easy, only requiring a Linux Laptop and a micro USB cable.<br/>
It might be required to remove the battery but that can be done without touching any warranty seals.

**Warning**:<br/>
Do not try to root the viomi.vacuum.v8 as there are many of them that will unrecoverably brick if you try to do so.
You can check if yours is a v8 by looking at the SSID of the WiFi AP the robot creates.

**Note:**<br/>
While Valetudo works with their model firmwares, the recommended rooting procedure is to flash these with a Viomi V6 firmware as that has more features.

#### Details

**Valetudo Binary**: `armv7`

#### Rooting instructions

- [ADB](https://github.com/Hypfer/valetudo-crl200s-root)

### Xiaomi Vacuum-Mop 2 Ultra

<img src="../img/robots/xiaomi/xiaomi_p2150.jpg" width="1300" height="325"/>

The Xiaomi Vacuum-Mop 2 Ultra is made by Dreame. It is sold as:
- Mi Robot Vacuum-Mop 2 Ultra
- Mi Robot Vacuum-Mop 2 Ultra + Auto-empty station
- BHR5195EU

The serial number should start with either `P2204` or `34264`.

#### Comments

Rooting is pretty easy, only requiring a 3.3v USB UART Adapter, [the Dreame Breakout PCB](https://github.com/Hypfer/valetudo-dreameadapter) and almost no disassembly.
All warranty seals stay intact.

#### Details

**Valetudo Binary**: `aarch64`
**Secure Boot**: `yes (since FW 1167)`

#### Rooting instructions

- [UART](/pages/installation/dreame/#uart-shell)

### Xiaomi X10 Plus

<img src="../img/robots/xiaomi/xiaomi_x10plus.jpg" width="1300" height="325"/>

The Xiaomi Robot Vacuum X10 Plus is made by Dreame. It is sold as:
- Xiaomi Robot Vacuum X10 Plus
- Xiaomi Robot Vacuum X10+

The serial number should start with one of `R2213`, `41717`, `41718`, `41719` or `49743`.

#### Comments

Rooting is pretty easy, only requiring a 3.3v USB UART Adapter, [the Dreame Breakout PCB](https://github.com/Hypfer/valetudo-dreameadapter) and almost no disassembly.
All warranty seals stay intact.

#### Details

**Valetudo Binary**: `aarch64`
**Secure Boot**: `yes`

#### Rooting instructions

- [UART](/pages/installation/dreame/#uart-shell)

## Dreame

### D9 

<img src="../img/robots/dreame/dreame_d9.jpg" width="1300" height="313"/>

The Dreame D9 is Dreame's first ever Lidar-based vacuum robot. It is sold as:
- Dreame D9

The serial number should start with `P2009`.

It is **NOT** sold as the D9 Max. That is an entirely different robot. Only the D9 non-max is supported.<br/>
To ensure that you get the supported D9, make sure that it has 3 buttons.

#### Comments

Rooting is pretty easy, only requiring a 3.3v USB UART Adapter, [the Dreame Breakout PCB](https://github.com/Hypfer/valetudo-dreameadapter) and almost no disassembly.
All warranty seals stay intact.

#### Details

**Valetudo Binary**: `armv7-lowmem`
**Secure Boot**: `no`

#### Rooting instructions

- [UART](/pages/installation/dreame/#uart-shell)

### D9 Pro

<img src="../img/robots/dreame/dreame_d9pro.jpg" width="1300" height="330"/>

The Dreame D9 Pro is sold as:
- Dreame D9 Pro

The serial number should start with `P2187`.

#### Comments

**Important note:** <br/>
Dreame never released any firmware updates for this robot.<br/>
However, we were able to port the regular D9 firmware to it, which is a huge improvement over the stock D9 Pro experience.

Rooting is pretty easy, only requiring a 3.3v USB UART Adapter, [the Dreame Breakout PCB](https://github.com/Hypfer/valetudo-dreameadapter) and almost no disassembly.
All warranty seals stay intact.

#### Details

**Valetudo Binary**: `armv7-lowmem`
**Secure Boot**: `no`

#### Rooting instructions

- [UART](/pages/installation/dreame/#uart-shell)

### F9 

<img src="../img/robots/dreame/dreame_f9.jpg" width="1300" height="301"/>

The Dreame F9 is sold as:
- Dreame F9

The serial number should start with `P2008`.

#### Comments

Rooting is pretty easy, only requiring a 3.3v USB UART Adapter, [the Dreame Breakout PCB](https://github.com/Hypfer/valetudo-dreameadapter) and almost no disassembly.
All warranty seals stay intact.

If you only see weird characters on the UART, try `500000` instead of `115200` as the baud rate.

#### Details

**Valetudo Binary**: `armv7`
**Secure Boot**: `no`

#### Rooting instructions

- [UART](/pages/installation/dreame/#uart-shell)

### L10 Pro 

<img src="../img/robots/dreame/dreame_l10pro.jpg" width="1300" height="284"/>

The Dreame L10 Pro is sold as:
- Dreame L10 Pro

The serial number should start with `P2029`.

#### Comments

Rooting is pretty easy, only requiring a 3.3v USB UART Adapter, [the Dreame Breakout PCB](https://github.com/Hypfer/valetudo-dreameadapter) and almost no disassembly.
All warranty seals stay intact.

**Note:**<br/>
Replacement PCBs for this robot aren't rootable. If it was RMA'd in the past, do not attempt to root it.
That will permanently brick it.

Do not try to find out the new SN of the new PCB.
It will not work.

#### Details

**Valetudo Binary**: `aarch64`
**Secure Boot**: `yes (since FW 1138)`

#### Rooting instructions

- [UART](/pages/installation/dreame/#uart-shell)

### Z10 Pro 

<img src="../img/robots/dreame/dreame_z10pro.jpg" width="1300" height="285"/>

The Dreame Z10 Pro is sold as:
- Dreame Z10 Pro
- Dreame Bot L10 Plus (CN)

The serial number should start with `P2028`.

#### Comments

Rooting is pretty easy, only requiring a 3.3v USB UART Adapter, [the Dreame Breakout PCB](https://github.com/Hypfer/valetudo-dreameadapter) and almost no disassembly.
All warranty seals stay intact.

**Note:**<br/>
Replacement PCBs for this robot aren't rootable. If it was RMA'd in the past, do not attempt to root it.
That will permanently brick it.

Do not try to find out the new SN of the new PCB.
It will not work.

#### Details

**Valetudo Binary**: `aarch64`
**Secure Boot**: `yes (since FW 1156)`

#### Rooting instructions

- [UART](/pages/installation/dreame/#uart-shell)

### W10 

<img src="../img/robots/dreame/dreame_w10.jpg" width="1300" height="294"/>

The Dreame W10 is sold as:
- Dreame W10

The serial number should start with `P2027`.

#### Comments

Rooting is pretty easy, only requiring a 3.3v USB UART Adapter, [the Dreame Breakout PCB](https://github.com/Hypfer/valetudo-dreameadapter) and almost no disassembly.
All warranty seals stay intact.

Due to the design of the dock, it might be difficult to have the robot docked while being connected to its UART.
One useful trick to solve that is this: `sleep 300 && ./install.sh`. With that, you will have a
300s window where you can disconnect the PCB and put it in the dock. The command will keep running.

#### Details

**Valetudo Binary**: `armv7-lowmem`
**Secure Boot**: `no`

#### Rooting instructions

- [UART](/pages/installation/dreame/#uart-shell)


### W10 Pro 

<img src="../img/robots/dreame/dreame_w10pro.jpg" width="1300" height="325"/>

The Dreame W10 Pro is sold as:
- Dreame W10 Pro

The serial number should start with `R2104`.

#### Comments

Rooting is relatively easy. Usage of [the Dreame Breakout PCB](https://github.com/Hypfer/valetudo-dreameadapter) is highly recommended.
All warranty seals stay intact.

Due to the design of the dock, it might be difficult to have the robot docked while being connected to its UART.
One useful trick to solve that is this: `sleep 300 && ./install.sh`. With that, you will have a
300s window where you can disconnect the PCB and put it in the dock. The command will keep running.

On this robot, the miio cloudKey seems to only be stored in secure storage which broke cloud communication with Valetudo.
Here's a one-liner to fix that:
`mount -o remount,rw /mnt/private && printf "%s" "$(dreame_release.na -c 7 | awk -F' = ' '/MI_KEY/{print $2}')" > "/mnt/private/ULI/factory/key.txt" && mount -o remount,ro /mnt/private`

If you're rooting your W10 Pro, just run that command before setting up Valetudo. A reboot might be required.

#### Details

**Valetudo Binary**: `aarch64`
**Secure Boot**: `yes`

#### Rooting instructions

- [Fastboot](/pages/installation/dreame/#fastboot)

### L10s Ultra 

<img src="../img/robots/dreame/dreame_l10sultra.jpg" width="1300" height="325"/>

The Dreame L10s Ultra is sold as:
- Dreame L10s Ultra

The serial number should start with `R2228`.

#### Comments

Rooting is relatively easy. Usage of [the Dreame Breakout PCB](https://github.com/Hypfer/valetudo-dreameadapter) is highly recommended.
All warranty seals stay intact.

#### Details

**Valetudo Binary**: `aarch64`
**Secure Boot**: `yes`

#### Rooting instructions

- [Fastboot](/pages/installation/dreame/#fastboot)

### D10s Pro 

<img src="../img/robots/dreame/dreame_d10spro.jpg" width="1300" height="325"/>

The Dreame D10s Pro is sold as:
- Dreame D10s Pro

The serial number should start with `R2250`.

#### Comments

Rooting is relatively easy. Usage of [the Dreame Breakout PCB](https://github.com/Hypfer/valetudo-dreameadapter) is highly recommended.
All warranty seals stay intact.

#### Details

**Valetudo Binary**: `aarch64`
**Secure Boot**: `yes`

#### Rooting instructions

- [Fastboot](/pages/installation/dreame/#fastboot)

### D10s Plus 

<img src="../img/robots/dreame/dreame_d10splus.jpg" width="1300" height="325"/>

The Dreame D10s Plus is sold as:
- Dreame D10s Plus

The serial number should start with `R2240`.

#### Comments

Rooting is relatively easy. Usage of [the Dreame Breakout PCB](https://github.com/Hypfer/valetudo-dreameadapter) is highly recommended.
All warranty seals stay intact.

#### Details

**Valetudo Binary**: `aarch64`
**Secure Boot**: `yes`

#### Rooting instructions

- [Fastboot](/pages/installation/dreame/#fastboot)

### L10s Pro Ultra Heat 

<img src="../img/robots/dreame/dreame_l10sproultraheat.jpg" width="1300" height="325"/>

The Dreame L10s Pro Ultra Heat is sold as:
- Dreame L10s Pro Ultra Heat

The serial number should start with `R2338`.

#### Comments
Rooting is relatively easy. Usage of [the Dreame Breakout PCB](https://github.com/Hypfer/valetudo-dreameadapter) is highly recommended.
All warranty seals stay intact.

If the robot fails to dock or you cannot select any operating modes after rooting:
1. Dock it manually. Make sure that it is charging
2. Head to the Dustfab
3. Build a new patched firmware as an Installer package
4. SSH into the robot
5. Install the built firmware

The issue is that rooting flashes a newer firmware than the one installed from the factory; bypassing the normal update process.
As there seems to have been a breaking change in the communication between MCU and Linux-side-software, this breaks that stuff.

Installing a firmware package via SSH uses the normal OTA update process and with that fixes this mismatch.

If the rooted robot does not want to stay connected to your Wi-Fi network, try this one-liner:
`rm -f /data/config/miio/wifi.conf /data/config/wifi/wpa_supplicant.conf /var/run/wpa_supplicant.conf; dreame_release.na -c 9 -i ap_info -m " "; reboot`

After that, you will have to reconfigure Wi-Fi using Valetudo.


If Valetudo doesn't want to auto-detect the robot, and it was made around 08/2025 or later, Dreame might've switched to negative
deviceIds, which are unexpected for miio. To solve that:

1. Check `/mnt/private/ULI/factory/did.txt`. Is it a negative number? If not, this is not your problem
2. `mount -o remount,rw /mnt/private`
3. ! BACKUP ! the original did. `cp /mnt/private/ULI/factory/did.txt /mnt/private/ULI/factory/did_orig.txt && sync`
4. Edit the file and make the did a positive number. `nano /mnt/private/ULI/factory/did.txt`, and save
5. `rm /data/config/miio/device.conf`. It will be regenerated on next boot
6. `reboot`
7. Ensure that Valetudo has now auto-detected the correct implementation and can talk to the robot via the miio stack

#### Details

**Valetudo Binary**: `aarch64`
**Secure Boot**: `yes`

#### Rooting instructions

- [Fastboot](/pages/installation/dreame/#fastboot)

### L20 Ultra 

<img src="../img/robots/dreame/dreame_l20ultra.jpg" width="1300" height="325"/>

The Dreame L20 Ultra is sold as:
- Dreame L20 Ultra
- Dreame L20 Ultra Complete

⚠⚠⚠<br/>
There are two different robots out there that both are called L20 Ultra and look _identical_.<br/>
However, only **ONE** of those is rootable.<br/><br/>
Look for a serial starting with R2394. If it is starting with R2253, it is **NOT** rootable.<br/>
Based on questioning of innocent and confused Kleinanzeigen users, the new R2394 model seem to have entered the market somewhere around early 2024,
so anything older than that is probably best avoided.<br/>
⚠⚠⚠

#### Comments

Rooting is relatively easy. Usage of [the Dreame Breakout PCB](https://github.com/Hypfer/valetudo-dreameadapter) is highly recommended.
All warranty seals stay intact.

If the rooted robot does not want to stay connected to your Wi-Fi network, try this one-liner:
`rm -f /data/config/miio/wifi.conf /data/config/wifi/wpa_supplicant.conf /var/run/wpa_supplicant.conf; dreame_release.na -c 9 -i ap_info -m " "; reboot`

After that, you will have to reconfigure Wi-Fi using Valetudo.

#### Details

**Valetudo Binary**: `aarch64`
**Secure Boot**: `yes`

#### Rooting instructions

- [Fastboot](/pages/installation/dreame/#fastboot)

### X30 Ultra 

<img src="../img/robots/dreame/dreame_x30ultra.jpg" width="1300" height="325"/>

The Dreame X30 Ultra is sold as:
- Dreame X30 Ultra

The serial number should start with `R9316`.

#### Comments

Rooting is relatively easy. Usage of [the Dreame Breakout PCB](https://github.com/Hypfer/valetudo-dreameadapter) is highly recommended.
All warranty seals stay intact.

If the rooted robot does not want to stay connected to your Wi-Fi network, try this one-liner:
`rm -f /data/config/miio/wifi.conf /data/config/wifi/wpa_supplicant.conf /var/run/wpa_supplicant.conf; dreame_release.na -c 9 -i ap_info -m " "; reboot`

After that, you will have to reconfigure Wi-Fi using Valetudo.

#### Details

**Valetudo Binary**: `aarch64`
**Secure Boot**: `yes`

#### Rooting instructions

- [Fastboot](/pages/installation/dreame/#fastboot)

### L40 Ultra 

<img src="../img/robots/dreame/dreame_l40ultra.jpg" width="1300" height="325"/>

The Dreame L40 Ultra is sold as:
- Dreame L40 Ultra

The serial number should start with `R2492`.

#### Comments

Rooting is relatively easy. Usage of [the Dreame Breakout PCB](https://github.com/Hypfer/valetudo-dreameadapter) is highly recommended.
All warranty seals stay intact.

If the rooted robot does not want to stay connected to your Wi-Fi network, try this one-liner:
`rm -f /data/config/miio/wifi.conf /data/config/wifi/wpa_supplicant.conf /var/run/wpa_supplicant.conf; dreame_release.na -c 9 -i ap_info -m " "; reboot`

After that, you will have to reconfigure Wi-Fi using Valetudo.


If Valetudo doesn't want to auto-detect the robot, and it was made around 08/2025 or later, Dreame might've switched to negative
deviceIds, which are unexpected for miio. To solve that:

1. Check `/mnt/private/ULI/factory/did.txt`. Is it a negative number? If not, this is not your problem
2. `mount -o remount,rw /mnt/private`
3. ! BACKUP ! the original did. `cp /mnt/private/ULI/factory/did.txt /mnt/private/ULI/factory/did_orig.txt && sync`
4. Edit the file and make the did a positive number. `nano /mnt/private/ULI/factory/did.txt`, and save
5. `rm /data/config/miio/device.conf`. It will be regenerated on next boot
6. `reboot`
7. Ensure that Valetudo has now auto-detected the correct implementation and can talk to the robot via the miio stack

#### Details

**Valetudo Binary**: `aarch64`
**Secure Boot**: `yes`

#### Rooting instructions

- [Fastboot](/pages/installation/dreame/#fastboot)

### X40 Ultra 

<img src="../img/robots/dreame/dreame_x40ultra.jpg" width="1429" height="325"/>

The Dreame X40 Ultra is sold as:
- Dreame X40 Ultra
- Dreame X40 Ultra Complete

The serial number should start with either `R2416` or `R2449`.

#### Comments

Rooting is relatively easy. Usage of [the Dreame Breakout PCB](https://github.com/Hypfer/valetudo-dreameadapter) is highly recommended.
All warranty seals stay intact.

If the rooted robot does not want to stay connected to your Wi-Fi network, try this one-liner:
`rm -f /data/config/miio/wifi.conf /data/config/wifi/wpa_supplicant.conf /var/run/wpa_supplicant.conf; dreame_release.na -c 9 -i ap_info -m " "; reboot`

After that, you will have to reconfigure Wi-Fi using Valetudo.


If Valetudo doesn't want to auto-detect the robot, and it was made around 08/2025 or later, Dreame might've switched to negative
deviceIds, which are unexpected for miio. To solve that:

1. Check `/mnt/private/ULI/factory/did.txt`. Is it a negative number? If not, this is not your problem
2. `mount -o remount,rw /mnt/private`
3. ! BACKUP ! the original did. `cp /mnt/private/ULI/factory/did.txt /mnt/private/ULI/factory/did_orig.txt && sync`
4. Edit the file and make the did a positive number. `nano /mnt/private/ULI/factory/did.txt`, and save
5. `rm /data/config/miio/device.conf`. It will be regenerated on next boot
6. `reboot`
7. Ensure that Valetudo has now auto-detected the correct implementation and can talk to the robot via the miio stack

#### Details

**Valetudo Binary**: `aarch64`
**Secure Boot**: `yes`

#### Rooting instructions

- [Fastboot](/pages/installation/dreame/#fastboot)

### X40 Master 

<img src="../img/robots/dreame/dreame_x40master.jpg" width="1300" height="325"/>

The Dreame X40 Master is sold as:
- Dreame X40 Master

The serial number should start with `R2465`.

#### Comments

Rooting is relatively easy. Usage of [the Dreame Breakout PCB](https://github.com/Hypfer/valetudo-dreameadapter) is highly recommended.
All warranty seals stay intact.

If the rooted robot does not want to stay connected to your Wi-Fi network, try this one-liner:
`rm -f /data/config/miio/wifi.conf /data/config/wifi/wpa_supplicant.conf /var/run/wpa_supplicant.conf; dreame_release.na -c 9 -i ap_info -m " "; reboot`

After that, you will have to reconfigure Wi-Fi using Valetudo.


If Valetudo doesn't want to auto-detect the robot, and it was made around 08/2025 or later, Dreame might've switched to negative
deviceIds, which are unexpected for miio. To solve that:

1. Check `/mnt/private/ULI/factory/did.txt`. Is it a negative number? If not, this is not your problem
2. `mount -o remount,rw /mnt/private`
3. ! BACKUP ! the original did. `cp /mnt/private/ULI/factory/did.txt /mnt/private/ULI/factory/did_orig.txt && sync`
4. Edit the file and make the did a positive number. `nano /mnt/private/ULI/factory/did.txt`, and save
5. `rm /data/config/miio/device.conf`. It will be regenerated on next boot
6. `reboot`
7. Ensure that Valetudo has now auto-detected the correct implementation and can talk to the robot via the miio stack

#### Details

**Valetudo Binary**: `aarch64`
**Secure Boot**: `yes`

#### Rooting instructions

- [Fastboot](/pages/installation/dreame/#fastboot)



## MOVA

MOVA is a sub-brand(?) of Dreame

### MOVA Z500

<img src="../img/robots/mova/mova_z500.jpg" width="1300" height="287"/>

The MOVA Z500 is made by Dreame. It is sold as:
- MOVA Z500

The serial number should start with `P2156`.

#### Comments

Rooting is pretty easy, only requiring a 3.3v USB UART Adapter, [the Dreame Breakout PCB](https://github.com/Hypfer/valetudo-dreameadapter) and almost no disassembly.
All warranty seals stay intact.

#### Details

**Valetudo Binary**: `armv7`
**Secure Boot**: `no`

#### Rooting instructions

- [UART](/pages/installation/dreame/#uart-shell)

### S20 Ultra 

<img src="../img/robots/mova/mova_s20ultra.jpg" width="1300" height="325"/>

The Mova S20 Ultra is sold as:
- Mova S20 Ultra

The serial number should start with `R2385`.

#### Comments

Rooting is relatively easy. Usage of [the Dreame Breakout PCB](https://github.com/Hypfer/valetudo-dreameadapter) is highly recommended.
All warranty seals stay intact.

If the rooted robot does not want to stay connected to your Wi-Fi network, try this one-liner:
`rm -f /data/config/miio/wifi.conf /data/config/wifi/wpa_supplicant.conf /var/run/wpa_supplicant.conf; dreame_release.na -c 9 -i ap_info -m " "; reboot`

After that, you will have to reconfigure Wi-Fi using Valetudo.


#### Details

**Valetudo Binary**: `aarch64`
**Secure Boot**: `yes`

#### Rooting instructions

- [Fastboot](/pages/installation/dreame/#fastboot)

### P10 Pro Ultra 

<img src="../img/robots/mova/mova_p10proultra.jpg" width="1300" height="325"/>

The Mova P10 Pro Ultra is sold as:
- Mova P10 Pro Ultra

It is **NOT** sold as the P10 Ultra. That is a different robot.

The serial number should start with `R2491`.

#### Comments

Rooting is relatively easy. Usage of [the Dreame Breakout PCB](https://github.com/Hypfer/valetudo-dreameadapter) is highly recommended.
All warranty seals stay intact.

#### Details

**Valetudo Binary**: `aarch64`
**Secure Boot**: `yes`

#### Rooting instructions

- [Fastboot](/pages/installation/dreame/#fastboot)


### V50 Ultra

<img src="../img/robots/mova/mova_v50ultra.jpg" width="1300" height="325"/>

The Mova V50 Ultra is sold as:
- Mova V50 Ultra
- Mova V50 Ultra Complete

The serial number should start with either `R2582` or `R2525`.

#### Comments

**Important Note:**<br/>
The public root for this robot has just been released.<br/>
This makes it not unlikely that we've missed something or that there might be yet unanticipated issues.<br/>
You have been warned

Rooting is relatively easy. Usage of [the Dreame Breakout PCB](https://github.com/Hypfer/valetudo-dreameadapter) is highly recommended.

Note that these newer robots are less forgiving than older ones. If you mess up during the rooting procedure, recovery requires pulling the battery,
which is an action that requires destruction of warranty seals.

<br/>

If post-root the Wi-Fi doesn't want to come up even after pressing and holding the two buttons + the bot speaking to you,
the system might be in a weird state due to our rooting. In that case, stuff might get slightly more complicated.

To fix that state, re-enter fastboot, but, instead of flashing anything, reboot via the helper right away.

Spawning the WiFi AP should now work. Now, turn off the robot and turn it back on. If spawning the WiFi AP still works, you're good.
If not, then expand the following spoiler.

<details>
<summary>Help, where's my wlan0</summary>

If you're here, that probably means that the firmware installed when rooting was rather old.
Dreame shuffled some stuff around between components of the boot chain, meaning that we can end up in a mismatch, where power to the WiFi module is never enabled.

We thus now need to update stuff the normal rooting procedure doesn't touch.

**Note:**<br/>
Don't be an idiot here. This can brick your robot.<br/>
It is also specific for the robot the FEL package was made for. Do not do this on any other bot.


You've likely wondered why the FEL package you've downloaded for the initial rooting procedure contained a file named `.IGNOREME_toc0.bin`.

As a first step, rename it (`mv .IGNOREME_toc0.bin toc0.bin`), as now is the time to stop ignoring it.
Then, do the same fastboot instant reboot dance again, so that you can spawn the WiFi AP.

Connect to the AP, then copy the file to the robot's `/tmp` dir - e.g. using `scp -O` or the [valetudo-helper-httpbridge](https://github.com/Hypfer/valetudo-helper-httpbridge).
Quintuple-check that you're not doing something dumb, that checksums match, and that you're generally lucid and not half-assing any of this.

Then, run `ota-burnboot0 /tmp/toc0.bin`.
If nothing complained about anything, run `reboot`.

This should permanently fix the root cause of the issue.
</details>


#### Details

**Valetudo Binary**: `aarch64`
**Secure Boot**: `yes`

#### Rooting instructions

- [Fastboot](/pages/installation/dreame/#fastboot)

### Z60 Ultra Roller

<img src="../img/robots/mova/mova_z60ultraroller.jpg" width="1300" height="325"/>

The Mova Z60 Ultra Roller is sold as:
- Mova Z60 Ultra Roller Complete

It is **NOT** sold as the Z60 Ultra Roller Standalone. That is a different (unsupported) robot with worse features.

The serial number should start with `R9540`.

#### Comments

**Important Note:**<br/>
The public root for this robot has just been released.<br/>
This makes it not unlikely that we've missed something or that there might be yet unanticipated issues.<br/>
You have been warned

Rooting is relatively easy. Usage of [the Dreame Breakout PCB](https://github.com/Hypfer/valetudo-dreameadapter) is highly recommended.

Note that these newer robots are less forgiving than older ones. If you mess up during the rooting procedure, recovery requires pulling the battery,
which is an action that requires destruction of warranty seals.

<br/>

If post-root the Wi-Fi doesn't want to come up even after pressing and holding the two buttons + the bot speaking to you,
the system might be in a weird state due to our rooting. In that case, stuff might get slightly more complicated.

To fix that state, re-enter fastboot, but, instead of flashing anything, reboot via the helper right away.

Spawning the WiFi AP should now work. Now, turn off the robot and turn it back on. If spawning the WiFi AP still works, you're good.
If not, then expand the following spoiler.

<details>
<summary>Help, where's my wlan0</summary>

If you're here, that probably means that the firmware installed when rooting was rather old.
Dreame shuffled some stuff around between components of the boot chain, meaning that we can end up in a mismatch, where power to the WiFi module is never enabled.

We thus now need to update stuff the normal rooting procedure doesn't touch.

**Note:**<br/>
Don't be an idiot here. This can brick your robot.<br/>
It is also specific for the robot the FEL package was made for. Do not do this on any other bot.


You've likely wondered why the FEL package you've downloaded for the initial rooting procedure contained a file named `.IGNOREME_toc0.bin`.

As a first step, rename it (`mv .IGNOREME_toc0.bin toc0.bin`), as now is the time to stop ignoring it.
Then, do the same fastboot instant reboot dance again, so that you can spawn the WiFi AP.

Connect to the AP, then copy the file to the robot's `/tmp` dir - e.g. using `scp -O` or the [valetudo-helper-httpbridge](https://github.com/Hypfer/valetudo-helper-httpbridge).
Quintuple-check that you're not doing something dumb, that checksums match, and that you're generally lucid and not half-assing any of this.

Then, run `ota-burnboot0 /tmp/toc0.bin`.
If nothing complained about anything, run `reboot`.

This should permanently fix the root cause of the issue.
</details>


#### Details

**Valetudo Binary**: `aarch64`
**Secure Boot**: `yes`

#### Rooting instructions

- [Fastboot](/pages/installation/dreame/#fastboot)




## Roborock

### Roborock S5

<img src="../img/robots/roborock/roborock_s5.jpg" width="1300" height="341"/>

The Roborock S5 is sold as:
- Roborock S5
- Xiaomi Mi Roborock S502-00

#### Comments

Rooting is pretty easy, only requiring a Laptop. All warranty seals stay intact.

Note that segment support is only available starting with firmware version 2008 so make sure you're up-to-date.

Depending on your OpenSSH version, it might be necessary to add `-o HostKeyAlgorithms=+ssh-rsa` when trying to ssh into the rooted robot.

#### Details

**Valetudo Binary**: `armv7`

#### Rooting instructions

- [OTA](/pages/installation/roborock/#ota)

### Roborock S6

<img src="../img/robots/roborock/roborock_s6.jpg" width="1300" height="343"/>

The Roborock S6 is sold as:
- Roborock S6

#### Comments

**Important Note:**<br/>
I do not own this robot. There can be unknown issues with equally unknown solutions.<br/>
Not everything might work. The available firmware might be outdated. The experience might be subpar.

Rooting requires full disassembly.

#### Details

**Valetudo Binary**: `armv7`

#### Rooting instructions

- [Vinda (before 2020-06)](/pages/installation/roborock/#vinda)
- [Init override (after 2020-06)](/pages/installation/roborock/#init-override)

### Roborock S6 Pure

<img src="../img/robots/roborock/roborock_s6pure.jpg" width="1300" height="335"/>

The Roborock S6 Pure is sold as:
- Roborock S6 Pure

#### Comments

**Important Note:**<br/>
I do not own this robot. There can be unknown issues with equally unknown solutions.<br/>
Not everything might work. The available firmware might be outdated. The experience might be subpar.

Rooting requires full disassembly.

#### Details

**Valetudo Binary**: `armv7-lowmem`

#### Rooting instructions

- [FEL](/pages/installation/roborock/#fel-rooting)

### Roborock S4

<img src="../img/robots/roborock/roborock_s4.jpg" width="1300" height="341"/>

The Roborock S4 is sold as:
- Roborock S4

#### Comments

**Important Note:**<br/>
I do not own this robot. There can be unknown issues with equally unknown solutions.<br/>
Not everything might work. The available firmware might be outdated. The experience might be subpar.

Rooting requires full disassembly.

#### Details

**Valetudo Binary**: `armv7`

#### Rooting instructions

- [Vinda](/pages/installation/roborock/#vinda)

### Roborock S4 Max

<img src="../img/robots/roborock/roborock_s4max.jpg" width="1300" height="293"/>

The Roborock S4 Max is sold as:
- Roborock S4 Max

#### Comments

**Important Note:**<br/>
I do not own this robot. There can be unknown issues with equally unknown solutions.<br/>
Not everything might work. The available firmware might be outdated. The experience might be subpar.

Rooting requires full disassembly.

#### Details

**Valetudo Binary**: `armv7-lowmem`

#### Rooting instructions

- [FEL](/pages/installation/roborock/#fel-rooting)

### Roborock S5 Max

<img src="../img/robots/roborock/roborock_s5max.jpg" width="1300" height="331"/>

The Roborock S5 Max is sold as:
- Roborock S5 Max

#### Comments

Rooting requires full disassembly.


#### Details

**Valetudo Binary**: `armv7-lowmem`

#### Rooting instructions

- [FEL](/pages/installation/roborock/#fel-rooting)

### Roborock S7

<img src="../img/robots/roborock/roborock_s7.jpg" width="1300" height="325"/>

The Roborock S7 is sold as:
- Roborock S7
- Roborock S7+

#### Comments

Rooting requires full disassembly.<br/>

**Warning:**<br/>
The VibraRise mop module makes disassembly of this robot difficult and easy to mess up especially for newcomers.

#### Details

**Valetudo Binary**: `armv7-lowmem`

#### Rooting instructions

- [FEL](/pages/installation/roborock/#fel-rooting)

### Roborock S7 Pro Ultra

<img src="../img/robots/roborock/roborock_s7proultra.jpg" width="1300" height="325"/>

The Roborock S7 Pro Ultra is sold as:
- Roborock S7 Pro Ultra

#### Comments

Rooting requires full disassembly.

#### Details

**Valetudo Binary**: `armv7-lowmem`

#### Rooting instructions

- [FEL](/pages/installation/roborock/#fel-rooting)

### Roborock Q7 Max

<img src="../img/robots/roborock/roborock_q7max.jpg" width="1300" height="325"/>

The Roborock Q7 Max is sold as:
- Roborock Q7 Max
- Roborock Q7 Max+

#### Comments

Rooting requires full disassembly.

#### Details

**Valetudo Binary**: `armv7-lowmem`

#### Rooting instructions

- [FEL](/pages/installation/roborock/#fel-rooting)

## Viomi

Viomi is a brand that uses existing robot designs with a slightly customized cloud.<br/>
They're not a robot manufacturer.

### Viomi V6

<img src="../img/robots/viomi/viomi_v6.jpg" width="1300" height="359"/>

The Viomi V6 is actually a 3irobotix CRL-200S inside. It is sold as:
- Viomi Cleaning Robot
- Viomi V2
- Viomi V2 Pro
- V-RVCLM21B

#### Comments

Rooting is pretty easy, only requiring a Linux Laptop and a micro USB cable.<br/>
It might be required to remove the battery but that can be done without touching any warranty seals.

#### Details

**Valetudo Binary**: `armv7`

#### Rooting instructions

- [ADB](https://github.com/Hypfer/valetudo-crl200s-root)

### Viomi SE

<img src="../img/robots/viomi/viomi_se.jpg" width="1300" height="359"/>

The Viomi SE is actually a 3irobotix CRL-200S inside. It is sold as:
- Viomi SE
- V-RVCLM21A

#### Comments

Rooting is pretty easy, only requiring a Linux Laptop and a micro USB cable.<br/>
It might be required to remove the battery but that can be done without touching any warranty seals.

#### Details

**Valetudo Binary**: `armv7`

#### Rooting instructions

- [ADB](https://github.com/Hypfer/valetudo-crl200s-root)


## Eureka

Eureka is a brand of Midea.

### Eureka J15 Max Ultra

<img src="../img/robots/eureka/eureka_j15mu.jpg" width="1300" height="325"/>

#### Comments

Rooting is pretty easy, only requiring a Linux Laptop and a micro USB cable.
All warranty seals stay intact.

#### Details

**Valetudo Binary**: `aarch64`

#### Rooting instructions

- [ADB](/pages/installation/midea/#adb)

### Eureka J15 Pro Ultra

<img src="../img/robots/eureka/eureka_j15pu.jpg" width="1300" height="325"/>

#### Comments

Rooting is pretty easy, only requiring a Linux Laptop and a micro USB cable.
All warranty seals stay intact.

#### Details

**Valetudo Binary**: `aarch64`

#### Rooting instructions

- [ADB](/pages/installation/midea/#adb)

### Eureka J15 Ultra

<img src="../img/robots/eureka/eureka_j15u.jpg" width="1300" height="325"/>

#### Comments

Rooting is pretty easy, only requiring a Linux Laptop and a micro USB cable.
All warranty seals stay intact.


#### Details

**Valetudo Binary**: `aarch64`

#### Rooting instructions

- [ADB](/pages/installation/midea/#adb)

### Eureka J12 Ultra

<img src="../img/robots/eureka/eureka_j12u.jpg" width="1300" height="325"/>

#### Comments

Rooting is pretty easy, only requiring a Linux Laptop and a micro USB cable.
All warranty seals stay intact.

Due to the rather slow SoC, Valetudo startup after boot may take a few minutes.


#### Details

**Valetudo Binary**: `aarch64`

#### Rooting instructions

- [ADB](/pages/installation/midea/#adb)

### Eureka E20 Evo Plus

<img src="../img/robots/eureka/eureka_e20evoplus.jpg" width="1300" height="325"/>

#### Comments

⚠⚠⚠<br/>
These robots seem to come with a Wi-Fi module on the compute module that has a very broken driver.<br/>
mDNS does not work reliably on this robot, meaning that the Valetudo Companion app does not see it.<br/>
⚠⚠⚠

Rooting is pretty easy, only requiring a Linux Laptop and a micro USB cable.
All warranty seals stay intact.

Due to the rather slow SoC, Valetudo startup after boot may take a few minutes.

Contrary to what you might be used to from other robots, pressing Home and Spot Clean simultaneosly will **factory reset** the bot.
To do a **Wi-Fi reset**, you need to press and hold the **Spot Clean** button **only**.


#### Details

**Valetudo Binary**: `aarch64`

#### Rooting instructions

- [ADB](/pages/installation/midea/#adb)

### Eureka E20 Plus

<img src="../img/robots/eureka/eureka_e20plus.jpg" width="1300" height="325"/>

#### Comments

⚠⚠⚠<br/>
These robots seem to come with a Wi-Fi module on the compute module that has a very broken driver.<br/>
mDNS does not work reliably on this robot, meaning that the Valetudo Companion app does not see it.<br/>
⚠⚠⚠

Rooting is pretty easy, only requiring a Linux Laptop and a micro USB cable.
All warranty seals stay intact.

Due to the rather slow SoC, Valetudo startup after boot may take a few minutes.

Contrary to what you might be used to from other robots, pressing Home and Spot Clean simultaneosly will **factory reset** the bot.
To do a **Wi-Fi reset**, you need to press and hold the **Spot Clean** button **only**.


#### Details

**Valetudo Binary**: `aarch64`

#### Rooting instructions

- [ADB](/pages/installation/midea/#adb)

## Cecotec

Conga is a brand that uses existing robot designs with a slightly customized cloud.<br/>
They're not a robot manufacturer.<br/>

### Conga 3290

<img src="../img/robots/conga/conga_3290.jpg" width="1200" height="400"/>

The Conga 3290 is actually a 3irobotix CRL-200S inside. It is sold as:
- Conga 3290

#### Comments

**Important note:**<br/>
Because these use a non-miio cloud implementation, getting them to work with Valetudo means reflashing them to a Viomi V6.
That's possible, because the hardware is exactly the same.

Rooting is pretty easy, only requiring a Linux Laptop and a micro USB cable.<br/>
It might be required to remove the battery but that can be done without touching any warranty seals.

#### Details

**Valetudo Binary**: `armv7`

#### Rooting instructions

- [ADB](https://github.com/Hypfer/valetudo-crl200s-root)

### Conga 3790

<img src="../img/robots/conga/conga_3790.jpg" width="1200" height="400"/>

The Conga 3790 is actually a 3irobotix CRL-200S inside. It is sold as:
- Conga 3790

#### Comments

**Important note:**<br/>
Because these use a non-miio cloud implementation, getting them to work with Valetudo means reflashing them to a Viomi V6.
That's possible, because the hardware is exactly the same.

Rooting is pretty easy, only requiring a Linux Laptop and a micro USB cable.<br/>
It might be required to remove the battery but that can be done without touching any warranty seals.

#### Details

**Valetudo Binary**: `armv7`

#### Rooting instructions

- [ADB](https://github.com/Hypfer/valetudo-crl200s-root)


## Proscenic

Proscenic is a brand that uses existing robot designs with a slightly customized cloud.<br/>
They're not a robot manufacturer.<br/>

### Proscenic M6 Pro

<img src="../img/robots/proscenic/proscenic_m6pro.jpg" width="1200" height="400"/>

The Proscenic M6 Pro is actually a 3irobotix CRL-200S inside. It is sold as:
- Proscenic M6 Pro

#### Comments

**Important note:**<br/>
Because these robots use a non-miio cloud implementation, getting them to work with Valetudo means reflashing them to a Viomi V6.
That's possible, because the hardware is exactly the same.

Rooting is pretty easy, only requiring a Linux Laptop and a micro USB cable.<br/>
It might be required to remove the battery but that can be done without touching any warranty seals.

#### Details

**Valetudo Binary**: `armv7`

#### Rooting instructions

- [ADB](https://github.com/Hypfer/valetudo-crl200s-root)


## Commodore

Someone from Austria seems to have bought the rights to use the long-defunct Commodore brand.<br/>
Apparently, the first thing to do with that was to release a line of vacuum robots made by 3irobotix.<br/>

### Commodore CVR 200

<img src="../img/robots/commodore/commodore_cvr200.jpg" width="1300" height="325"/>

The Commodore CVR 200 is actually a 3irobotix CRL-200S inside. It is sold as:
- Commodore CVR 200

#### Comments

**Important note:**<br/>
Because these robots use a non-miio cloud implementation, getting them to work with Valetudo means reflashing them to a Viomi V6.
That's possible, because the hardware is exactly the same.

Rooting is pretty easy, only requiring a Linux Laptop and a micro USB cable.<br/>
It might be required to remove the battery but that can be done without touching any warranty seals.

#### Details

**Valetudo Binary**: `armv7`

#### Rooting instructions

- [ADB](https://github.com/Hypfer/valetudo-crl200s-root)

## IKOHS

I don't even know what this brand is. It doesn't seem to be around anymore?<br/>
When it was around though, it of course released a branded CRL-200S.

### IKOHS Netbot LS22

<img src="../img/robots/ikohs/ikohs_ls22.jpg" width="1300" height="325"/>

The IKOHS Netbot LS22 is actually a 3irobotix CRL-200S inside. It was sold as:
- IKOHS Netbot LS22

#### Comments

**Important note:**<br/>
Because these robots use a non-miio cloud implementation, getting them to work with Valetudo means reflashing them to a Viomi V6.
That's possible, because the hardware is exactly the same.

Rooting is pretty easy, only requiring a Linux Laptop and a micro USB cable.<br/>
It might be required to remove the battery but that can be done without touching any warranty seals.

#### Details

**Valetudo Binary**: `armv7`

#### Rooting instructions

- [ADB](https://github.com/Hypfer/valetudo-crl200s-root)
