# Silent Hill 3 — DXVK FidelityFX

[![Download Latest Release](https://img.shields.io/github/v/release/tenus69/Silent-Hill-3-DXVK-FidelityFX?include_prereleases&label=Download&style=for-the-badge&logo=github&color=2ea44f)](https://github.com/tenus69/Silent-Hill-3-DXVK-FidelityFX/releases)

![AMD FidelityFX](https://img.shields.io/badge/AMD-FidelityFX-ED1C24)
![Vulkan](https://img.shields.io/badge/API-Vulkan-AC162C)
![DXVK](https://img.shields.io/badge/DXVK-3.1.1-blue)
![Linux](https://img.shields.io/badge/Platform-Linux-FCC624)
![Release](https://img.shields.io/badge/Release-v0.1.0_Beta-orange)

Bringing AMD FidelityFX graphics technology to Silent Hill 3 (2003) through a custom Vulkan-based DXVK implementation.

This project introduces configurable AMD FidelityFX RCAS sharpening directly into the DXVK presentation pipeline, enhancing image clarity while preserving the original game's visual identity.

## Features

- AMD FidelityFX Robust Contrast Adaptive Sharpening (RCAS).
- Adjustable sharpening intensity.
- Native-resolution image enhancement.
- Vulkan-based implementation.
- No ReShade dependency for RCAS.
- Runtime activation and sharpening-strength logging.
- Experimental FidelityFX FSR1 EASU implementation.

## RCAS Visual Comparison

![RCAS OFF vs RCAS ON](screenshots/rcas-comparison.jpg)

AMD FidelityFX RCAS sharpening comparison at native 2560x1440 resolution.

## AMD FidelityFX RCAS Showcase

A side-by-side comparison of RCAS enabled and disabled in Silent Hill 3, demonstrating improved image clarity and fine detail.

[![Watch on YouTube](https://img.shields.io/badge/Watch%20on-YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/watch?v=QmQhiu8Emj0)

## Compatibility

| Platform | Status |
|---|---|
| Linux / Wine | Initial testing successful |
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

Add the following environment variables to your game launcher:

```ini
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

Lower values produce stronger sharpening.

To disable RCAS completely:

```ini
DXVK_SH3_RCAS=0
```

Restart the game after changing these settings.

## Recommended resolution settings

For native-resolution RCAS, the internal rendering resolution should match the output resolution.

Example Steam006 PC Fix configuration for 1440p:

```ini
RegenerateDisp=0
ScreenWidth=2560
ScreenHeight=1440
RenderWidth=2560
RenderHeight=1440
```

## Debugging

Enable DXVK information logging:

```ini
DXVK_LOG_LEVEL=info
```

Successful RCAS activation should produce output similar to:

```text
info: SH3 FSR1 RCAS ACTIVE: 2560x1440
info: SH3 FSR1 RCAS sharpness: 0.500000
```

## Current limitations

- This is an experimental beta release.
- RCAS currently targets native-resolution, single-sample SDR presentation.
- FSR1 EASU upscaling is experimental and has not been fully validated.
- EASU and RCAS are not yet combined into a complete FSR1 upscaling pipeline.
- Sharpening may accentuate film grain and interface elements.
- Performance overhead has not been formally benchmarked.

## Development roadmap

- [x] AMD FidelityFX RCAS integration
- [x] Adjustable RCAS sharpening
- [x] Runtime activation logging
- [ ] AMD FidelityFX CAS integration
- [ ] Optional RCAS noise suppression
- [ ] Combined EASU and RCAS upscaling
- [ ] FSR1 quality presets
- [ ] Expanded hardware compatibility testing
- [ ] Windows compatibility testing

## Credits

- **DXVK** — Philip Rebohle and DXVK contributors.
- **AMD GPUOpen** — FidelityFX FSR1, EASU and RCAS algorithms.
- **Michal Drobot** — Contributions credited in the AMD shader portability header.
- **Konami / Team Silent** — Silent Hill 3.

## Licensing

This project retains the original DXVK license and applicable third-party copyright and license notices.

AMD FidelityFX shader headers retain their original MIT license notices.

See [LICENSE](LICENSE) and [original DXVK documentation](README-DXVK.md).

## Disclaimer

This is an unofficial, independent fan-developed project. It is not affiliated with or endorsed by Konami or AMD.

No original Silent Hill 3 game files or assets are distributed. Users must supply their own copy of the game.
