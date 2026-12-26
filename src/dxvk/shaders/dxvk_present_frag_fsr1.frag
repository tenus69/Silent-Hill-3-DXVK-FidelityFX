#version 450

#extension GL_GOOGLE_include_directive : enable

#define A_GPU 1
#define A_GLSL 1
#include "ffx_a.h"
#define FSR_EASU_F 1
#include "ffx_fsr1.h"
#include "dxvk_present_common.glsl"

layout(location = 0) in  vec2 i_coord;
layout(location = 0) out vec4 o_color;


// AMD FSR1 EASU source sampling callbacks.
// The existing DXVK gamma sampler uses clamp-to-edge addressing.
AF4 FsrEasuRF(AF2 p) {
  return textureGather(sampler2D(s_image, s_samplers[sampler_gamma]), p, 0);
}

AF4 FsrEasuGF(AF2 p) {
  return textureGather(sampler2D(s_image, s_samplers[sampler_gamma]), p, 1);
}

AF4 FsrEasuBF(AF2 p) {
  return textureGather(sampler2D(s_image, s_samplers[sampler_gamma]), p, 2);
}

void main() {
  // Actual source texture dimensions, including any unused border.
  ivec2 imageSize = textureSize(s_image, 0);

  // Derive output viewport dimensions from the interpolated coordinates.
  vec2 outputSize = vec2(dst_extent);

  // Configure AMD FSR1 EASU.
  AU4 con0, con1, con2, con3;
  FsrEasuConOffset(
    con0, con1, con2, con3,
    float(src_extent.x), float(src_extent.y),
    float(imageSize.x), float(imageSize.y),
    outputSize.x, outputSize.y,
    float(src_offset.x), float(src_offset.y));

  // Output pixel position relative to the destination viewport.
  uvec2 pixel = uvec2(ivec2(gl_FragCoord.xy) - dst_offset);

  // Execute AMD's 12-tap edge-adaptive upscaling.
  AF3 color;
  FsrEasuF(color, pixel, con0, con1, con2, con3);

  o_color = input_to_sc_rgb(vec4(color, 1.0));
  o_color = composite_image(o_color);
  o_color = sc_rgb_to_output(o_color);
}
