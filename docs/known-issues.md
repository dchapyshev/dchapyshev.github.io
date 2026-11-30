---
layout: page
title: Known issues
---

1. [Colored spots in the remote desktop image on AMD Zen 2 processors](#zen2-colored-spots)

## 1. Colored spots in the remote desktop image on AMD Zen 2 processors <a name="zen2-colored-spots"></a>

### Symptoms
In a "Desktop" session, small colored spots (yellowish, bluish and others) appear in the image of the remote computer. The longer the session lasts, the more spots there are.
The spots disappear after reconnecting or when the entire screen is redrawn, for example after minimizing all windows.

### Cause
A hardware error in AMD processors with the Zen 2 architecture, known as Zenbleed ([CVE-2023-20593](https://nvd.nist.gov/vuln/detail/CVE-2023-20593)).
If the BIOS of the computer does not contain the processor microcode with the fix, the processor sometimes produces wrong results in programs that use AVX2 instructions.
Aspia uses these instructions to process video, so the errors appear as spots in the image. The problem occurs if such a processor is installed in the computer with the Client or with the Host.

Affected processors (Zen 2 architecture):

| Series                        | Models                                                                                          |
|-------------------------------|-------------------------------------------------------------------------------------------------|
| Ryzen 3000 (desktop)          | 3100, 3300X, 3500, 3500X, 3600, 3600X, 3600XT, 3700X, 3800X, 3800XT, 3900, 3900X, 3900XT, 3950X |
| Ryzen 4000 (desktop)          | 4100, 4500, 4300G, 4300GE, 4600G, 4600GE, 4700G, 4700GE, 4700S, 4700LE, 4800S                   |
| Ryzen 4000 (mobile)           | All models                                                                                      |
| Ryzen 5000 (mobile)           | 5300U, 5500U, 5700U                                                                             |
| Ryzen 7020 (mobile)           | 7320U, 7520U                                                                                    |
| Ryzen Threadripper 3000       | 3960X, 3970X, 3990X                                                                             |
| Ryzen Threadripper PRO 3000WX | 3945WX, 3955WX, 3975WX, 3995WX                                                                  |
| EPYC 7002                     | All models                                                                                      |

The Ryzen PRO versions of these processors are also affected.
Ryzen 3000 processors with integrated graphics (for example, 3200G and 3400G) and other Ryzen 5000 processors use a different architecture and are not affected.

### Solution
Update the BIOS (UEFI) of the motherboard to a version that contains the fix for Zenbleed.
For AM4 motherboards, these are BIOS versions based on AMD AGESA ComboAM4v2PI 1.2.0.Ca or newer. The AGESA version is usually listed in the BIOS description on the motherboard manufacturer's website.
For laptops and servers, install the firmware update from the manufacturer.

On Linux, current kernels enable a workaround for this error automatically, even without a BIOS update.

### How to check
On Windows, run the following commands in PowerShell:
```
$r = (Get-ItemProperty 'HKLM:\HARDWARE\DESCRIPTION\System\CentralProcessor\0').'Update Revision'
'{0:X8}' -f [BitConverter]::ToUInt32($r, 0)
```
The commands print the revision of the processor microcode. For desktop Ryzen 3000 processors, the fix is contained in revision 08701033 and newer.
