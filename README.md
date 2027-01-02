# Silent Hill 3 — DXVK FidelityFX

[![Download Latest Release](https://img.shields.io/github/v/release/tenus69/Silent-Hill-3-DXVK-FidelityFX?include_prereleases&label=Download&style=for-the-badge&logo=github&color=2ea44f)](https://github.com/tenus69/Silent-Hill-3-DXVK-FidelityFX/releases)

![AMD FidelityFX](https://img.shields.io/badge/AMD-FidelityFX-ED1C24)
![Vulkan](https://img.shields.io/badge/API-Vulkan-AC162C)
![DXVK](https://img.shields.io/badge/DXVK-3.1.1-blue)
![Linux](https://img.shields.io/badge/Platform-Linux-FCC624)
![Release](https://img.shields.io/badge/Release-v0.2.0_Beta-orange)

Bringing AMD FidelityFX graphics technology to Silent Hill 3 (2003) through a custom Vulkan-based DXVK implementation.

This project integrates AMD FidelityFX Contrast Adaptive Sharpening (CAS) and Robust Contrast Adaptive Sharpening (RCAS) directly into the DXVK presentation pipeline, enhancing image clarity while preserving the original game's visual identity.

## v0.2.0 Beta — FidelityFX CAS Edition

The second beta introduces native-resolution AMD FidelityFX CAS sharpening alongside the existing RCAS implementation.

CAS provides an alternative sharpening algorithm designed to enhance fine details through contrast-adaptive image processing.

### What's new

- AMD FidelityFX CAS integration.
- Configurable CAS sharpening intensity.
- Linear RGB processing for CAS.
- Independent CAS and RCAS configuration.
- Automatic sharpening algorithm selection.
- Preserved DXVK gamma correction and HUD compositing.
- Updated 32-bit D3D8 and D3D9 binaries.
- Extended gameplay testing on Linux.

## Features

- AMD FidelityFX Contrast Adaptive Sharpening (CAS).
- AMD FidelityFX Robust Contrast Adaptive Sharpening (RCAS).
- Adjustable sharpening intensity.
- Native-resolution image enhancement.
- Vulkan-based implementation.
- No ReShade dependency.
- Runtime activation and sharpening-strength logging.
- Experimental FidelityFX FSR1 EASU implementation.

## CAS vs. RCAS

| Feature | CAS | RCAS |
|---|---|---|
| Technology | FidelityFX CAS | FidelityFX FSR1 RCAS |
| Native-resolution sharpening | Yes | Yes |
| Sharpness range | 0.0–1.0 | 0.0–2.0 |
| Maximum sharpening | 1.0 | 0.0 |
| Default sharpness | 0.5 | 1.0 |
| Upscaling required | No | No |
| ReShade required | No | No |

Both algorithms are available independently. Users can select their preferred sharpening method.

## AMD FidelityFX CAS vs. RCAS Visual Comparison

![Original vs RCAS vs CAS](screenshots/SH3-Original-RCAS-CAS-image.png)

Side-by-side comparison of the original Silent Hill 3 presentation, AMD FidelityFX RCAS, and AMD FidelityFX CAS at native 2560x1440 resolution without FSR1 upscaling.

## RCAS Visual Comparison

![RCAS OFF vs RCAS ON](screenshots/rcas-comparison.jpg)

AMD FidelityFX RCAS sharpening comparison at native 2560x1440 resolution.

## AMD FidelityFX RCAS Showcase

A side-by-side comparison of RCAS enabled and disabled in Silent Hill 3, demonstrating improved image clarity and fine detail.

[![Watch on YouTube](https://img.shields.io/badge/Watch%20on-YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/watch?v=QmQhiu8Emj0)

## Compatibility

| Platform | Status |
|---|---|
| Linux / Wine | Tested |
| Heroic Games Launcher | Tested |
| Fedora KDE | Tested |
| AMD Radeon RX 9070 XT | Tested |
| Windows | Not yet tested |
| NVIDIA / Intel GPUs | Not yet tested |

## Installation

1. Download the latest release.
2. Back up your existing graphics DLLs.
3. Ensure your game uses a compatible D3D8 wrapper that loads DXVK through `d3d8R.dll`.
4. Copy the supplied `d3d8R.dll` and `d3d9.dll` into your Silent Hill 3 installation directory.
5. Preserve your existing compatible `d3d8.dll` wrapper.
6. Configure the environment variables below.
7. Launch the game.

The external D3D8 wrapper is not included in this release.

## Configuration

### AMD FidelityFX CAS — Recommended

Add the following environment variables to your game launcher:

```ini
DXVK_SH3_CAS=1
DXVK_SH3_CAS_SHARPNESS=0.5
DXVK_SH3_RCAS=0
DXVK_SH3_FSR1=0
```

### CAS sharpening intensity

| Value | Sharpening |
|---|---|
| 0.0 | Minimum |
| 0.25 | Mild |
| 0.5 | Balanced (default) |
| 0.75 | Strong |
| 1.0 | Maximum |

Higher values produce stronger CAS sharpening.

A value of `0.0` does not completely disable CAS.

To disable CAS completely:

```ini
DXVK_SH3_CAS=0
```

### AMD FidelityFX RCAS

To use RCAS instead of CAS:

```ini
DXVK_SH3_CAS=0
DXVK_SH3_RCAS=1
DXVK_SH3_RCAS_SHARPNESS=0.5
DXVK_SH3_FSR1=0
```

### RCAS sharpening intensity

| Value | Sharpening |
|---|---|
| 0.0 | Maximum |
| 0.5 | Strong |
| 1.0 | Moderate (default) |
| 1.5 | Mild |
| 2.0 | Minimum within the supported range |

Lower values produce stronger RCAS sharpening.

To disable RCAS completely:

```ini
DXVK_SH3_RCAS=0
```

### Disable all FidelityFX enhancements

```ini
DXVK_SH3_CAS=0
DXVK_SH3_RCAS=0
DXVK_SH3_FSR1=0
```

### Sharpening algorithm selection

CAS and RCAS are mutually exclusive. If both are enabled and the presentation is eligible for CAS, CAS takes priority.

Restart the game after changing these settings.

## Recommended resolution settings

For native-resolution CAS or RCAS, the internal rendering resolution should match the output resolution.

Example Steam006 PC Fix configuration for 1440p:

```ini
RegenerateDisp=0
ScreenWidth=2560
ScreenHeight=1440
RenderWidth=2560
RenderHeight=1440
```

FSR1 upscaling should remain disabled for the recommended native-resolution configuration.

## Debugging

Enable DXVK information logging:

```ini
DXVK_LOG_LEVEL=info
```

Successful CAS activation should produce output similar to:

```text
info: SH3 FidelityFX CAS ACTIVE: 2560x1440
info: SH3 FidelityFX CAS sharpness: 0.500000
```

Successful RCAS activation should produce output similar to:

```text
info: SH3 FSR1 RCAS ACTIVE: 2560x1440
info: SH3 FSR1 RCAS sharpness: 0.500000
```

## Current limitations

- This is an experimental beta release.
- CAS and RCAS currently target native-resolution, single-sample SDR presentation.
- CAS and RCAS cannot be applied simultaneously.
- FSR1 EASU upscaling is experimental and has not been fully validated.
- EASU and RCAS are not yet combined into a complete FSR1 upscaling pipeline.
- Sharpening may accentuate film grain and interface elements.
- Configuration changes require restarting the game.
- Performance overhead has not been formally benchmarked.
- Windows compatibility has not yet been validated.

## Development roadmap

- [x] AMD FidelityFX RCAS integration
- [x] Adjustable RCAS sharpening
- [x] Runtime activation logging
- [x] AMD FidelityFX CAS integration
- [x] Adjustable CAS sharpening
- [x] Independent CAS and RCAS selection
- [ ] In-game FidelityFX control panel
- [ ] Real-time sharpening adjustments
- [ ] Optional RCAS noise suppression
- [ ] Combined EASU and RCAS upscaling
- [ ] FSR1 quality presets
- [ ] Expanded hardware compatibility testing
- [ ] Windows compatibility testing

## Credits

- **DXVK** — Philip Rebohle and DXVK contributors.
- **AMD GPUOpen** — FidelityFX CAS, FSR1, EASU and RCAS algorithms.
- **Michal Drobot** — Contributions credited in the AMD shader portability header.
- **Konami / Team Silent** — Silent Hill 3.

## Licensing

This project retains the original DXVK license and applicable third-party copyright and license notices.

AMD FidelityFX shader headers retain their original MIT license notices.

The original AMD FidelityFX CAS license is available [here](src/dxvk/shaders/cas/LICENSE.txt).

See [LICENSE](LICENSE) and [original DXVK documentation](README-DXVK.md).

## Disclaimer

This is an unofficial, independent fan-developed project. It is not affiliated with or endorsed by Konami or AMD.

No original Silent Hill 3 game files or assets are distributed. Users must supply their own copy of the game.
